/**
 * Pages that start with a PageHero. On these pages the navbar is transparent
 * over the hero and fades into the normal navbar when scrolling, and the
 * header's top spacer is left out (the hero sits behind the navbar instead).
 *
 * When adding a PageHero to another page, add its path here too.
 */
const PAGES_WITH_HERO = new Set([
  "/about",
  "/tours",
  "/group-trips",
  "/gallery",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cancellation-policy",
  "/faq",
  "/honeymoon-family",
  "/reviews",
]);

export function hasPageHero(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  // Every tour page (/tours/<slug>) and group experience page (/group-trips/<slug>) starts with a photo hero.
  return PAGES_WITH_HERO.has(path) || path.startsWith("/tours/") || path.startsWith("/group-trips/");
}
