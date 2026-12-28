import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import TourCard from "./TourCard";
import ExploreCategories from "./ExploreCategories";
import { EXPLORE_CATEGORIES, SIGNATURE_SLUGS, TOURS, TOUR_FILTERS } from "../../utilities/tours";
import "./TourCards.css";

/*
  Every tour on /tours in one grid: the four journeys first (The Heart of Rwanda,
  Rwanda’s Signature Gorilla & Big Five Safari, Rwanda: Wild & Wonderful, Kigali Unfiltered),
  then every other tour.
  One filter bar on top: All | 1 Day | 2 Days | 3+ Days | Gorillas | Safari | Hiking | Culture.
*/

const ALL_TOURS = [
  ...SIGNATURE_SLUGS.map((slug) => TOURS.find((t) => t.slug === slug)).filter(Boolean),
  ...TOURS.filter((t) => !SIGNATURE_SLUGS.includes(t.slug)),
];

// The address's ?filter= (e.g. /tours?filter=hiking from the Group Trips page). The server
// snapshot is empty, so the prerendered page and the first browser render agree.
const noSubscribe = () => () => {};
const readSearch = () => window.location.search;
const serverSearch = () => "";

export default function TourCards({ tours = ALL_TOURS }) {
  const search = useSyncExternalStore(noSubscribe, readSearch, serverSearch);
  const fromUrl = new URLSearchParams(search).get("filter");
  const [chosen, setChosen] = useState(null);
  const active = chosen ?? (TOUR_FILTERS.some((f) => f.id === fromUrl) ? fromUrl : "all");
  const setActive = setChosen;
  // An explore card can be active too ("lake", "nature"); gorillas and safari share the filter bar's ids.
  const visible = useMemo(() => {
    const filter =
      TOUR_FILTERS.find((f) => f.id === active) ?? EXPLORE_CATEGORIES.find((c) => c.id === active) ?? TOUR_FILTERS[0];
    return tours.filter(filter.match);
  }, [active, tours]);
  const gridRef = useRef(null);
  const explore = (id) => {
    setActive(active === id ? "all" : id);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="all-tours" className="zt-tours" aria-labelledby="zt-tours-heading">
      <ExploreCategories active={active} onSelect={explore} />

      <h2 id="zt-tours-heading" ref={gridRef} className="zt-visually-hidden zt-grid-anchor">
        All tours
      </h2>

      <nav className="zt-filter" aria-label="Filter tours">
        {TOUR_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`zt-filter__btn${active === f.id ? " is-active" : ""}`}
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
          >
            {f.label}
          </button>
        ))}
      </nav>

      {/* For screen readers only */}
      <p className="zt-visually-hidden" aria-live="polite">
        {visible.length} {visible.length === 1 ? "tour" : "tours"} shown
      </p>

      {/* key: the cards fade in again when the filter changes */}
      <div className="zt-grid" key={active}>
        {visible.map((tour) => (
          <TourCard key={tour.slug} tour={tour} />
        ))}
      </div>
    </section>
  );
}
