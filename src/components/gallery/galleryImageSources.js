import manifest from "../../utilities/galleryManifest.json";
import { galleryImages } from "../../utilities/galleryData";

const GALLERY_DIR = "/assets/gallery";
const metaById = new Map(galleryImages.map((img) => [img.id, img]));
const sizesById = new Map(manifest.map((entry) => [entry.id, entry]));

/**
 * The photos the Gallery page shows, in order: every photo in public/assets/gallery,
 * as listed by `npm run gallery:images`, with its title, description and categories.
 */
export const galleryPhotos = manifest.map((entry) => ({
  ...entry,
  ...metaById.get(entry.id),
}));

/**
 * <img> attributes for a gallery photo: the resized WebP copies in
 * /assets/gallery/sizes/, or the photo's own file if it has none yet.
 */
export function getGalleryImageProps(image, sizes) {
  const entry = sizesById.get(image.id);
  // Photos from outside the gallery folder (e.g. Group Trips) bring their own web sizes.
  if (!entry && image.webSrc) return { src: image.webSrc, srcSet: image.webSrcSet, sizes, width: image.width, height: image.height };
  if (!entry) return { src: `${GALLERY_DIR}/${encodeURI(image.file)}` };

  const url = (w) => `${GALLERY_DIR}/sizes/${image.id}-${w}.webp`;
  return {
    src: url(entry.widths.at(-1)),
    srcSet: entry.widths.map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
    width: entry.width,
    height: entry.height,
  };
}

/** Height ÷ width, used to balance the grid columns. */
export function getAspectRatio(image) {
  const entry = sizesById.get(image.id);
  return entry ? entry.height / entry.width : 0.75;
}

/**
 * Hero image settings for one of our gallery photos, for <PageHero image={...} />.
 * position / mobilePosition: which part of the photo to keep (CSS object-position);
 * overlay: how much navy covers the middle of the photo, 0–1.
 */
export function galleryHeroImage(id, { position = "50% 50%", mobilePosition, overlay = 0.3 } = {}) {
  const photo = galleryPhotos.find((p) => p.id === id);
  if (!photo) return undefined;
  return { ...getGalleryImageProps(photo), position, mobilePosition: mobilePosition ?? position, overlay };
}
