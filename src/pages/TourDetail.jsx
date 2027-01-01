import React, { useId, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarCheck, ChevronDown, Compass, FileText, MapPin } from "lucide-react";
import AnimatedButton from "../components/ui/AnimatedButton";
import BookingStepsFlow from "../components/BookingStepsFlow";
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

export function JourneyAccordion({ rows }) {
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
  if (tour.slug === "nyungwe-forest-lake-kivu-escape" || tour.slug === "kigali-unfiltered")
    return <CustomTourFeatureImage tour={tour} />;
  if (tour.slug === "nyungwe-2day-chimpanzee")
    return <NyungweCollage />;
  if (tour.slug === "nyungwe-uwinka-1day" || tour.slug === "nyungwe-gisakura-1day") {
    const img = getTourImageProps(tour, sizes);
    return (
      <picture>
        <source media={DESKTOP_IMG_MEDIA} srcSet={img.srcSet || img.src} sizes={img.srcSet ? img.sizes : undefined} />
        <img src={PLACEHOLDER_PIXEL} alt={tour.imageAlt || tour.title} style={img.style} className="ztd-aside__img" decoding="async" />
      </picture>
    );
  }

  function CustomTourFeatureImage({ tour }) {
    const isNyungwe = tour.slug === "nyungwe-forest-lake-kivu-escape";
    const base = isNyungwe
      ? "/assets/tours/nyungwe-forest-lake-kivu-escape"
      : "/assets/tours/kigali-unfiltered";
    const width = isNyungwe ? 722 : 724;
    const height = 1280;
    const srcSet = `${base}-480.webp 480w, ${base}-${width}.webp ${width}w`;
    return (
      <div className="ztd-custom-photo">
        <img
          src={`${base}-${width}.webp`}
          alt=""
          aria-hidden="true"
          className="ztd-custom-photo__bg"
          decoding="async"
        />
        <img
          src={`${base}-${width}.webp`}
          srcSet={srcSet}
          sizes="(min-width: 1101px) 44vw, 100vw"
          width={width}
          height={height}
          alt={tour.imageAlt || tour.title}
          className="ztd-custom-photo__fg"
          decoding="async"
        />
      </div>
    );
  }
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

function clientPhotoProps(base, widths, sizes, width, height) {
  const url = (w) => `/assets/tours/${base}-${w}.webp`;
  return {
    src: url(widths.at(-1)),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
    sizes,
    width,
    height,
  };
}

function NyungweCollage() {
  const sizes = "(min-width: 1101px) 44vw, 100vw";
  const chimp = getTourImageProps({
    slug: "nyungwe-2day-chimpanzee",
    image: "/assets/tours/nyungwe-chimpanzee-720.webp",
    imageAlt: "Chimpanzees in the forest",
    imagePosition: "50% 50%",
  }, sizes);
  const waterfall = clientPhotoProps("nyungwe-collage-waterfall", [480, 810], sizes, 810, 1080);
  const canopy = clientPhotoProps("nyungwe-canopy-woman", [480, 800, 1080], sizes, 1080, 1621);
  const zipline = clientPhotoProps("nyungwe-zipline", [480, 960, 1080], sizes, 1080, 720);
  return (
    <div className="ztd-collage" aria-label="Nyungwe chimpanzees, waterfall, canopy walkway and zipline">
      <img {...chimp} alt="Chimpanzees in the forest" />
      <img {...waterfall} alt="A waterfall in the Nyungwe rainforest" />
      <img {...canopy} alt="A woman in a brown jacket standing on the Nyungwe canopy walkway" />
      <img {...zipline} alt="A traveller on the zipline above the Nyungwe rainforest" />
    </div>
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

const STEP_ICONS = [Compass, FileText, CalendarCheck, MapPin];
const TOUR_BOOKING_STEPS = BOOKING_STEPS.map((step, i) => ({
  ...step,
  icon: STEP_ICONS[i] || Compass,
}));

function HowToBook() {
  return (
    <section className="ztd-steps" aria-labelledby="ztd-how-to-book">
      <div className="ztd-steps__head">
        <span className="ztd-steps__accent" aria-hidden="true"></span>
        <h2 id="ztd-how-to-book">How to Book</h2>
      </div>
      <BookingStepsFlow steps={TOUR_BOOKING_STEPS} />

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
