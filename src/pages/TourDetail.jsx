import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarCheck, ChevronDown, Compass, FileText, MapPin } from "lucide-react";
import AnimatedButton from "../components/ui/AnimatedButton";
import { galleryPhotos, getGalleryImageProps } from "../components/gallery/galleryImageSources";
import { getTourImageProps } from "../components/tours/tourImage";
import { BOOKING_STEPS, durationLabelOf, getTour } from "../utilities/tours";
import {
  GROUP_TABLE_NOTE,
  PLACEHOLDER_NOTE,
  RESIDENT_NOTE,
  formatUsd,
  getTourPrice,
} from "../utilities/tourPrices";
import "../components/tours/TourDetail.css";

/*
  Tour page, one shared template for every tour in utilities/tours.js:
  plain title header → dropdown rows → (Plan Your Journey card + How to Book),
  with one large image above the card on desktop. Tags, tagline and summary stay in tour data
  for cards, search and SEO; photos stay in data/files for other pages.
*/

const photoById = new Map(galleryPhotos.map((p) => [p.id, p]));
// Plan Your Journey card button: the site's button, full width.
const SIDE_BTN = "w-full gap-2 rounded-lg px-4 py-3.5 text-[11px] font-bold tracking-[0.2em] uppercase";
const SIDE_TEXT = "Choose a ready-made trip, or ask us to adjust it. Every trip can be private.";
const groupLabel = (n) => `${n} ${n === 1 ? "person" : "people"}`;
const each = (total, people) => Math.round(total / people);
// 1x1 transparent GIF: <source media="(min-width: 1101px)"> provides the real photo on desktop only,
// so tablets and phones never download the hidden large image.
const PLACEHOLDER_PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const DESKTOP_IMG_MEDIA = "(min-width: 1101px)";

export default function TourDetail() {
  const { slug } = useParams();
  const tour = getTour(slug);
  if (!tour) return <TourNotFound />;
  // `key` resets accordion state when moving to another tour.
  return <TourPage key={tour.slug} tour={tour} />;
}

function TourPage({ tour }) {
  const price = getTourPrice(tour.slug);
  const duration = durationLabelOf(tour);
  const heroPhoto = tour.heroPhoto ? photoById.get(tour.heroPhoto) : null;
  const photos = tour.photos
    .filter((id) => id !== tour.heroPhoto)
    .map((id) => photoById.get(id))
    .filter(Boolean);
  // Single large image: the same right-column photo as before, shown on desktop only.
  const sidePhoto = heroPhoto ? null : (photos[photos.length - 1] ?? null);
  const rows = tour.sections
    ? tour.sections.map((section) => ({ label: section.label, body: sectionBody(section) }))
    : detailRows(tour, duration, price);

  return (
    <div className="ztd">
      <Hero tour={tour} />

      <div className="ztd-layout">
        <article className="ztd-article">
          <JourneyAccordion rows={rows} />
        </article>

        <aside className="ztd-aside" aria-label="Tour image and planning">
          <div className="ztd-aside__media">
            <TourFeatureImage tour={tour} photo={sidePhoto || heroPhoto || photos[0] || null} />
          </div>
          <div className="ztd-aside__panel">
            <PlanYourJourneyCard tour={tour} duration={duration} />
          </div>
        </aside>
      </div>

      <HowToBook />
    </div>
  );
}

/* ───────────── Title header ───────────── */

function Hero({ tour }) {
  return (
    <header className="ztd-hero ztd-hero--plain">
      <h1>{tour.title}</h1>
    </header>
  );
}

/* ───────────── Dropdown rows ───────────── */

function Points({ items }) {
  return (
    <ul className="ztd-rhythm">
      {items.map((item, i) => (
        <li key={`${item}-${i}`}>{item}</li>
      ))}
    </ul>
  );
}

function AccordionItem({ title, isOpen, onToggle, children, idBase }) {
  const contentId = `${idBase}-content`;
  const buttonId = `${idBase}-button`;
  return (
    <div className={`ztd-acc-item${isOpen ? " is-open" : ""}`}>
      <h2 className="ztd-acc-heading">
        <button
          id={buttonId}
          type="button"
          className="ztd-acc-trigger"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
        >
          <span className="ztd-acc-title">{title}</span>
          <ChevronDown className="ztd-acc-chevron" aria-hidden="true" />
        </button>
      </h2>
      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        className="ztd-acc-panel"
        hidden={!isOpen}
      >
        <div className="ztd-acc-inner">{children}</div>
      </div>
    </div>
  );
}

function JourneyAccordion({ rows }) {
  const [openIndex, setOpenIndex] = useState(0);
  const uid = useId().replace(/:/g, "");

  return (
    <div className="ztd-accordion" aria-label="Tour details">
      {rows.map((row, index) => (
        <AccordionItem
          key={`${row.label}-${index}`}
          idBase={`ztd-${uid}-${index}`}
          title={row.label}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex((i) => (i === index ? -1 : index))}
        >
          {row.body}
        </AccordionItem>
      ))}
    </div>
  );
}

/** Text and clean bullets only (no photos or captions) for tours with authored `sections`. */
function sectionBody(section) {
  return (
    <>
      {section.text ? <p>{section.text}</p> : null}
      {section.note ? <p className="ztd-note">{section.note}</p> : null}
      {section.list ? <Points items={section.list} /> : null}
      {section.items?.length
        ? section.items.map((item) => (
            <section key={item.title} className="ztd-exp">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </section>
          ))
        : null}
      {section.groups?.length
        ? section.groups.map((group) => (
            <section key={group.title} className="ztd-exp">
              <h3>{group.title}</h3>
              {group.subtitle ? <p className="ztd-exp__sub">{group.subtitle}</p> : null}
              {group.items ? <Points items={group.items} /> : null}
              {group.footer ? <p className="ztd-note">{group.footer}</p> : null}
            </section>
          ))
        : null}
      {section.routes?.length ? (
        <ul className="ztd-rhythm" aria-label="Drive times">
          {section.routes.map((r) => (
            <li key={r.route}>
              {r.route} — {r.time}
            </li>
          ))}
        </ul>
      ) : null}
      {section.footnote ? <p className="ztd-note">{section.footnote}</p> : null}
      {section.footer ? <p className="ztd-note">{section.footer}</p> : null}
    </>
  );
}

/* "Day 1 · Kigali" -> "Day 1 - Kigali"; plain "Day 1" stays "Day 1". */
function dayRowLabel(when) {
  const m = String(when).match(/^(Day\s+\d+)\s*[·•:|–—-]\s*(.+)$/i);
  return m ? `${m[1]} - ${m[2]}` : String(when);
}

function tripDetailsBody(tour, duration) {
  if (tour.keyFacts?.length) {
    const facts =
      duration && !tour.keyFacts.some((f) => f.icon === "duration" || /^duration$/i.test(f.label))
        ? [{ label: "Duration", value: duration }, ...tour.keyFacts]
        : tour.keyFacts;
    return (
      <ul className="ztd-rhythm">
        {facts.map((f) => (
          <li key={f.label}>
            <b>{f.label}:</b> {f.value}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="ztd-rhythm">
      {duration ? (
        <li>
          <b>Duration:</b> {duration}
        </li>
      ) : null}
      {tour.category ? (
        <li>
          <b>Trip type:</b> {tour.category}
        </li>
      ) : null}
      {tour.idealFor ? <li>{tour.idealFor}</li> : null}
    </ul>
  );
}

function priceRowBody(tour, price) {
  if (!price) {
    return (
      <>
        <p>Request a personalised quote</p>
        {tour.priceNote ? <p className="ztd-note">{tour.priceNote}</p> : null}
      </>
    );
  }
  if (price.groupTable) {
    return (
      <>
        <ul className="ztd-rhythm">
          {price.groupTable.rows.map((r) => (
            <li key={r.people}>
              <b>{groupLabel(r.people)}:</b>{" "}
              {price.groupTable.columns
                .map(
                  (c) =>
                    `${c.label} ${formatUsd(r[c.id])}${r.people > 1 ? ` (${formatUsd(each(r[c.id], r.people))} each)` : ""}`,
                )
                .join(" · ")}
            </li>
          ))}
        </ul>
        <p className="ztd-note">{GROUP_TABLE_NOTE}</p>
      </>
    );
  }
  return (
    <>
      <ul className="ztd-rhythm">
        <li>From {formatUsd(price.from)} per person · international visitors, 2 people sharing</li>
      </ul>
      <p className="ztd-note">
        {price.isPlaceholder ? `${PLACEHOLDER_NOTE} ` : ""}
        {RESIDENT_NOTE}
      </p>
    </>
  );
}

/**
 * Dropdown rows for tours without authored `sections`:
 * 1. Trip Details (facts: duration, pickup, hotels, minimum age, etc.)
 * 2+. One row per day for day-by-day itineraries (replacing the "Itinerary" heading),
 *     then the tour's remaining sections one row each. First row opens by default.
 */
function detailRows(tour, duration, price) {
  const rows = [{ label: "Trip Details", body: tripDetailsBody(tour, duration) }];

  if (tour.itinerary?.length) {
    if (tour.itinerary.some((s) => s.points)) {
      for (const step of tour.itinerary) {
        rows.push({
          label: dayRowLabel(step.when),
          body: <Points items={step.points ?? []} />,
        });
      }
    } else {
      // Timed schedule of a 1-day trip (e.g. 05:30 Pickup...): keep it in the Day 1 row, no "Itinerary" row.
      rows.push({
        label: "Day 1",
        body: (
          <ul className="ztd-rhythm">
            {tour.itinerary.map((step, i) => (
              <li key={`${step.when}-${i}`}>
                <b>{step.when}</b> — {step.text}
              </li>
            ))}
          </ul>
        ),
      });
    }
  }

  if (tour.included?.length || tour.notIncluded?.length) {
    rows.push({
      label: "What’s Included",
      body: (
        <>
          {tour.included?.length ? (
            <section className="ztd-exp">
              <h3>Included</h3>
              <Points items={tour.included} />
            </section>
          ) : null}
          {tour.notIncluded?.length ? (
            <section className="ztd-exp">
              <h3>Not included</h3>
              <Points items={tour.notIncluded} />
            </section>
          ) : null}
        </>
      ),
    });
  }

  if (tour.goodToKnow?.length) {
    rows.push({ label: "Good to Know", body: <Points items={tour.goodToKnow} /> });
  }

  rows.push({ label: "Price", body: priceRowBody(tour, price) });
  return rows;
}

/* ───────────── Right column: image + Plan Your Journey card ───────────── */

function TourFeatureImage({ tour, photo }) {
  const sizes = "(min-width: 1101px) 44vw, 100vw";
  const img = photo ? getGalleryImageProps(photo, sizes) : getTourImageProps(tour, sizes);
  return (
    <picture>
      <source
        media={DESKTOP_IMG_MEDIA}
        srcSet={img.srcSet || img.src}
        sizes={img.srcSet ? img.sizes : undefined}
      />
      <img
        src={PLACEHOLDER_PIXEL}
        alt={photo?.alt || tour.imageAlt || tour.title}
        style={img.style}
        className="ztd-aside__img"
        decoding="async"
      />
    </picture>
  );
}

function PlanYourJourneyCard({ tour, duration }) {
  return (
    <div className="ztd-side" aria-label="Plan your journey">
      <div className="ztd-side__body">
        <p className="ztd-side__kicker">Plan your journey</p>
        <p className="ztd-side__text">{SIDE_TEXT}</p>
        {duration ? (
          <div className="ztd-side__meta">
            <span>Duration</span>
            <b>{duration}</b>
          </div>
        ) : null}
      </div>
      <div className="ztd-side__actions">
        <AnimatedButton to="/booking" state={{ packageName: tour.title }} className={SIDE_BTN}>
          Book This Trip
        </AnimatedButton>
      </div>
    </div>
  );
}

/* ───────────── After the reading column ───────────── */

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Fallback positions (4 equal columns in a 1200px row, 74px circles, 45px stagger)
// so prerendered HTML already has sensible curves before client measurement runs.
const FALLBACK_ICON_CENTERS = [
  { cx: 139.5, cy: 37, r: 37 },
  { cx: 446.5, cy: 82, r: 37 },
  { cx: 753.5, cy: 37, r: 37 },
  { cx: 1060.5, cy: 82, r: 37 },
];

/**
 * Curved dashed links between adjacent icon circles, alternating down / up / down.
 * Each curve starts/ends 12px outside a circle with a horizontal tangent, so with a
 * 45px stagger every point stays within y in [37, 82]: outside both circles and
 * strictly above the step titles (which start at y = 94 and y = 139).
 */
function buildConnectorPaths(centers) {
  const gap = 12;
  const paths = [];
  for (let i = 0; i < centers.length - 1; i += 1) {
    const a = centers[i];
    const b = centers[i + 1];
    if (!a || !b) continue;
    const x1 = a.cx + a.r + gap;
    const y1 = a.cy;
    const x2 = b.cx - b.r - gap;
    const y2 = b.cy;
    const dx = Math.max(0, x2 - x1);
    const c1x = x1 + dx * 0.5;
    const c2x = x2 - dx * 0.5;
    paths.push(
      `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${y1.toFixed(1)}, ${c2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    );
  }
  return paths;
}

// One icon family (lucide) and one line style for all four steps:
// compass, document, calendar with check, location pin.
const STEP_ICONS = [Compass, FileText, CalendarCheck, MapPin];

function HowToBook() {
  const flowRef = useRef(null);
  const iconRefs = useRef([]);
  const [geometry, setGeometry] = useState(() => ({
    width: 1200,
    height: 300,
    paths: buildConnectorPaths(FALLBACK_ICON_CENTERS),
  }));

  useIsoLayoutEffect(() => {
    const flow = flowRef.current;
    if (!flow) return undefined;

    const update = () => {
      // Desktop flow is display:none on tablet/mobile; nothing to draw there.
      if (flow.offsetWidth === 0 || flow.offsetHeight === 0) return;
      const flowRect = flow.getBoundingClientRect();
      const centers = iconRefs.current.map((el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          cx: r.left - flowRect.left + r.width / 2,
          cy: r.top - flowRect.top + r.height / 2,
          r: r.width / 2,
        };
      });
      if (centers.some((c) => !c)) return;
      const next = {
        width: flowRect.width,
        height: flowRect.height,
        paths: buildConnectorPaths(centers),
      };
      setGeometry((prev) =>
        prev.width === next.width && prev.height === next.height && prev.paths.join("|") === next.paths.join("|")
          ? prev
          : next,
      );
    };

    update();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(flow);
    window.addEventListener("resize", update);
    document.fonts?.ready?.then(update).catch(() => {});
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="ztd-steps" aria-labelledby="ztd-how-to-book">
      <div className="ztd-steps__head">
        <span className="ztd-steps__accent" aria-hidden="true"></span>
        <h2 id="ztd-how-to-book">How to Book</h2>
      </div>

      <div className="ztd-steps__flow" aria-label="Booking steps" ref={flowRef}>
        <svg
          className="ztd-steps__lines"
          viewBox={`0 0 ${geometry.width} ${geometry.height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {geometry.paths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>

        <ol className="ztd-steps__list">
          {BOOKING_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i] || Compass;
            const stagger = i % 2 === 1 ? " is-lower" : "";
            return (
              <li key={step.title} className={`ztd-step${stagger}`}>
                <div
                  className="ztd-step__icon"
                  aria-hidden="true"
                  ref={(el) => {
                    iconRefs.current[i] = el;
                  }}
                >
                  <Icon strokeWidth={1.6} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="ztd-steps__flow ztd-steps__flow--mobile" aria-label="Booking steps">
        <ol className="ztd-steps__list ztd-steps__list--mobile">
          {BOOKING_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i] || Compass;
            return (
              <li key={step.title} className="ztd-step ztd-step--mobile">
                <div className="ztd-step__rail" aria-hidden="true">
                  <div className="ztd-step__icon">
                    <Icon strokeWidth={1.6} />
                  </div>
                  {i < BOOKING_STEPS.length - 1 ? <span className="ztd-step__line"></span> : null}
                </div>
                <div className="ztd-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="ztd-steps__note">
        Gorilla trekking and other permits are non-refundable once purchased. See our{" "}
        <Link to="/cancellation-policy">Cancellation Policy</Link>.
      </p>
    </section>
  );
}

function TourNotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#021732] px-6 pt-32 pb-24 text-center text-white">
      <h1 className="mb-4 text-4xl font-light md:text-5xl">Tour Not Found</h1>
      <p className="zt-desc mb-8 max-w-xl">
        The tour you are looking for does not exist or may have been updated.
      </p>
      <AnimatedButton
        to="/tours"
        showArrow={false}
        className="gap-2 rounded-lg px-6 py-3 text-xs font-semibold tracking-widest uppercase"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Tours
      </AnimatedButton>
    </div>
  );
}
