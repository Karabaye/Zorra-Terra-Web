/**
 * Prepares the Gallery page's photos.
 *
 *   npm run gallery:images
 *
 * The Gallery page shows exactly the photos in public/assets/gallery (one file
 * per photo). This script:
 *   - finds every photo in that folder
 *   - makes compressed WebP copies in a few sizes in public/assets/gallery/sizes/
 *     (from the larger `src` original when the file in the folder is small)
 *   - writes src/utilities/galleryManifest.json, the list of photos the page shows
 *
 * Photos in the folder without an entry in galleryData.js are still shown
 * (under "All"), with a title made from the file name, and a warning is printed.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { galleryImages } from "../src/utilities/galleryData.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const galleryDir = path.join(root, "public/assets/gallery");
const sizesDir = path.join(galleryDir, "sizes");
const manifestPath = path.join(root, "src/utilities/galleryManifest.json");

const WIDTHS = [480, 960, 1600];
const QUALITY = 72;
const IMAGE_FILE = /\.(jpe?g|png|webp|avif)$/i;

fs.mkdirSync(sizesDir, { recursive: true });

const folderFiles = fs
  .readdirSync(galleryDir, { withFileTypes: true })
  .filter((d) => d.isFile() && IMAGE_FILE.test(d.name))
  .map((d) => d.name);

const byFile = new Map(galleryImages.map((img) => [img.file, img]));
const missing = galleryImages.filter((img) => !folderFiles.includes(img.file));
const extras = folderFiles.filter((f) => !byFile.has(f)).sort();

// Photos in page order: galleryData order first, then any extra files in the folder.
const photos = [
  ...galleryImages.filter((img) => folderFiles.includes(img.file)),
  ...extras.map((file) => {
    const title = titleFromFile(file);
    return { id: slug(file), file, title, extra: true };
  }),
];

const manifest = [];
const expected = new Set();
// Previous run, so a photo whose file was replaced gets new copies even if the old ones look newer.
const previous = new Map(
  (fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
    : []
  ).map((e) => [e.id, e]),
);
let built = 0;

for (const photo of photos) {
  let source = path.join(galleryDir, photo.file);
  let dims = await size(source);

  // Use the larger original (if there is one) so resized copies stay sharp.
  if (photo.src) {
    const original = path.join(root, "public", decodeURI(photo.src));
    if (fs.existsSync(original)) {
      const originalDims = await size(original);
      if (originalDims.width > dims.width) {
        source = original;
        dims = originalDims;
      }
    }
  }

  // Never upscale: sizes smaller than the photo, plus the photo's own width if it is under the largest size.
  const widths = WIDTHS.filter((w) => w < dims.width);
  if (widths.length < WIDTHS.length)
    widths.push(Math.min(dims.width, WIDTHS.at(-1)));

  const sourceTime = fs.statSync(source).mtimeMs;
  const sourceName = path.relative(root, source).split(path.sep).join("/");
  const sameSource = previous.get(photo.id)?.source === sourceName;
  for (const w of widths) {
    const name = `${photo.id}-${w}.webp`;
    const out = path.join(sizesDir, name);
    expected.add(name);
    if (
      sameSource &&
      fs.existsSync(out) &&
      fs.statSync(out).mtimeMs >= sourceTime
    )
      continue;
    await sharp(source)
      .rotate()
      .resize({ width: w })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(out);
    built++;
  }

  const entry = {
    id: photo.id,
    file: photo.file,
    source: sourceName,
    width: dims.width,
    height: dims.height,
    widths,
  };
  if (photo.extra)
    Object.assign(entry, {
      title: photo.title,
      alt: photo.title,
      location: "",
      categories: [],
    });
  manifest.push(entry);
}

// Remove resized copies of photos that are no longer in the folder.
for (const name of fs.readdirSync(sizesDir)) {
  if (!expected.has(name)) fs.unlinkSync(path.join(sizesDir, name));
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

console.log(
  `Gallery: ${manifest.length} photos shown, ${built} resized copies written.`,
);
if (missing.length) {
  console.log(
    `Not shown (file not in the gallery folder): ${missing.map((m) => m.file).join(", ")}`,
  );
}
if (extras.length) {
  console.warn(
    `Shown without a title/description (add them to galleryData.js): ${extras.join(", ")}`,
  );
}

/** Width and height as displayed (EXIF rotation applied). */
async function size(file) {
  const meta = await sharp(file).metadata();
  const rotated = (meta.orientation ?? 1) >= 5;
  return rotated
    ? { width: meta.height, height: meta.width }
    : { width: meta.width, height: meta.height };
}

function slug(file) {
  return path
    .parse(file)
    .name.toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function titleFromFile(file) {
  const words = path.parse(file).name.replace(/[-_]+/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}
