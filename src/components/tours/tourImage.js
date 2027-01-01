import manifest from "../../utilities/tourImageManifest.json";

/**
 * <img> props for a tour photo: compressed WebP sizes from `npm run tour:images`,
 * or the original file if the sizes haven't been made yet.
 */
export function getTourImageProps(tour, sizes) {
  const entry = manifest[tour.slug];
  const style = { objectPosition: tour.imagePosition };
  if (!entry || entry.src !== tour.image) return { src: tour.image, alt: tour.imageAlt, style };
  const url = (w) => `/assets/tours/${entry.fileBase ?? tour.slug}-${w}.webp`;
  return {
    src: url(entry.widths.at(-1)),
    srcSet: entry.widths.map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
    width: entry.width,
    height: entry.height,
    alt: tour.imageAlt,
    style,
  };
}
