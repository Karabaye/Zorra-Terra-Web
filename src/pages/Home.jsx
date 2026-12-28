import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion as Motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Clock3,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
} from "lucide-react";
import AnimatedButton from "../components/ui/AnimatedButton";
import { EXPERIENCE_ICONS } from "../components/home/ExperienceIcons";
import { groupPhotoProps } from "../components/group/groupPhotos";
import { getTourImageProps } from "../components/tours/tourImage";
import { durationLabelOf, getTour } from "../utilities/tours";
import {
  HOME_BOOKING,
  HOME_EXPLORE,
  HOME_POPULAR,
  HOME_TESTIMONIALS,
} from "../utilities/homeContent";
import "../components/home/Home.css";
import "../components/home/HomeSections.css";

/*
  Home (/). The hero video and its text live in ui/Header.jsx. Below it:
  1. Explore – open icon-led experience showcase
  2. Popular trips – horizontal image-and-information cards
  3. How to Book – stacking cards (after the StackingCards template the user chose)
  4. Testimonials – genuine, approved guest reviews (a short message until there are any)
  Text: utilities/homeContent.js. Section styles: components/home/HomeSections.css.
*/

const EASE = [0.22, 1, 0.36, 1];
const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay: i * 0.1, ease: EASE },
});
// A list whose items rise in one after another when it scrolls into view.
const listIn = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-80px" },
  variants: { hidden: {}, show: { transition: { staggerChildren: 0.1 } } },
};
const itemIn = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/** <img> props for homepage photos. */
function photoProps(photo, sizes) {
  if (photo.gallery) return groupPhotoProps({ gallery: photo.gallery }, sizes);
  if (photo.group) return groupPhotoProps({ ...photo, file: photo.group }, sizes);
  if (photo.tour) {
    const { alt: _alt, style: _style, ...props } = getTourImageProps(getTour(photo.tour), sizes);
    return props;
  }
  return {
    src: `${photo.base}-${photo.widths.at(-1)}.webp`,
    srcSet: photo.widths.map((w) => `${photo.base}-${w}.webp ${w}w`).join(", "),
    sizes,
    width: photo.width,
    height: photo.height,
  };
}

/** A popular-trip card's content: the owner's Home text, filled in from the tour where left out. */
function tripCard(trip) {
  const tour = getTour(trip.slug);
  return {
    tour,
    title: trip.title ?? tour.title,
    duration: durationLabelOf(tour),
    text: trip.text ?? tour.cardSummary,
    location: tour.location ?? "Rwanda",
  };
}

export default function Home() {
  return (
    <div className="hm">
      <Explore />
      <PopularTrips />
      <HowToBook />
      <Testimonials items={TESTIMONIALS} />
    </div>
  );
}

/** Section heading: gold script label (same script as the hero), heading and sub-line. */
function ScriptHead({ id, label, heading, subline, align = "center", children }) {
  return (
    <div className={`hx-head hx-head--${align}`}>
      {label ? (
        <Motion.p className="hx-script" {...reveal()}>
          {label}
        </Motion.p>
      ) : null}
      <Motion.h2 id={id} className="hm-h2" {...reveal(1)}>
        {heading}
      </Motion.h2>
      {subline ? (
        <Motion.p className="zt-desc hx-head__sub" {...reveal(2)}>
          {subline}
        </Motion.p>
      ) : null}
      {children}
    </div>
  );
}

/* ---------- 1. Choose your Rwanda experience ---------- */

function Explore() {
  return (
    <section className="hx-explore" aria-labelledby="hm-explore">
      <div className="hx-wrap">
        <ScriptHead
          id="hm-explore"
          label={HOME_EXPLORE.label}
          heading={HOME_EXPLORE.heading}
          subline={HOME_EXPLORE.subline}
        />
      </div>

      <Motion.ul className="hx-experience-grid" {...listIn}>
        {HOME_EXPLORE.tiles.map((tile) => {
          const Icon = EXPERIENCE_ICONS[tile.icon];
          return (
          <Motion.li key={tile.title} className="hx-experience-item" variants={itemIn}>
            <Link to={tile.to} className="hx-experience">
              <span className="hx-experience__icon" aria-hidden="true">
                {Icon ? <Icon /> : null}
              </span>
              <span className="hx-experience__title">{tile.title}</span>
              <span className="hx-experience__text">{tile.text}</span>
              <span className="hx-experience__link">
                {tile.link}
                <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </Link>
          </Motion.li>
          );
        })}
      </Motion.ul>

      <Motion.div className="hx-explore__cta" {...reveal(2)}>
        <AnimatedButton
          to={HOME_EXPLORE.cta.to}
          className="gap-2.5 rounded-lg px-8 py-3.5 text-[14px] font-bold tracking-wide"
        >
          {HOME_EXPLORE.cta.label}
        </AnimatedButton>
      </Motion.div>
    </section>
  );
}

/* ---------- 3. Popular trips ---------- */

function PopularTrips() {
  const bySlug = new Map(HOME_POPULAR.trips.map((trip) => [trip.slug, trip]));
  const cards = [...HOME_POPULAR.slider, ...HOME_POPULAR.tiles].map((slug) =>
    tripCard(bySlug.get(slug)),
  );
  const gorillaCard = {
    slug: "home-gorilla-trekking",
    title: "1-Day Gorilla Trekking",
    duration: "1 Day",
    location: "Volcanoes National Park",
    text: "Trek through the forest of Volcanoes National Park with a guide and spend one hour with a mountain gorilla family. Minimum age 15. Subject to gorilla permit availability.",
    imageAlt: "Close portrait of a mountain gorilla looking to the side, surrounded by green leaves.",
    photo: { gallery: "volcanoes-gorilla-portrait" },
  };
  const akageraIndex = cards.findIndex((card) => card.tour.slug === "akagera-1day-bigfive-safari");
  cards.splice(akageraIndex + 1, 0, gorillaCard);

  return (
    <section className="pt" aria-labelledby="hm-popular">
      <div className="pt__head">
        <h2 id="hm-popular" className="hm-h2 pt__title">
          {HOME_POPULAR.heading}
        </h2>
        <span className="pt__rule" aria-hidden="true" />
      </div>

      <ul className="pt-grid">
        {cards.map((card, index) => (
          <li key={card.tour?.slug ?? card.slug} className="pt-grid__item">
            <article className="pt-card">
              <div className="pt-card__media">
                <img
                  {...photoProps(
                    card.photo ?? { tour: card.tour.slug },
                    "(min-width: 1288px) 265px, (min-width: 1100px) 22vw, (min-width: 856px) 325px, (min-width: 640px) 42vw, 100vw",
                  )}
                  alt={card.imageAlt ?? card.tour?.imageAlt ?? ""}
                  loading={index < 2 ? "eager" : "lazy"}
                  decoding="async"
                  style={{ objectPosition: card.tour?.imagePosition ?? "50% 50%" }}
                />
              </div>
              <span className="pt-card__content">
                <h3 className="pt-card__title">
                  {card.title}
                </h3>
                <span className="pt-card__description">{card.text}</span>
                <span className="pt-card__divider" aria-hidden="true" />
                <span className="pt-card__details">
                  {card.duration ? (
                    <span className="pt-card__detail">
                      <Clock3 size={15} strokeWidth={1.7} aria-hidden="true" />
                      {card.duration}
                    </span>
                  ) : null}
                  {card.location ? (
                    <span className="pt-card__detail">
                      <MapPin size={15} strokeWidth={1.7} aria-hidden="true" />
                      {card.location}
                    </span>
                  ) : null}
                </span>
                <span className="pt-card__footer">
                  <Link
                    to="/booking"
                    state={{ packageName: card.title }}
                    className="pt-card__cta"
                  >
                    {HOME_POPULAR.button}
                    <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                  </Link>
                </span>
              </span>
            </article>
          </li>
        ))}
      </ul>

      <div className="pt__all">
        <AnimatedButton
          to={HOME_POPULAR.allTours.to}
          className="gap-2.5 rounded-lg px-7 py-3 text-[13px] font-bold tracking-wide"
        >
          {HOME_POPULAR.allLink}
        </AnimatedButton>
      </div>
    </section>
  );
}

/** Previous / Next arrows either side of the dots; shared by the trips and reviews sliders. */
function SliderNav({ active, go, labels, prevLabel, nextLabel, className = "" }) {
  return (
    <div className={`pt-slider__nav ${className}`.trim()}>
      <button
        type="button"
        className="pt-arrow pt-arrow--prev"
        aria-label={prevLabel}
        onClick={() => go(active - 1)}
      >
        <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <div className="pt-slider__dots">
        {labels.map((label, i) => (
          <button
            key={label + i}
            type="button"
            className={`pt-dot${i === active ? " is-active" : ""}`}
            aria-label={label}
            aria-current={i === active ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
      <button
        type="button"
        className="pt-arrow pt-arrow--next"
        aria-label={nextLabel}
        onClick={() => go(active + 1)}
      >
        <ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
    </div>
  );
}

/* ---------- 4. How to Book with Us ---------- */

/*
  Stacking cards, after the StackingCards template the user chose: every step is a large
  rounded card (text on the left, rounded photo on the right) in a sticky item, each one
  sitting a little lower than the one before. As you scroll, the next card slides over and
  the earlier ones shrink slightly from the top, so they stack.
  Card colours: the approved trust-panel palette (brand green, navy, gold, dark green).
*/

const STACK_SCALE = 0.03; // the template’s scaleMultiplier

/** One step: a sticky item whose card shrinks from the top as the following cards arrive. */
function BookingCard({ step, index, total, progress }) {
  const scaleTo = 1 - (total - index) * STACK_SCALE;
  const scale = useTransform(progress, [index * (1 / total), 1], [1, scaleTo]);
  return (
    <li className="bk-item" style={{ "--i": index }}>
      <Motion.article
        className={`bk-card bk-card--${index + 1}`}
        style={{ scale }}
      >
        <div className="bk-card__copy">
          <h3 className="bk-card__title">{step.title}</h3>
          <p className="bk-card__text">{step.text}</p>
        </div>
        <div className="bk-card__media">
          <img
            {...photoProps(step.photo, "(min-width: 640px) 520px, 90vw")}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: step.position }}
          />
        </div>
      </Motion.article>
    </li>
  );
}

function HowToBook() {
  const { steps } = HOME_BOOKING;
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bk" aria-labelledby="hm-booking">
      <div className="hx-wrap bk__head">
        <ScriptHead
          id="hm-booking"
          heading={HOME_BOOKING.heading}
          subline={HOME_BOOKING.subline}
        />
      </div>

      <ol ref={listRef} className="bk__list">
        {steps.map((step, i) => (
          <BookingCard
            key={step.title}
            step={step}
            index={i}
            total={steps.length}
            progress={scrollYProgress}
          />
        ))}
      </ol>

    </section>
  );
}

/* ---------- 5. Testimonials ---------- */

/*
  Genuine, owner-approved guest reviews only (utilities/homeContent.js, HOME_TESTIMONIALS).
  One large quote at a time in a navy panel: gold quotation mark, the guest’s words, their
  name, country and trip, gold stars only when the guest gave a rating, and where the review
  was given (linked to the original when public). Gold dots, a gentle cross-fade, swipe on
  phones, like the Popular trips slider. It sits where the old closing call to action was; with
  no approved review yet it shows a short honest message and a Tripadvisor review link.
*/

const QUOTE_MS = 8000;

/** Approved reviews only; anything incomplete or not approved is never shown. */
const TESTIMONIALS = HOME_TESTIMONIALS.items.filter(
  (t) => t && t.approved === true && t.quote && t.name,
);

function Stars({ rating }) {
  const n = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <p className="ts-stars" role="img" aria-label={`Rated ${n} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={17} strokeWidth={1.5} className={i < n ? "is-on" : undefined} />
      ))}
    </p>
  );
}

function Testimonials({ items }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const count = items.length;
  const go = (i) => setActive(((i % count) + count) % count);

  // Next review every few seconds (pauses on hover and focus).
  useEffect(() => {
    if (count < 2 || paused) return undefined;
    const timer = setTimeout(() => setActive((a) => (a + 1) % count), QUOTE_MS);
    return () => clearTimeout(timer);
  }, [active, paused, count]);

  return (
    <section className="ts" aria-labelledby="hm-testimonials">
      <div className="hx-wrap">
        <ScriptHead
          id="hm-testimonials"
          label={HOME_TESTIMONIALS.label}
          heading={HOME_TESTIMONIALS.heading}
        />

        <div
          className="ts-panel"
          role="region"
          aria-roledescription="carousel"
          aria-label={HOME_TESTIMONIALS.heading}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(active + 1);
            if (e.key === "ArrowLeft") go(active - 1);
          }}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse") touchX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (touchX.current === null) return;
            const dx = e.clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
          }}
          onPointerCancel={() => {
            touchX.current = null;
          }}
        >
          <span className="ts-mark" aria-hidden="true">
            &ldquo;
          </span>

          {count === 0 ? (
            <div className="ts-empty">
              <p className="ts-empty__text">{HOME_TESTIMONIALS.empty.text}</p>
              <p className="zt-desc ts-empty__invite">{HOME_TESTIMONIALS.empty.invite}</p>
              <AnimatedButton
                href={HOME_TESTIMONIALS.empty.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${HOME_TESTIMONIALS.empty.button} (opens in a new tab)`}
                variant="outline"
                className="ts-empty__cta gap-2 rounded-xl border px-8 py-3.5 text-[14px] font-bold tracking-wide"
              >
                {HOME_TESTIMONIALS.empty.button}
              </AnimatedButton>
            </div>
          ) : null}

          <div className="ts-stack">
            {items.map((t, i) => (
              <figure
                key={`${t.name}-${i}`}
                className={`ts-item${i === active ? " is-active" : ""}`}
                aria-hidden={i !== active}
                inert={i !== active}
              >
                {t.rating ? <Stars rating={t.rating} /> : null}
                <blockquote className="ts-quote">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="ts-who">
                  {t.photo ? (
                    <img
                      {...photoProps(t.photo, "72px")}
                      className="ts-photo"
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                  <span className="ts-who__text">
                    <span className="ts-name">{t.name}</span>
                    {t.country || t.trip ? (
                      <span className="ts-meta">
                        {[t.country, t.trip].filter(Boolean).join(" · ")}
                      </span>
                    ) : null}
                    {t.source ? (
                      t.sourceUrl ? (
                        <a
                          className="ts-source"
                          href={t.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t.source}
                        </a>
                      ) : (
                        <span className="ts-source">{t.source}</span>
                      )
                    ) : null}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {count > 1 ? (
            <SliderNav
              className="ts-nav"
              active={active}
              go={go}
              labels={items.map((t) => `Show review by ${t.name}`)}
              prevLabel="Previous review"
              nextLabel="Next review"
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
