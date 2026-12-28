/**
 * Makes compressed WebP copies of each tour's photo.
 *
 *   npm run tour:images
 *
 * Reads src/utilities/tours.js and writes:
 *   public/assets/tours/<slug>-<width>.webp
 *   src/utilities/tourImageManifest.json   (sizes used by the tour cards, slides and detail pages)
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { TOURS } from "../src/utilities/tours.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/assets/tours");
const manifestPath = path.join(root, "src/utilities/tourImageManifest.json");

// Cards are about 450px wide; slides fill half the screen; tour page heroes fill the width.
const WIDTHS = [480, 800, 1200, 1920];
const QUALITY = 72;

fs.mkdirSync(outDir, { recursive: true });

const manifest = {};
const expected = new Set();
// Previous run, so a tour whose photo was swapped gets new files even if the old ones look newer.
const previous = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : {};

for (const tour of TOURS) {
  const input = path.join(root, "public", decodeURI(tour.image));
  if (!fs.existsSync(input)) {
    console.error(`Missing photo for "${tour.slug}": ${tour.image}`);
    process.exitCode = 1;
    continue;
  }
  const meta = await sharp(input).rotate().metadata();
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;

  const widths = WIDTHS.filter((w) => w < width);
  if (widths.length < WIDTHS.length) widths.push(Math.min(width, WIDTHS.at(-1)));

  const sourceTime = fs.statSync(input).mtimeMs;
  const sameSource = previous[tour.slug]?.src === tour.image;
  for (const w of widths) {
    const name = `${tour.slug}-${w}.webp`;
    const out = path.join(outDir, name);
    expected.add(name);
    if (sameSource && fs.existsSync(out) && fs.statSync(out).mtimeMs >= sourceTime) continue;
    await sharp(input)
      .rotate()
      .resize({ width: w })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(out);
  }
  manifest[tour.slug] = { src: tour.image, width, height, widths };
}

for (const name of fs.readdirSync(outDir)) {
  if (!expected.has(name)) fs.unlinkSync(path.join(outDir, name));
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`Tours: ${Object.keys(manifest).length} photos, ${expected.size} files.`);
