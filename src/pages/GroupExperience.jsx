import React, { useMemo, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import {
  BedDouble,
  Calendar,
  Car,
  Check,
  Clock,
  Compass,
  Expand,
  Flag,
  FileText,
  Lightbulb,
  MapPin,
  Mountain,
  Plus,
  Sparkles,
  Sun,
  Users,
  UsersRound,
} from "lucide-react";
import AnimatedButton from "../components/ui/AnimatedButton";
import BookingStepsFlow from "../components/BookingStepsFlow";
import GalleryLightbox from "../components/gallery/GalleryLightbox";
import { galleryPhotos, getGalleryImageProps } from "../components/gallery/galleryImageSources";
import { groupPhotoProps } from "../components/group/groupPhotos";
import GroupTile from "../components/group/GroupTile";
import { FactIcon, GroupSteps, Highlight } from "../components/group/GroupParts";
import NotFound from "./NotFound";
import { getTour } from "../utilities/tours";
import {
  GROUP_BOOK_LABEL,
  GROUP_CLOSING,
  GROUP_FACTS,
  GROUP_STEPS,
  getGroupExperience,
  moreGroupExperiences,
} from "../utilities/groupTrips";
import { getGroupInfo } from "../utilities/groupTripsInfo";
import { JourneyAccordion } from "./TourDetail";
import "../components/tours/TourDetail.css";
import "../components/group/GroupExperience.css";

/*
  A group experience page (/group-trips/<slug>), like a tour page:
  photo hero → facts bar → tabs (Overview · Includes/Optional · Good to know · How to book)
  beside an "At a glance" panel (key facts, map, Request a Quote) → More group experiences.
  The owner’s text is in utilities/groupTrips.js; the researched destination information
  is in utilities/groupTripsInfo.js. Old links /group-trips/<tour> still go to the tour page.
*/

const photoById = new Map(galleryPhotos.map((p) => [p.id, p]));
const GLANCE_ICONS = { pin: MapPin, car: Car, clock: Clock, bed: BedDouble, flag: Flag, sparkles: Sparkles, users: Users, sun: Sun };

function Arrow({ left = false }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={left ? { transform: "rotate(180deg)" } : undefined}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GroupExperience() {
  const { slug } = useParams();
  const experience = getGroupExperience(slug);
  if (!experience) {
    // Old addresses: tour pages used to live at /group-trips/<tour>
    if (getTour(slug)) return <Navigate to={`/tours/${slug}`} replace />;
    return <NotFound />;
  }
  return <ExperiencePage key={experience.slug} exp={experience} />;
}

function ExperiencePage({ exp }) {
  const info = getGroupInfo(exp.slug);
  const listLabel = exp.includes ? "Includes" : exp.optional ? "Optional" : null;
  const tabs = [
    { id: "overview", label: "Overview" },
    ...(listLabel ? [{ id: "list", label: listLabel }] : []),
    { id: "know", label: "Good to know" },
    { id: "book", label: "How to book" },
  ];
  const more = useMemo(() => moreGroupExperiences(exp.slug), [exp.slug]);
  if (exp.slug === "bigogwe-golden-monkey")
    return <BigogwePage exp={exp} info={info} more={more} />;
  return <GenericGroupPage exp={exp} info={info} more={more} />;
  return (
    <div className="ztd gx">
      <header className="ztd-hero ztd-hero--plain gx-hero">
        <div className="ztd-hero__inner">
          <Link to="/group-trips" className="ztd-back">
            <Arrow left /> Back to group trips
          </Link>
          {exp.label ? <p className="ztd-hero__eyebrow">{exp.label}</p> : null}
          <h1>{exp.title}</h1>
        </div>
      </header>

      {/* Group sizes and dates (the brief’s intro facts) */}
      <ul className="gx-facts" aria-label="Group sizes and dates">
        {GROUP_FACTS.map((f) => (
          <li key={f.icon}>
            <span className="gx-facts__icon">
              <FactIcon name={f.icon} />
            </span>
            <span>
              <span className="gx-facts__label">{f.label}</span>
              <span className="gx-facts__value">{f.short}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="gx-layout">
        <article className="gx-main">
          <nav className="ztd-crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/group-trips">Group Trips</Link>
              </li>
              <li aria-current="page">{exp.title}</li>
            </ol>
          </nav>

          <Tabs tabs={tabs} id={exp.slug}>
            {{
              overview: <Overview exp={exp} info={info} />,
              list: listLabel ? <IncludedList exp={exp} /> : null,
              know: <GoodToKnow info={info} />,
              book: (
                <div className="gx-book">
                  <GroupSteps vertical />
                  <p className="gx-book__line">{GROUP_CLOSING}</p>
                  <AnimatedButton
                    to="/booking"
                    state={{ packageName: exp.title }}
                    className="gap-2 rounded-xl px-7 py-3.5 text-[14px] font-bold tracking-wide"
                  >
                    {GROUP_BOOK_LABEL}
                  </AnimatedButton>
                </div>
              ),
            }}
          </Tabs>
        </article>

        <Glance exp={exp} info={info} />
      </div>

      <section className="gx-more" aria-labelledby="gx-more-title">
        <h2 id="gx-more-title">More group experiences</h2>
        <div className="gt-tiles gt-tiles--three">
          {more.map((item) => (
            <GroupTile key={item.slug} item={item} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      </section>
    </div>
  );
}

function SpecialPoints({ items }) {
  return (
    <ul className="ztd-rhythm">
      {items.map((item, i) => (
        <li key={`${item}-${i}`}>
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </li>
      ))}
    </ul>
  );
}

function VolcanoPoints({ volcanoes, note }) {
  return (
    <>
      {volcanoes.map((v) => (
        <section key={v.name} className="gx-redesign__volcano">
          <h3>{v.name} — {v.height}</h3>
          <p>{v.text}</p>
        </section>
      ))}
      {note ? <p className="ztd-note">{note}</p> : null}
    </>
  );
}

function GenericOverview({ exp, info }) {
  const notes = exp.slug === "volcano-hiking" ? [] : (exp.notes ?? []);
  return (
    <>
      <p>
        {exp.slug === "celebrate"
          ? "Birthdays, anniversaries, proposals, and special occasions planned around your group, couple, family, and company retreats."
          : exp.description}
      </p>
      {notes.length ? <SpecialPoints items={notes} /> : null}
      {exp.link ? (
        <AnimatedButton
          to={exp.link.to}
          variant="outline"
          className="gx-link gap-2 rounded-lg border px-6 py-3 text-[13px] font-bold tracking-[0.12em] uppercase"
        >
          {exp.link.label}
        </AnimatedButton>
      ) : null}
    </>
  );
}

function GenericGroupPage({ exp, info, more }) {
  const rows = [
    { label: "Overview", body: <GenericOverview exp={exp} info={info} /> },
  ];
  if (info.highlights?.length)
    rows.push({ label: "Highlights", body: <SpecialPoints items={info.highlights} /> });
  if (exp.includes?.length)
    rows.push({ label: "What's Included", body: <SpecialPoints items={exp.includes} /> });
  if (exp.optional?.length)
    rows.push({ label: "Optional Extras", body: <SpecialPoints items={exp.optional} /> });
  if (exp.slug === "volcano-hiking") {
    rows.push({
      label: "Choose Your Volcano",
      body: (
        <VolcanoPoints
          volcanoes={info.volcanoes ?? []}
          note={exp.notes?.[0]}
        />
      ),
    });
  }
  if (info.about?.length) {
    rows.push({
      label: info.aboutTitle,
      body: (
        <>
          {info.about.map((text) => (
            <p key={text.slice(0, 40)}>{text}</p>
          ))}
        </>
      ),
    });
  }
  if (info.tips?.length)
    rows.push({ label: "Good to Know", body: <SpecialPoints items={info.tips} /> });

  const galleryPhoto = exp.photo?.gallery
    ? photoById.get(exp.photo.gallery)
    : null;
  const photoProps = galleryPhoto
    ? getGalleryImageProps(galleryPhoto, "(min-width: 1100px) 540px, 100vw")
    : exp.photo
      ? groupPhotoProps(exp.photo, "(min-width: 1100px) 540px, 100vw")
      : null;
  const photoAlt = galleryPhoto?.alt ?? exp.photo?.alt ?? exp.title;
  const photoCredit = exp.photo?.credit;
  const query = encodeURIComponent(info.map ?? "");

  return (
    <div className="ztd gx gx-redesign">
      <header className="ztd-hero ztd-hero--plain">
        <div className="ztd-hero__inner">
          <Link to="/group-trips" className="ztd-back">
            <Arrow left /> Back to group trips
          </Link>
          <h1>{exp.title}</h1>
        </div>
      </header>

      <div className="ztd-layout">
        <article className="ztd-article">
          <JourneyAccordion rows={rows} />
        </article>

        <aside className="ztd-aside" aria-label={`${exp.title} photo and trip details`}>
          <div className="ztd-aside__media">
            {photoProps ? (
              <img
                {...photoProps}
                alt={photoAlt}
                className="gx-bigogwe__photo"
                loading="eager"
                decoding="async"
              />
            ) : null}
            {photoCredit ? (
              <p className="gx-bigogwe__credit">
                Photo:{" "}
                <a href={photoCredit.page} target="_blank" rel="noopener noreferrer">
                  {photoCredit.author}
                </a>
                ,{" "}
                <a href={photoCredit.licenseUrl} target="_blank" rel="noopener noreferrer license">
                  {photoCredit.license}
                </a>
              </p>
            ) : null}
          </div>
          <GenericGlance exp={exp} info={info} query={query} />
        </aside>
      </div>

      <GenericHowToBook />

      <section className="gx-more" aria-labelledby="gx-more-title">
        <h2 id="gx-more-title">More group experiences</h2>
        <div className="gt-tiles gt-tiles--three">
          {more.map((item) => (
            <GroupTile key={item.slug} item={item} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      </section>
    </div>
  );
}

function GenericGlance({ exp, info, query }) {
  const rows = [
    ...(info.glance ?? []),
    ...(info.bestTime ? [{ label: "Best time", value: info.bestTime }] : []),
    { label: "Small group", value: GROUP_FACTS[0].short },
    { label: "Large group", value: GROUP_FACTS[1].short },
    { label: "Dates", value: info.dates ?? GROUP_FACTS[2].short },
  ];
  return (
    <div className="ztd-aside__panel">
      <div className="ztd-side gx-bigogwe__glance">
        <div className="ztd-side__body">
          <h2 className="gx-bigogwe__glance-title">At a Glance</h2>
          <dl className="gx-glance">
            {rows.map((row) => (
              <div key={row.label} className="gx-glance__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ztd-side__actions">
          {info.map ? (
            <a
              className="gx-bigogwe__map-link"
              href={`https://www.google.com/maps/search/?api=1&query=${query}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps
            </a>
          ) : null}
          <AnimatedButton
            to="/booking"
            state={{ packageName: exp.title }}
            className="gx-bigogwe__cta w-full gap-2 rounded-lg px-4 py-3.5 text-[13px] font-bold tracking-[0.12em] uppercase"
          >
            Request a Quote
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}

function GenericHowToBook() {
  const icons = [Compass, Calendar, UsersRound, FileText];
  const steps = GROUP_STEPS.map((step, i) => ({
    ...step,
    icon: icons[i],
  }));
  return (
    <section className="ztd ztd-steps gx-bigogwe__steps" aria-labelledby="gx-redesign-book">
      <div className="ztd-steps__head">
        <span className="ztd-steps__accent" aria-hidden="true" />
        <h2 id="gx-redesign-book">How to Book</h2>
      </div>
      <BookingStepsFlow steps={steps} />
    </section>
  );
}

function BigogwePage({ exp, info, more }) {
  const photo = exp.photos?.find((p) => p.file === "bigogwe-sunset");
  const rows = [
    { label: "Overview", body: <p>{exp.description}</p> },
    { label: "Highlights", body: <SpecialPoints items={info.highlights ?? []} /> },
    { label: "What's Included", body: <SpecialPoints items={exp.includes ?? []} /> },
    {
      label: "About the Golden Monkeys and Bigogwe",
      body: (
        <>
          {(info.about ?? []).map((text) => (
            <p key={text.slice(0, 40)}>{text}</p>
          ))}
        </>
      ),
    },
    { label: "Good to Know", body: <SpecialPoints items={info.tips ?? []} /> },
  ];
  const photoProps = photo
    ? groupPhotoProps(photo, "(min-width: 1100px) 540px, 100vw")
    : null;
  const query = encodeURIComponent(info.map ?? "Kinigi, Musanze, Rwanda");

  return (
    <div className="ztd gx gx-bigogwe gx-redesign">
      <header className="ztd-hero ztd-hero--plain">
        <div className="ztd-hero__inner">
          <Link to="/group-trips" className="ztd-back">
            <Arrow left /> Back to group trips
          </Link>
          <h1>{exp.title}</h1>
        </div>
      </header>

      <div className="ztd-layout">
        <article className="ztd-article">
          <JourneyAccordion rows={rows} />
        </article>

        <aside className="ztd-aside" aria-label="Bigogwe photo and trip details">
          <div className="ztd-aside__media">
            {photoProps ? (
              <img
                {...photoProps}
                alt={photo.alt ?? ""}
                className="gx-bigogwe__photo"
                loading="eager"
                decoding="async"
              />
            ) : null}
            {photo?.credit ? (
              <p className="gx-bigogwe__credit">
                Golden monkey photo:{" "}
                <a href={photo.credit.page} target="_blank" rel="noopener noreferrer">
                  {photo.credit.author}
                </a>
                ,{" "}
                <a href={photo.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">
                  {photo.credit.license}
                </a>
              </p>
            ) : null}
          </div>
          <BigogweGlance exp={exp} info={info} query={query} />
        </aside>
      </div>

      <BigogweHowToBook />

      <section className="gx-more" aria-labelledby="gx-more-title">
        <h2 id="gx-more-title">More group experiences</h2>
        <div className="gt-tiles gt-tiles--three">
          {more.map((item) => (
            <GroupTile key={item.slug} item={item} sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      </section>
    </div>
  );
}

function BigogweGlance({ exp, info, query }) {
  const where = info.glance?.find((row) => row.label === "Where")?.value;
  const trekStarts = info.glance?.find((row) => row.label === "Trek starts")?.value;
  const rows = [
    { label: "Where", value: where },
    { label: "Trek starts", value: trekStarts },
    { label: "Small group", value: GROUP_FACTS[0].short },
    { label: "Large group", value: GROUP_FACTS[1].short },
    { label: "Dates", value: GROUP_FACTS[2].short },
  ];
  return (
    <div className="ztd-aside__panel">
      <div className="ztd-side gx-bigogwe__glance">
        <div className="ztd-side__body">
          <h2 className="gx-bigogwe__glance-title">At a Glance</h2>
          <dl className="gx-glance">
            {rows.map((row) => (
              <div key={row.label} className="gx-glance__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ztd-side__actions">
          <a
            className="gx-bigogwe__map-link"
            href={`https://www.google.com/maps/search/?api=1&query=${query}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
          </a>
          <AnimatedButton
            to="/booking"
            state={{ packageName: exp.title }}
            className="gx-bigogwe__cta w-full gap-2 rounded-lg px-4 py-3.5 text-[13px] font-bold tracking-[0.12em] uppercase"
          >
            Request a Quote
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}

function BigogweHowToBook() {
  const icons = [Compass, Calendar, UsersRound, FileText];
  const steps = GROUP_STEPS.map((step, i) => ({
    ...step,
    icon: icons[i],
  }));
  return (
    <section className="ztd ztd-steps gx-bigogwe__steps" aria-labelledby="gx-bigogwe-book">
      <div className="ztd-steps__head">
        <span className="ztd-steps__accent" aria-hidden="true" />
        <h2 id="gx-bigogwe-book">How to Book</h2>
      </div>
      <BookingStepsFlow steps={steps} />
    </section>
  );
}

/* ───────────── "At a glance" panel ───────────── */

function Glance({ exp, info }) {
  const rows = [
    ...(info.glance ?? []),
    ...(exp.label ? [{ icon: "sparkles", label: "Best for", value: exp.label }] : []),
    ...(info.bestTime ? [{ icon: "sun", label: "Best time", value: info.bestTime }] : []),
  ];
  return (
    <aside className="gx-side" aria-labelledby="gx-glance-title">
      <p id="gx-glance-title" className="gx-side__kicker">
        At a glance
      </p>
      <dl className="gx-glance">
        {rows.map((r) => {
          const Icon = GLANCE_ICONS[r.icon] ?? MapPin;
          return (
            <div key={r.label} className="gx-glance__row">
              <dt>
                <span className="gx-glance__icon" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.7} />
                </span>
                {r.label}
              </dt>
              <dd>{r.value}</dd>
            </div>
          );
        })}
      </dl>
      {info.map ? <PlaceMap query={info.map} place={(info.glance ?? [])[0]?.value ?? exp.title} /> : null}
      <AnimatedButton
        to="/booking"
        state={{ packageName: exp.title }}
        className="gx-side__cta w-full gap-2 rounded-lg px-4 py-3.5 text-[12px] font-bold tracking-[0.2em] uppercase"
      >
        Request a Quote
      </AnimatedButton>
    </aside>
  );
}

/** A Google map that only loads when asked (no Google cookies until then). */
function PlaceMap({ query, place }) {
  const [show, setShow] = useState(false);
  const q = encodeURIComponent(query);
  return (
    <div className="gx-map">
      {show ? (
        <iframe
          title={`Map: ${place}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button type="button" className="gx-map__show" onClick={() => setShow(true)}>
          <span className="gx-map__pin" aria-hidden="true">
            <MapPin size={20} strokeWidth={1.8} />
          </span>
          <span className="gx-map__label">Show on map</span>
          <span className="gx-map__place">{place}</span>
        </button>
      )}
      <a className="gx-map__link" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
        Open in Google Maps
      </a>
    </div>
  );
}

/* ───────────── Tabs (animated gold underline; arrow keys move between tabs) ───────────── */

function Tabs({ tabs, id, children }) {
  const [active, setActive] = useState(tabs[0].id);
  const refs = useRef({});
  const onKey = (e, i) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const nextTab = tabs[(i + step + tabs.length) % tabs.length];
    setActive(nextTab.id);
    refs.current[nextTab.id]?.focus();
  };

  return (
    <div className="gx-tabs-wrap">
      <div className="gx-tabs" role="tablist" aria-label="About this experience">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            id={`${id}-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            aria-controls={`${id}-panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className="gx-tab"
          >
            {t.label}
            {active === t.id ? (
              <Motion.span layoutId={`gx-tab-line-${id}`} className="gx-tab__line" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />
            ) : null}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          id={`${id}-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${t.id}`}
          hidden={active !== t.id}
          className="gx-panel"
        >
          {children[t.id]}
        </div>
      ))}
    </div>
  );
}

/* ───────────── Panels ───────────── */

function Overview({ exp, info }) {
  // Photo strip: the experience's own photos, then our gallery photos (all open in the photo viewer)
  const strip = [
    ...(exp.photos ?? []).map((p) => {
      const props = groupPhotoProps(p, "(min-width: 981px) 180px, 50vw");
      return { ...p, id: `group-${p.file}`, webSrc: props.src, webSrcSet: props.srcSet };
    }),
    ...(exp.gallery ?? []).map((id) => photoById.get(id)).filter(Boolean),
  ];
  const credited = strip.filter((p) => p.credit);
  const [open, setOpen] = useState(null);
  const pair = (info.pairWith ?? []).map(getGroupExperience).filter(Boolean);

  return (
    <div className="gx-overview">
      <p className="gx-lead">{exp.description}</p>

      {exp.notes?.length ? (
        <ul className="gx-notes">
          {exp.notes.map((n) => (
            <li key={n}>
              <Lightbulb size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{n}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {exp.link ? (
        <AnimatedButton to={exp.link.to} variant="outline" className="gx-link gap-2 rounded-lg border px-6 py-3 text-[12px] font-bold tracking-[0.16em] uppercase">
          {exp.link.label}
        </AnimatedButton>
      ) : null}

      {info.about?.length ? (
        <section className="gx-about" aria-label={info.aboutTitle}>
          <h2 className="gx-h3">{info.aboutTitle}</h2>
          {info.about.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </section>
      ) : null}

      {info.volcanoes?.length ? (
        <ul className="gx-peaks" aria-label="The five volcanoes">
          {info.volcanoes.map((v) => (
            <li key={v.name}>
              <span className="gx-peaks__icon" aria-hidden="true">
                <Mountain size={18} strokeWidth={1.6} />
              </span>
              <span className="gx-peaks__name">{v.name}</span>
              <span className="gx-peaks__height">{v.height}</span>
              <span className="gx-peaks__text">{v.text}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {info.highlights?.length ? (
        <section className="gx-highlights" aria-label="Highlights">
          <h2 className="gx-h3">Highlights</h2>
          <ul>
            {info.highlights.map((h) => (
              <li key={h}>
                <Sparkles size={15} strokeWidth={1.8} aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {strip.length ? (
        <>
          <ul className="gx-strip" aria-label="Photos">
            {strip.map((p, i) => (
              <li key={p.id}>
                <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo: ${p.title ?? p.alt ?? "photo"}`}>
                  <img {...getGalleryImageProps(p, "(min-width: 981px) 180px, 25vw")} alt={p.alt ?? ""} loading="lazy" decoding="async" />
                  <span className="gx-strip__zoom" aria-hidden="true">
                    <Expand size={14} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {credited.map((p) => (
            // Required by the photo's licence (Wikimedia Commons)
            <p key={p.id} className="gx-strip-credit">
              {p.title} photo:{" "}
              <a href={p.credit.page} target="_blank" rel="noopener noreferrer">
                {p.credit.author}
              </a>
              ,{" "}
              <a href={p.credit.licenseUrl} target="_blank" rel="noopener noreferrer license">
                {p.credit.license}
              </a>
            </p>
          ))}
          <GalleryLightbox images={strip} index={open} onClose={() => setOpen(null)} onChange={setOpen} />
        </>
      ) : null}

      {pair.length ? (
        <section className="gx-pair" aria-label="Ideas from our group experiences">
          <h2 className="gx-h3">Ideas from our group experiences</h2>
          <ul>
            {pair.map((p) => (
              <li key={p.slug}>
                <Link to={`/group-trips/${p.slug}`}>
                  <img {...groupPhotoProps(p.photo, "120px")} alt="" loading="lazy" decoding="async" />
                  <span>
                    <span className="gx-pair__title">{p.title}</span>
                    {p.label ? <span className="gx-pair__label">{p.label}</span> : null}
                  </span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function IncludedList({ exp }) {
  const items = exp.includes ?? exp.optional;
  const Icon = exp.includes ? Check : Plus;
  return (
    <ul className="gx-checks">
      {items.map((item) => (
        <li key={item}>
          <span className="gx-checks__icon" aria-hidden="true">
            <Icon size={14} strokeWidth={2.4} />
          </span>
          <span className="gx-checks__text">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function GoodToKnow({ info }) {
  return (
    <div className="gx-know">
      {info.tips?.length ? (
        <section aria-label="Before you go">
          <h2 className="gx-h3">Before you go</h2>
          <ul className="gx-tips">
            {info.tips.map((t) => (
              <li key={t}>
                <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section aria-label="Travelling as a group">
        <h2 className="gx-h3">Travelling as a group</h2>
        <ul className="gx-group">
          {GROUP_FACTS.map((f) => (
            <li key={f.icon}>
              <span className="gx-group__icon" aria-hidden="true">
                <FactIcon name={f.icon} size={18} />
              </span>
              <span>
                <Highlight text={f.text} strong={f.strong} />
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
