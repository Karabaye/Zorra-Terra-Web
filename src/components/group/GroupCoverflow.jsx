import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AnimatedButton from "../ui/AnimatedButton";
import { groupPhotoProps } from "./groupPhotos";
import "./GroupCoverflow.css";

/*
  3D cover-flow of the group experiences (adapted from the 21st.dev "3D Coverflow Carousel",
  in the site’s navy, gold and Georgia). Each card shows its photo and title only; the centre card opens the experience’s page;
  side cards bring themselves to the centre. Arrows, swipe and arrow keys (while the carousel
  has focus) move it. Autoplay pauses on hover/focus and is
  off when the visitor prefers reduced motion.
*/

const AUTOPLAY_MS = 6000;

function position(offset, total) {
  if (offset === 0) return "center";
  if (offset === 1) return "next1";
  if (offset === total - 1) return "prev1";
  if (offset === 2) return "next2";
  if (offset === total - 2) return "prev2";
  return "hidden";
}

function Chevron({ left = false }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d={left ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export default function GroupCoverflow({ items, label = "Group experiences" }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false); // the visitor moved it: announce changes
  const touchX = useRef(0);
  const total = items.length;

  const go = useCallback((i) => setIndex(((i % total) + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const byVisitor = (fn) => () => {
    setTouched(true);
    fn();
  };

  useEffect(() => {
    if (paused || total < 2) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, next, total]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      byVisitor(prev)();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      byVisitor(next)();
    }
  };

  const current = items[index];

  return (
    <div
      className="gcf"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
        setPaused(true);
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 45) byVisitor(dx < 0 ? next : prev)();
      }}
    >
      {/* Soft, blurred copy of the current photo behind everything */}
      <div className="gcf-ambient" aria-hidden="true">
        <img key={current.slug} {...groupPhotoProps(current.photo, "50vw")} alt="" />
      </div>

      <div className="gcf-stage">
        {items.map((item, i) => {
          const pos = position((i - index + total) % total, total);
          const isCenter = pos === "center";
          const href = `/group-trips/${item.slug}`;
          return (
            <article
              key={item.slug}
              className={`gcf-card is-${pos}`}
              aria-hidden={isCenter ? undefined : true}
              onClick={isCenter ? undefined : byVisitor(() => go(i))}
            >
              <img
                {...groupPhotoProps(item.photo, "(min-width: 1024px) 360px, 320px")}
                alt=""
                loading={pos === "hidden" ? "lazy" : "eager"}
                decoding="async"
              />
              <div className="gcf-card__shade" />
              <div className="gcf-card__content">
                <div className="gcf-card__body">
                  <h3 className="gcf-card__title">
                    <Link to={href} className="gcf-card__link" tabIndex={isCenter ? undefined : -1}>
                      {item.title}
                    </Link>
                  </h3>
                  <span className="gcf-card__line" aria-hidden="true" />
                  <AnimatedButton
                    to={href}
                    tabIndex={isCenter ? undefined : -1}
                    className="gcf-card__cta gap-2 rounded-lg px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase"
                    aria-label={`View experience: ${item.title}`}
                  >
                    View Experience
                  </AnimatedButton>
                </div>
              </div>
            </article>
          );
        })}

        <button type="button" className="gcf-arrow gcf-arrow--prev" onClick={byVisitor(prev)} aria-label="Previous experience">
          <Chevron left />
        </button>
        <button type="button" className="gcf-arrow gcf-arrow--next" onClick={byVisitor(next)} aria-label="Next experience">
          <Chevron />
        </button>
      </div>

      <p className="gcf-sr" aria-live={touched ? "polite" : "off"}>
        {current.title}
      </p>
    </div>
  );
}
