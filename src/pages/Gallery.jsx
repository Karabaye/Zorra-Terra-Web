import React, {
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Expand, Instagram } from "lucide-react";
import { galleryCategories } from "../utilities/galleryData";
import {
  galleryPhotos,
  getAspectRatio,
  getGalleryImageProps,
} from "../components/gallery/galleryImageSources";
import GalleryLightbox from "../components/gallery/GalleryLightbox";
import PageHero from "../components/PageHero";
import AnimatedButton from "../components/ui/AnimatedButton";

const EASE = [0.22, 1, 0.36, 1];
// Hero and call-to-action photos come from the gallery too; fall back to the first photo if one is removed.
const findPhoto = (id) =>
  galleryPhotos.find((img) => img.id === id) ?? galleryPhotos[0];
const HERO_IMAGE = findPhoto("akagera-two-lions");
const CTA_IMAGE = findPhoto("musanze-volcano-view");

// Grid is at most 1200px wide: two 588px columns on desktop, one column on phones.
const GRID_SIZES = "(min-width: 1296px) 588px, (min-width: 768px) 46vw, 100vw";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const columnCount = useColumnCount();

  const visibleImages = useMemo(
    () =>
      activeCategory === "all"
        ? galleryPhotos
        : galleryPhotos.filter((img) =>
            img.categories.includes(activeCategory),
          ),
    [activeCategory],
  );

  const columns = useMemo(
    () => buildColumns(visibleImages, columnCount),
    [visibleImages, columnCount],
  );
  const activeLabel = galleryCategories.find(
    (c) => c.id === activeCategory,
  )?.label;
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <div className="bg-[#021732] text-white">
      <PageHero size="medium"
        title="Rwanda Through Our Lens"
        image={{
          ...getGalleryImageProps(HERO_IMAGE),
          position: "50% 55%",
          // Phones show the open grass between the two lions
          mobilePosition: "50% 55%",
          overlay: 0.26,
        }}
        plain
      />

      {/* Filters + grid on a light background so the photos stand out */}
      <section
        id="gallery"
        aria-label="Photo gallery"
        className="bg-[#021732] px-8 pt-12 pb-20 text-white selection:bg-[#D4A574]/30 md:px-12 md:pt-12 md:pb-24 lg:px-24 lg:pt-12 lg:pb-28"
      >
        <div className="mx-auto max-w-[1200px]">
          <FilterTabs active={activeCategory} onChange={setActiveCategory} />

          <p className="sr-only" aria-live="polite">
            Showing {visibleImages.length} photos
            {activeCategory === "all" ? "" : ` in ${activeLabel}`}.
          </p>

          <AnimatePresence mode="wait" initial={false}>
            <Motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-10 flex items-start gap-6 md:mt-12"
            >
              {columns.map((column, c) => (
                <ul
                  key={c}
                  className="flex min-w-0 flex-1 flex-col gap-5 md:gap-6"
                >
                  {column.map(({ image, index }) => (
                    <li key={image.id}>
                      <GalleryTile
                        image={image}
                        onOpen={() => setLightboxIndex(index)}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </Motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-[#021732] px-6 py-[56px] text-center sm:px-8 sm:py-[72px]">
        <div className="mx-auto max-w-2xl">
          <span
            className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D4A574]/65 bg-[#031d3d] text-[#D4A574]"
            aria-hidden="true"
          >
            <Instagram size={24} strokeWidth={1.6} />
          </span>
          <h2 className="font-display mt-6 text-3xl font-light leading-tight text-white sm:text-4xl">
            Follow Our Journeys on Instagram
          </h2>
          <p className="zt-desc mx-auto mt-4 max-w-xl text-white/80">
            See more moments from the road, new trips and stories from Rwanda.
          </p>
          <a
            href="https://www.instagram.com/zoraviajourneys.rw/"
            target="_blank"
            rel="noopener noreferrer"
            className="ab-btn ab-btn--primary mt-7 inline-flex gap-2 rounded-xl px-8 py-3.5 text-[15px] font-bold tracking-wide"
          >
            <span className="ab-label">@zoraviajourneys.rw</span>
            <span className="ab-arrow" aria-hidden="true">
              <svg className="ab-a1" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <svg className="ab-a2" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </section>

      <GalleryCta />

      <GalleryLightbox
        images={visibleImages}
        index={lightboxIndex}
        onClose={closeLightbox}
        onChange={setLightboxIndex}
      />
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: EASE },
  }),
};

/* ───────────────────────── Filters ───────────────────────── */

function FilterTabs({ active, onChange }) {
  return (
    <div
      role="group"
      aria-label="Filter photos by category"
      className="flex flex-wrap justify-center gap-x-7 gap-y-1 md:gap-x-12 lg:gap-x-[60px]"
    >
      {galleryCategories.map((cat) => {
        const isActive = cat.id === active;
        return (
          <button
            key={cat.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(cat.id)}
            className={`relative py-2.5 text-[10px] font-medium tracking-[0.25em] uppercase transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:ring-offset-4 focus-visible:ring-offset-[#021732] focus-visible:outline-none md:py-2 md:text-[11px] ${
              isActive ? "text-[#D4A574]" : "text-white/60 hover:text-white"
            }`}
          >
            {cat.label}
            {isActive && (
              <Motion.span
                layoutId="gallery-tab-underline"
                className="absolute inset-x-0 bottom-0 mx-auto h-px w-[90%] bg-[#D4A574]"
                transition={{ duration: 0.4, ease: EASE }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Grid ───────────────────────── */

function GalleryTile({ image, onOpen }) {
  const [loaded, setLoaded] = useState(false);

  // Images can finish loading before React attaches onLoad (prerendered pages).
  const imgRef = useCallback((el) => {
    if (el?.complete) setLoaded(true);
  }, []);

  return (
    <Motion.button
      type="button"
      onClick={onOpen}
      aria-label={`View full screen: ${image.title}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="group relative block w-full overflow-hidden bg-[#031d3d] focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:ring-offset-4 focus-visible:ring-offset-[#021732] focus-visible:outline-none"
    >
      <img
        ref={imgRef}
        {...getGalleryImageProps(image, GRID_SIZES)}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`block h-auto w-full transition-opacity duration-700 ease-out ${loaded ? "opacity-100" : "opacity-0"}`}
      />

      {/* Hover / keyboard focus overlay */}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-[#021732]/50 opacity-0 transition-opacity duration-400 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <span className="flex items-center gap-2.5 text-[10px] font-medium tracking-[0.3em] text-white uppercase sm:text-[11px]">
          <Expand size={15} strokeWidth={1.75} className="text-[#D4A574]" />
          View full screen
        </span>
      </span>
    </Motion.button>
  );
}

/** Splits photos into columns, always adding to the shortest one, which gives the staggered look. */
function buildColumns(images, count) {
  const columns = Array.from({ length: count }, () => []);
  const heights = new Array(count).fill(0);
  images.forEach((image, index) => {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push({ image, index });
    heights[shortest] += getAspectRatio(image) + 0.04; // + gap
  });
  return columns;
}

const TWO_COLUMN_QUERY = "(min-width: 768px)";

function subscribeToColumns(callback) {
  const query = window.matchMedia(TWO_COLUMN_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useColumnCount() {
  return useSyncExternalStore(
    subscribeToColumns,
    () => (window.matchMedia(TWO_COLUMN_QUERY).matches ? 2 : 1),
    () => 2, // prerendered HTML uses two columns
  );
}

/* ───────────────────────── Call to action ───────────────────────── */

function GalleryCta() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:py-40">
      <img
        {...getGalleryImageProps(CTA_IMAGE, "100vw")}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#021732]/80" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#021732] via-transparent to-[#021732]"
        aria-hidden="true"
      />

      <Motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <Motion.p
          variants={fadeUp}
          custom={0}
          className="text-[10px] font-medium tracking-[0.35em] text-[#D4A574]/80 uppercase"
        >
          Your story starts here
        </Motion.p>
        <Motion.h2
          variants={fadeUp}
          custom={1}
          className="font-display mt-4 text-3xl leading-tight font-light text-white sm:text-4xl md:text-5xl"
        >
          Ready to see Rwanda for yourself?
        </Motion.h2>
        <Motion.div
          variants={fadeUp}
          custom={1}
          className="mt-6 h-px w-20 bg-[#D4A574]"
          aria-hidden="true"
        />
        <Motion.p
          variants={fadeUp}
          custom={2}
          className="zt-desc mx-auto mt-6 max-w-2xl text-center"
        >
          Tell us what you dream of seeing and we will plan every detail of the
          journey, so all you have to do is be there.
        </Motion.p>
        <Motion.div
          variants={fadeUp}
          custom={3}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          <AnimatedButton
            to="/booking"
            className="w-full sm:w-auto gap-2 rounded-xl px-8 py-3.5 text-[15px] font-bold tracking-wide"
          >
            Plan Your Journey
          </AnimatedButton>
          <AnimatedButton
            to="/get-in-touch"
            variant="outline"
            className="w-full sm:w-auto gap-2 rounded-xl border px-8 py-3.5 text-[15px] font-medium tracking-wide"
          >
            Get in Touch
          </AnimatedButton>
        </Motion.div>
      </Motion.div>
    </section>
  );
}
