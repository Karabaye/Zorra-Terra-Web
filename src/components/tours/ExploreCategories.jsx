import React from "react";
import { motion as Motion } from "framer-motion";
import { groupPhotoProps } from "../group/groupPhotos";
import { EXPLORE_CATEGORIES, EXPLORE_HEADING, EXPLORE_SUBLINE } from "../../utilities/tours";
import "./ExploreCategories.css";

/**
 * "Explore Rwanda your way" (owner's text): four photo cards above the tour grid.
 * Choosing one filters the grid to the matching tours and scrolls to it; choosing it again shows all.
 */
export default function ExploreCategories({ active, onSelect }) {
  return (
    <div className="ex" aria-labelledby="ex-heading" role="group">
      <div className="ex-head">
        <span className="ex-mark" aria-hidden="true" />
        <h2 id="ex-heading">{EXPLORE_HEADING}</h2>
        <p>{EXPLORE_SUBLINE}</p>
      </div>

      <ul className="ex-grid">
        {EXPLORE_CATEGORIES.map((c, i) => {
          const isOn = active === c.id;
          return (
            <Motion.li
              key={c.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <button type="button" className={`ex-card${isOn ? " is-on" : ""}`} aria-pressed={isOn} onClick={() => onSelect(c.id)}>
                <img
                  {...groupPhotoProps(c.photo, "(min-width: 1024px) 290px, (min-width: 640px) 45vw, 90vw")}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="ex-card__shade" aria-hidden="true" />
                <span className="ex-card__body">
                  <span className="ex-card__title">{c.title}</span>
                  <span className="ex-card__text">{c.text}</span>
                  <span className="ex-card__cta" aria-hidden="true">
                    {isOn ? "Show all tours" : "See the tours"}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                {c.photo.credit ? (
                  <span className="ex-card__credit">
                    Photo: {c.photo.credit.author}, {c.photo.credit.license}
                  </span>
                ) : null}
              </button>
            </Motion.li>
          );
        })}
      </ul>
    </div>
  );
}
