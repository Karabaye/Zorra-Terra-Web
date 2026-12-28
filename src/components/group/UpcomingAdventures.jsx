import React, { useEffect, useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import AnimatedButton from "../ui/AnimatedButton";
import "./UpcomingAdventures.css";

const JOURNEYS = [
  {
    id: "ladies-safari",
    image: "/assets/Events/newEvent4.jpeg",
    tagline: "An exclusive safari adventure tailored for women explorers",
    title: "Ladies Safari Game Drive Experience at Akagera",
    description:
      "Celebrate sisterhood while discovering Rwanda's iconic wildlife! This ladies safari package includes permits, guide, round transport, a 4x4 safari car with 7 seats, water, lunch, photographer, and gin or wine.",
    logistics: "Early Morning Departure from Kigali",
    investment: "International: $200 / €180 per person",
  },
  {
    id: "buddies-safari",
    image: "/assets/Events/newEvent5.jpeg",
    tagline: "Adventure with your best friends in the heart of the savannah",
    title: "Buddies Private Safari Game Drive Experience at Akagera",
    description:
      "Bring your squad and create unforgettable memories together! This private safari experience is designed for groups of friends seeking exclusive game drives, professional photography, and premium service. Spot the Big Five while enjoying quality time with your closest companions.",
    logistics: "Flexible Group Departure",
    investment: "International: $200 / €180 per person",
  },
  {
    id: "besties-safari",
    image: "/assets/Events/newEvent6.jpeg",
    tagline: "Your special group's exclusive journey through Rwanda's premier national park",
    title: "Besties Private Safari Game Drive Experience at Akagera",
    description:
      "Experience the ultimate safari with your besties! Enjoy a private 4x4 safari car, professional photography services, gourmet lunch, and premium refreshments. This tailored adventure ensures you and your group experience Akagera's wildlife in comfort and style.",
    logistics: "Flexible Group Departure",
    investment: "Rwandans: 150,000 RWF per person",
  },
  {
    id: "abajama-safari",
    image: "/assets/Events/newEvent7.jpeg",
    tagline: "A premium safari adventure for groups seeking immersive wildlife experiences",
    title: "Abajama Private Safari Game Drive Experience at Akagera",
    description:
      "Discover Rwanda's rich wildlife heritage on this exclusive private safari. The Abajama package offers a fully curated experience with premium 4x4 transportation, expert guides, professional photography, and authentic Rwandan hospitality. Perfect for family groups or close-knit communities.",
    logistics: "Flexible Group Departure",
    investment: "Rwandans: 150,000 RWF per person",
  },
];

export default function UpcomingAdventures() {
  const [active, setActive] = useState(0);
  const [flyer, setFlyer] = useState(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || hovered || focused || flyer) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % JOURNEYS.length);
    }, 8000);

    return () => window.clearInterval(timer);
  }, [focused, flyer, hovered, prefersReducedMotion]);

  return (
    <section
      className="ua"
      aria-labelledby="ua-title"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="ua-head">
        <h2 id="ua-title">Upcoming Journeys</h2>
      </div>

      <div className="ua__stage">
        <div className="ua__slides" aria-live="off">
          {JOURNEYS.map((journey, index) => {
            const isActive = index === active;

            return (
              <article
                key={journey.id}
                id={`ua-slide-${journey.id}`}
                className={`ua__slide${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
                aria-label={`${index + 1} of ${JOURNEYS.length}: ${journey.title}`}
                role="group"
              >
                <div className="ua__details">
                  <p className="ua__tagline">{journey.tagline}</p>
                  <h3 className="ua__title">{journey.title}</h3>
                  <p className="ua__description">{journey.description}</p>

                  <dl className="ua__meta">
                    <div className="ua__meta-item">
                      <dt>Timeline</dt>
                      <dd>Upcoming Dates Available</dd>
                    </div>
                    <div className="ua__meta-item">
                      <dt>Logistics</dt>
                      <dd>{journey.logistics}</dd>
                    </div>
                    <div className="ua__meta-item">
                      <dt>Investment</dt>
                      <dd>{journey.investment}</dd>
                    </div>
                    <div className="ua__meta-item">
                      <dt>Reservations</dt>
                      <dd>
                        <a href="tel:+250783482368">+250 783 482 368</a>
                      </dd>
                    </div>
                  </dl>

                  <AnimatedButton
                    to="/booking"
                    state={{ packageName: journey.title }}
                    className="ua__book gap-2 rounded-xl px-6 py-3 text-[14px] font-bold tracking-wide"
                  >
                    Book Your Spot Now
                  </AnimatedButton>
                </div>

                <button
                  type="button"
                  className="ua__flyer"
                  aria-label={`View flyer full size: ${journey.title}`}
                  onClick={() => setFlyer(journey)}
                >
                  <img
                    src={journey.image}
                    alt={`Flyer: ${journey.title}`}
                    width="1080"
                    height="1350"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                  <span className="ua__flyer-zoom" aria-hidden="true">
                    <Expand size={18} />
                  </span>
                </button>
              </article>
            );
          })}
        </div>

        <div className="ua__dots" role="group" aria-label="Choose an upcoming journey">
          {JOURNEYS.map((journey, index) => (
            <button
              key={journey.id}
              type="button"
              className={`ua__dot${index === active ? " is-active" : ""}`}
              aria-label={`Show ${journey.title}`}
              aria-controls={`ua-slide-${journey.id}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>

      <FlyerViewer trip={flyer} onClose={() => setFlyer(null)} />
    </section>
  );
}

function FlyerViewer({ trip, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (trip && !dialog.open) dialog.showModal();
    if (!trip && dialog.open) dialog.close();
  }, [trip]);

  return (
    <dialog
      ref={ref}
      className="ua-dialog"
      aria-label={trip ? `Flyer: ${trip.title}` : "Flyer"}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {trip ? (
        <div className="ua-dialog__box">
          <img
            className="ua-dialog__img"
            src={trip.image}
            alt={`Flyer: ${trip.title}`}
            width="1080"
            height="1350"
          />
          <button
            type="button"
            className="ua-dialog__close"
            onClick={onClose}
            aria-label="Close flyer"
          >
            <X size={18} />
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
