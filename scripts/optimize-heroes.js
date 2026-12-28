/**
 * Makes compressed WebP copies of each page's hero photo.
 *
 *   npm run hero:images
 *
 * Reads src/utilities/heroImages.js and writes:
 *   public/assets/heroes/<page>-<width>.webp
 *   src/utilities/heroManifest.json   (sizes used by PageHero)
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { heroImages } from "../src/utilities/heroImages.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public/assets/heroes");
const manifestPath = path.join(root, "src/utilities/heroManifest.json");

// Heroes fill the screen, so they need larger sizes than gallery photos.
const WIDTHS = [768, 1280, 1920];
const QUALITY = 70;

fs.mkdirSync(outDir, { recursive: true });

const manifest = {};
const expected = new Set();
// Previous run, so a page whose photo was swapped gets new files even if the old ones look newer.
const previous = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : {};

for (const [key, hero] of Object.entries(heroImages)) {
  const input = path.join(root, "public", decodeURI(hero.src));
  if (!fs.existsSync(input)) {
    console.error(`Missing hero photo for "${key}": ${hero.src}`);
    process.exitCode = 1;
    continue;
  }
  const meta = await sharp(input).rotate().metadata();
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;

  const widths = WIDTHS.filter((w) => w < width);
  if (widths.length < WIDTHS.length)
    widths.push(Math.min(width, WIDTHS.at(-1)));

  const sourceTime = fs.statSync(input).mtimeMs;
  const sameSource = previous[key]?.src === hero.src;
  for (const w of widths) {
    const name = `${key}-${w}.webp`;
    const out = path.join(outDir, name);
    expected.add(name);
    if (
      sameSource &&
      fs.existsSync(out) &&
      fs.statSync(out).mtimeMs >= sourceTime
    )
      continue;
    await sharp(input)
      .rotate()
      .resize({ width: w })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(out);
  }
  manifest[key] = { src: hero.src, width, height, widths };
}

for (const name of fs.readdirSync(outDir)) {
  if (!expected.has(name)) fs.unlinkSync(path.join(outDir, name));
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `Heroes: ${Object.keys(manifest).length} photos, ${expected.size} files.`,
);
