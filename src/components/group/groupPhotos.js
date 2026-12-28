import { galleryPhotos, getGalleryImageProps } from "../gallery/galleryImageSources";

const galleryById = new Map(galleryPhotos.map((p) => [p.id, p]));
const WIDTHS = [480, 800, 1200];

/**
 * <img> props for a Group Trips photo: one of our gallery photos ({ gallery: id }) or a
 * photo in /assets/group/ ({ file, width, height } → <file>-480/800/1200.webp, or the sizes in `widths`).
 */
export function groupPhotoProps(photo, sizes) {
  if (photo.gallery) {
    const g = galleryById.get(photo.gallery);
    return g ? getGalleryImageProps(g, sizes) : {};
  }
  const url = (w) => `/assets/group/${photo.file}-${w}.webp`;
  const widths = photo.widths ?? WIDTHS;
  return {
    src: url(widths.at(-1)),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
    width: photo.width,
    height: photo.height,
  };
}
