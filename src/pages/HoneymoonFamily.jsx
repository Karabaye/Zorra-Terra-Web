import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Check, Info } from "lucide-react";
import PageHero from "../components/PageHero";
import AnimatedButton from "../components/ui/AnimatedButton";
import {
  HF_HEADLINE,
  HF_INTRO,
  HF_ITINERARY,
  HF_ITINERARY_PHOTO,
  HF_ITINERARY_TITLE,
  HF_PANELS,
  HF_QUOTE_TITLE,
} from "../utilities/honeymoonFamily";
import "../components/honeymoon/HoneymoonFamily.css";

/*
  Honeymoon & Family (/honeymoon-family), a scroll story:
  hero → intro (large, centred, "Scroll") → Honeymoon / Family / Itinerary rows, text and photo
  on alternating sides; each photo wipes in and the text drifts up as the row scrolls into view →
  Request Quote. Text: utilities/honeymoonFamily.js (owner’s document).
*/

const BTN = "gap-2 rounded-xl px-8 py-3.5 text-[15px] font-bold tracking-wide";
// <img> props for a photo in /assets/honeymoon (its sizes are listed in the data file)
const photoProps = (p, sizes) => ({
  src: `/assets/honeymoon/${p.file}-${p.widths.at(-1)}.webp`,
  srcSet: p.widths
    .map((w) => `/assets/honeymoon/${p.file}-${w}.webp ${w}w`)
    .join(", "),
  sizes,
  width: p.width,
  height: p.height,
});

export default function HoneymoonFamily() {
  const [honeymoon, family] = HF_PANELS;

  return (
    <div className="hf">
      <PageHero size="medium" title={HF_HEADLINE} image="honeymoon-family" plain />

      <section className="hf-intro" aria-label="Honeymoon and family trips">
        <Motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {HF_INTRO}
        </Motion.p>
        <span className="hf-scroll" aria-hidden="true">
          Scroll <ArrowDown size={14} strokeWidth={1.8} />
        </span>
      </section>

      <FeatureRow
        id={honeymoon.id}
        title={honeymoon.title}
        photo={honeymoon.photo}
      >
        <Items items={honeymoon.items} />
      </FeatureRow>

      <FeatureRow
        id={family.id}
        title={family.title}
        photo={family.photo}
        reverse
      >
        <Items items={family.items} />
        {family.note ? (
          <p className="hf-note">
            <Info size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>{family.note}</span>
          </p>
        ) : null}
      </FeatureRow>

      <FeatureRow
        id="itinerary"
        title={HF_ITINERARY_TITLE}
        photo={HF_ITINERARY_PHOTO}
      >
        <ol className="hf-stops">
          {HF_ITINERARY.map((s) => (
            <li
              key={s.place}
              className={s.optional ? "is-optional" : undefined}
            >
              <span className="hf-stops__days">{s.days}</span>
              <span className="hf-stops__place">{s.place}</span>
              <span className="hf-stops__text">{s.text}</span>
            </li>
          ))}
        </ol>
      </FeatureRow>

      <section className="hf-end" aria-labelledby="hf-end-title">
        <Motion.h2
          id="hf-end-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {HF_QUOTE_TITLE}
        </Motion.h2>
        <div className="hf-end__actions">
          {HF_PANELS.map((p, i) => (
            <AnimatedButton
              key={p.id}
              to="/booking"
              state={{ packageName: p.cta.packageName }}
              variant={i === 0 ? "primary" : "outline"}
              className={`${BTN}${i === 0 ? "" : " border"}`}
            >
              {p.cta.label}
            </AnimatedButton>
          ))}
        </div>
      </section>
    </div>
  );
}

/** One scroll row: text on one side, photo on the other. The photo wipes in from its outer edge. */
function FeatureRow({ id, title, photo, reverse = false, children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.5],
    reverse
      ? ["inset(0 0 0 100%)", "inset(0 0 0 0%)"]
      : ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
  );
  const y = useTransform(scrollYProgress, [0, 1], [-50, 0]);

  return (
    <section
      ref={ref}
      className={`hf-row${reverse ? " hf-row--reverse" : ""}`}
      aria-labelledby={`hf-row-${id}`}
    >
      <Motion.div className="hf-row__text" style={{ y }}>
        <h2 id={`hf-row-${id}`}>{title}</h2>
        <Motion.div className="hf-row__body" style={{ y }}>
          {children}
        </Motion.div>
      </Motion.div>
      <Motion.div className="hf-row__media" style={{ opacity, clipPath }}>
        <img
          {...photoProps(photo, "(min-width: 768px) 440px, 100vw")}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: photo.position }}
        />
      </Motion.div>
    </section>
  );
}

function Items({ items }) {
  return (
    <ul className="hf-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={15} strokeWidth={2.2} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
