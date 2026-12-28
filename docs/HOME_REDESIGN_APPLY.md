# Zoravia Terra Journeys – Home page redesign: apply these changes

The design is approved: it was previewed live in the browser and the owner signed off. Apply it exactly as provided. **Do not redesign, restyle or "improve" anything.** Copy the files and make the edits below.

Stack: React + Vite + Tailwind + framer-motion + lucide-react + react-router-dom (all already installed). No new packages.

Site palette (already used everywhere): midnight `#021732`, navy `#062b55`, gold `#d4a574`, cream `#f7f1e8`, brand green `var(--brand-green)` `#064a1b`, `var(--brand-green-hover)` `#053b15`. Fonts: Georgia (`var(--body-font)`) for text, "Dancing Script" (already loaded in index.html) for the gold script lines.

---

## Files in this package

| Package file | Action |
|---|---|
| `src/ui/Header.jsx` | **Replace** the existing file |
| `src/ui/Header.css` | **New** file (imported by Header.jsx) |
| `src/pages/Home.jsx` | **Replace** the existing file |
| `src/components/home/HomeSections.css` | **New** file (imported by Home.jsx) |
| `css-snippets/trust-strip.css` | Paste into `src/components/home/Home.css` (see step 3) |
| `css-snippets/hero-text.css` | Paste into `src/components/home/Home.css` (see step 4) |
| `css-snippets/HOME_TRUST.js` | Replace `HOME_TRUST` in `src/utilities/homeContent.js` (see step 5) |

---

## Steps

### 1. Navbar and hero markup
Replace `src/ui/Header.jsx` and add `src/ui/Header.css`.

What changes:
- **Navbar:** a full-width bar replaces the floating rounded pill. The logo stays on the left, links are centred and the gold "Book Now" is on the right.
- **Links:** small uppercase serif letters. On hover the link turns gold and a gold underline grows from the centre.
- **Scrolling:** on hero pages the bar starts transparent and tall. As the page scrolls, the midnight background fades in, the bar gets shorter and the logo shrinks. This is tied directly to the scroll position: `useScroll` + `useTransform` over 0–380px. Pages without a hero always get the solid, compact bar.
- **Phone menu:** the slide-in sidebar works the same, with restyled links.
- **Hero text** is now only:
  - `– ZORAVIA TERRA JOURNEYS –` (gold label)
  - `RWANDA TRAVEL` (big uppercase Georgia) with `Planned Around You.` (gold Dancing Script) on its own line
  - the one-line subline
- **Removed from the hero:** the "See Tours" button and the gold italic promise line. `HOME_HERO.primary` is no longer used in the hero. `HOME_HERO.goldLine` is still used by the Closing section.
- The `.zt-hero__rule` spans are gone.
- The spacer for non-hero pages is now `pt-16 md:pt-[76px]`.

### 2. Home page sections
Replace `src/pages/Home.jsx` and add `src/components/home/HomeSections.css`.

What changes:
- **Trust strip:** each card has an `<h3 class="hm-trust__title">` and a `<p class="hm-trust__text">`. If `item.title` is missing, it falls back to `item.text`.
- **Choose your Rwanda experience:** an edge-to-edge photo mosaic with no gaps, using `.hx-mosaic` / `.hx-tile`.
  - Layout: 2 large panels on the first row, 3 medium panels on the second, Group Trips as a full-width banner at the bottom.
  - Each panel's content is centred: gold number, title, text, "Explore trips →".
- **Popular trips:** editorial cards (`.hx-trip`) in the same sideways carousel.
  - The script label and heading sit on the left. "See all tours" and square arrow buttons sit on the right.
  - The days badge is on the photo.
  - The price shows as "From **$X** per person".
  - Each card has a full-width "Request Detailed Itinerary" button.
  - The "Ideal for" line was removed from the cards on purpose.
- **How to Book with Us:** the stacking cards are replaced by a sticky-photo timeline (`.hx-book`, `.hx-steps`).
  - A gold rail fills as you scroll. Step circles turn gold.
  - The sticky photo crossfades to the current step's photo, with a `01 / 04` counter.
  - Below 1024px nothing is sticky, and each step shows its own photo.
  - This uses `useMotionValueEvent` from framer-motion (available in the installed version).
- **Section headings** use the new `ScriptHead` component: gold Dancing Script label, then `.hm-h2` and the subline.
- **Removed:** the tilt effect, `StackStep`, `useMedia`, `STACK_QUERY`, and the unused imports (`useSyncExternalStore`, `useReducedMotion`, `useTransform`, `ArrowUpRight`, `Clock`).
- **Unchanged:** Closing.

### 3. Trust strip CSS (in `src/components/home/Home.css`)
- Delete **every** existing `.hm-trust…` rule:
  - `.hm-trust`, `__bar`, `__item`, `__card`, `__card:hover`, `__icon`, `__icon svg`, the hover variants and `__text`;
  - the `.hm-trust…` rules inside `@media (max-width: 767px)`.
- Paste the full contents of `css-snippets/trust-strip.css` in their place.
- Leave the `.hm-trust…` selectors inside the `prefers-reduced-motion` block as they are.

Result: four full-width colour panels with no gaps: brand green, navy, gold (with midnight text), dark green. Each has a 132px white icon circle half over the hero, then the title and description. It becomes a 2×2 grid below 992px and one column below 576px.

### 4. Hero text CSS (in `src/components/home/Home.css`)
- Delete these rules: `.zt-hero__inner`, `.zt-hero__label`, `.zt-hero__rule`, `.zt-hero__rule--end`, `.zt-hero__title`, `.zt-hero__title em`, `.zt-hero__sub`, `.zt-hero__promise`, `.zt-hero__cta`, and their versions inside `@media (max-width: 767px)`.
- Paste `css-snippets/hero-text.css` in their place.
- **Keep** `.zt-hero`, `.zt-hero__media`, `.zt-hero__media--parallax`, `.zt-hero__video` and `.zt-hero__shade` unchanged.

### 5. Trust content (in `src/utilities/homeContent.js`)
Replace the `HOME_TRUST` array with the one in `css-snippets/HOME_TRUST.js`. It adds a `title` and a longer `text` to each item.

### 6. Optional clean-up (in `src/components/home/Home.css`)
These old rules are no longer used, so you can delete them:
- `.hm-tiles`, `.hm-tile*`
- `.hm-carousel*`, `.hm-track`, `.hm-trip`, `.hm-arrow`
- `.hm-card*`, `.hm-tilt`
- `.hm-stack*`
- `.hm-band__grid`

**Keep:** `.hm`, `.hm-section`, `.hm-head`, `.hm-label*`, `.hm-h2`, `.hm-sub`, `.hm-band`, `.hm-textlink`, `.hm-note`, `.hm-closing*`, `.hm-trust*` (the new ones) and the `zt-*` rules.

---

## Check before finishing
1. `npm run dev`, open `/`. There should be no console errors and no ESLint errors for unused imports.
2. **Desktop:** the navbar is transparent over the hero. When you scroll, it fades to solid midnight and gets shorter, then reverses when you scroll back up.
3. **Hero:** label, RWANDA TRAVEL, gold script line, subline. No button.
4. **Trust panels:** they start where the hero video ends, and the white circles sit half over the video.
5. **Explore mosaic:** edge to edge with no gaps. Hover zooms the photo.
6. **Popular trips:** the arrows scroll one card at a time, and the prices and buttons line up across cards.
7. **How to Book:** the photo stays in view and changes per step, and the gold line fills as you scroll.
8. **Phone width (375px):** burger menu, stacked panels, timeline with a photo for each step, no sideways scrolling.
9. **Other pages** (e.g. `/tours`, `/faq`): the navbar is solid, and content isn't hidden behind it.
