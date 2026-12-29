import { useRef } from "react";
import { motion as Motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { heroImages } from "../utilities/heroImages";
import heroManifest from "../utilities/heroManifest.json";

// On phones the photo is cropped to the screen's height, so it shows at about 2–3× the screen width.
const HERO_SIZES = "(orientation: portrait) 230vw, 100vw";

function getHeroImage(image) {
  if (!image) return null;
  if (typeof image !== "string") return { ...image, sizes: image.sizes ?? HERO_SIZES };

  const hero = heroImages[image];
  if (!hero) return null;
  const entry = heroManifest[image];
  if (!entry) {
    return {
      src: hero.src,
      position: hero.position,
      mobilePosition: hero.mobilePosition,
      overlay: hero.overlay,
    };
  }

  const url = (w) => `/assets/heroes/${image}-${w}.webp`;
  return {
    src: url(entry.widths.at(-1)),
    srcSet: entry.widths.map((w) => `${url(w)} ${w}w`).join(", "),
    sizes: HERO_SIZES,
    width: entry.width,
    height: entry.height,
    position: hero.position,
    mobilePosition: hero.mobilePosition,
    overlay: hero.overlay,
  };
}

const rise = {
  hidden: { opacity: 0, y: 20 },
  visible: (order = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + order * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Darker at the top (navbar) and bottom, lighter over the middle of the photo.
const shade = (overlay = 0.3) =>
  `linear-gradient(to bottom, rgba(2, 23, 50, ${Math.max(0.55, overlay)}) 0%, rgba(2, 23, 50, ${overlay}) 28%, rgba(2, 23, 50, ${overlay}) 62%, rgba(2, 23, 50, ${Math.max(0.42, overlay)}) 100%)`;

export default function PageHero({ eyebrow, title, subtitle, description, descriptionAlign = "left", image, size = "medium", plain = false, children }) {
  const sectionRef = useRef(null);
  const photo = plain || !image ? null : getHeroImage(image);
  const isCompact = plain || size === "small" || size === "short";
  const body = subtitle ?? description;

  const scrollToContent = () => {
    const bottom = sectionRef.current.getBoundingClientRect().bottom + window.scrollY;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: bottom - 76, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className={`page-hero relative z-10 flex items-center justify-center overflow-hidden px-6 ${
        plain
          ? "page-hero--plain min-h-0 bg-[#021732] px-6 pt-[161px] pb-0 max-[1023px]:px-5 max-[1023px]:pt-[137px]"
          : isCompact
            ? "pt-36 pb-16"
            : "min-h-[60svh] pt-32 pb-24 md:pt-36"
      }`}
    >
      {photo ? (
        <>
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={photo.sizes}
            width={photo.width}
            height={photo.height}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[var(--hero-pos-mobile)] lg:object-[var(--hero-pos)]"
            style={{
              "--hero-pos": photo.position ?? "50% 50%",
              "--hero-pos-mobile": photo.mobilePosition ?? photo.position ?? "50% 50%",
            }}
          />
          <div className="absolute inset-0" style={{ backgroundImage: shade(photo.overlay) }} aria-hidden="true" />
        </>
      ) : !plain ? (
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c2d4a] to-[#021732]" aria-hidden="true" />
      ) : null}

      <Motion.div
        initial="hidden"
        animate="visible"
        className="relative z-10 flex max-w-4xl flex-col items-center text-center [text-shadow:0_1px_2px_rgba(2,23,50,0.45),0_2px_10px_rgba(2,23,50,0.3)]"
      >
        {eyebrow && (
          <Motion.p
            variants={rise}
            custom={0}
            className={`text-xs font-semibold tracking-[0.3em] uppercase [text-shadow:0_1px_3px_rgba(2,23,50,0.85)] lg:text-[13px] ${
              photo ? "text-white" : "text-[#D4A574]"
            }`}
          >
            {eyebrow}
          </Motion.p>
        )}
        <Motion.h1
          variants={rise}
          custom={1}
          className={`font-display leading-[1.15] font-light text-balance text-white ${
            plain
              ? "mt-0 text-[clamp(30px,4vw,50px)] uppercase tracking-[0.04em]"
              : `mt-4 tracking-[0.01em] ${
                  isCompact
                    ? "text-[2rem] sm:text-4xl lg:text-[2.75rem]"
                    : "text-[2.25rem] sm:text-5xl lg:text-[3.5rem]"
                }`
          }`}
        >
          {title}
        </Motion.h1>
        {body && (
          <Motion.p
            variants={rise}
            custom={2}
            className="zt-desc mt-5 max-w-2xl"
            style={{ textAlign: descriptionAlign }}
          >
            {body}
          </Motion.p>
        )}
        {children && (
          <Motion.div variants={rise} custom={3} className="mt-6">
            {children}
          </Motion.div>
        )}
      </Motion.div>

      {!isCompact && (
        <Motion.button
          type="button"
          onClick={scrollToContent}
          aria-label="Scroll down to the page content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="group absolute bottom-6 left-1/2 z-10 -ml-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4A574] text-[#021732] hover:bg-[#e2b98d] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40 focus-visible:outline-none lg:bottom-8"
        >
          <ArrowDown size={16} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </Motion.button>
      )}
    </section>
  );
}
