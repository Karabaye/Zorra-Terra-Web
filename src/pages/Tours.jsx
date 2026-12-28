import React from "react";
import PageHero from "../components/PageHero";
import TourCards from "../components/tours/TourCards";

/** Tours page: hero, then every tour in one grid with one filter bar (all cards are the shared TourCard). */
export default function Tours() {
  return (
    <div className="min-h-screen bg-[#021732] text-white selection:bg-[#D4A574]/30 selection:text-white">
      <PageHero
        size="medium"
        title="Tours"
        description="Choose a ready-made trip, or ask us to adjust it. Every trip can be private."
        image="tours"
        plain
      />

      <TourCards />
    </div>
  );
}
