import React from "react";
import { Link } from "react-router-dom";
import AnimatedButton from "../ui/AnimatedButton";
import { getTourImageProps } from "./tourImage";
import "./TourCard.css";

/**
 * The one tour card (on /tours and under "Keep exploring"), kept simple like the
 * reference: photo, title, one short description and a full-width "View Trip →" bar.
 * Length, subtitle, price and every other detail are on the tour page itself.
 * The whole card is clickable (the title link stretches over it).
 */
export default function TourCard({ tour }) {
  const href = `/tours/${tour.slug}`;
  // The tour's own short card text; tours without one use their description.
  const description = tour.cardSummary ?? tour.summary;
  const imageProps = getTourImageProps(
    tour,
    "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
  );
  const imageStyle =
    tour.slug === "nyungwe-2day-chimpanzee"
      ? { ...imageProps.style, objectPosition: "50% 78%" }
      : tour.slug === "akagera-1day-bigfive-safari"
        ? { ...imageProps.style, objectFit: "cover", objectPosition: "50% 55%" }
        : imageProps.style;

  if (tour.slug === "nyungwe-forest-lake-kivu-escape" || tour.slug === "kigali-unfiltered") {
    return (
      <article className="zt-card">
        <div className="zt-card__media">
          <CustomTourCardImage tour={tour} />
        </div>
        <div className="zt-card__body">
          <h3 className="zt-card__title">
            <Link to={href} className="zt-card__link">
              {tour.title}
            </Link>
          </h3>
          <p className="zt-card__excerpt">{description}</p>
        </div>
        <AnimatedButton
          to={href}
          showArrow={false}
          className="zt-card__bar"
          aria-label={`View trip: ${tour.title}`}
        >
          View Trip
          <svg className="zt-card__arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </AnimatedButton>
      </article>
    );
  }

  return (
    <article className="zt-card">
      <div className="zt-card__media">
        <img
          {...imageProps}
          style={imageStyle}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="zt-card__body">
        <h3 className="zt-card__title">
          <Link to={href} className="zt-card__link">
            {tour.title}
          </Link>
        </h3>
        <p className="zt-card__excerpt">{description}</p>
      </div>

      <AnimatedButton
        to={href}
        showArrow={false}
        className="zt-card__bar"
        aria-label={`View trip: ${tour.title}`}
      >
        View Trip
        <svg className="zt-card__arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </AnimatedButton>
    </article>
  );
}

function CustomTourCardImage({ tour }) {
  if (tour.slug === "nyungwe-forest-lake-kivu-escape") {
    return (
      <div className="zt-custom-card" role="img" aria-label={tour.imageAlt}>
        <img src="/assets/tours/nyungwe-lake-top-722.webp" alt="" loading="lazy" decoding="async" />
        <img src="/assets/tours/nyungwe-forest-bottom-722.webp" alt="" loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="zt-custom-card zt-custom-card--four" role="img" aria-label={tour.imageAlt}>
      <img src="/assets/tours/kigali-cycle-356.webp" alt="" loading="lazy" decoding="async" />
      <img src="/assets/tours/kigali-park-361.webp" alt="" loading="lazy" decoding="async" />
      <img className="zt-custom-card__up" src="/assets/tours/kigali-city-356.webp" alt="" loading="lazy" decoding="async" />
      <img className="zt-custom-card__up" src="/assets/tours/kigali-palms-361.webp" alt="" loading="lazy" decoding="async" />
    </div>
  );
}
