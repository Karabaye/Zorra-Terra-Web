import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import { Expand, X } from "lucide-react";
import AnimatedButton from "../ui/AnimatedButton";
import { eventsData } from "../../utilities/eventsData";
import "./UpcomingAdventures.css";

/**
 * "Upcoming Group Adventures" on /group-trips: the owner's original flyers (utilities/eventsData.js)
 * in a row of panels. The chosen flyer opens to its full size (hover, tap or keyboard focus);
 * clicking an open flyer shows it large. Below the row: "Request a Quote" and "View flyer".
 * On phones the panels stack. Trips with a date that has passed are left out automatically.
 */

function upcoming() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return eventsData.filter((e) => {
    const d = new Date(e.date);
    return Number.isNaN(d.getTime()) || d >= today;
  });
}

export default function UpcomingAdventures() {
  const trips = useMemo(() => upcoming(), []);
  const [active, setActive] = useState(0);
  const [flyer, setFlyer] = useState(null);
  // Whether the panel was already open when the pointer went down: a first tap opens it, the next shows it large.
  const openOnDown = useRef(false);

  if (!trips.length) return null;
  const trip = trips[active] ?? trips[0];

  return (
    <section className="ua" aria-labelledby="ua-title">
      <div className="ua-head">
        <h2 id="ua-title">Upcoming Group Adventures</h2>
      </div>

      <ul className="ua-strip" aria-label="Upcoming group trips">
        {trips.map((t, i) => {
          const isOpen = i === active;
          return (
            <Motion.li
              key={t.id}
              className={`ua-panel${isOpen ? " is-open" : ""}`}
              onMouseEnter={() => setActive(i)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                className="ua-panel__img"
                src={t.image}
                alt={`Flyer: ${t.title}`}
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <button
                type="button"
                className="ua-panel__toggle"
                aria-label={
                  isOpen
                    ? `View flyer full size: ${t.title}`
                    : `Show flyer: ${t.title}`
                }
                aria-current={isOpen ? "true" : undefined}
                onPointerDown={() => {
                  openOnDown.current = isOpen;
                }}
                onClick={(e) => {
                  const wasOpen = e.detail === 0 ? isOpen : openOnDown.current;
                  if (wasOpen) setFlyer(t);
                  else setActive(i);
                }}
                onFocus={() => setActive(i)}
              >
                <span className="ua-panel__tag" aria-hidden="true">
                  {t.title.split(" ")[0]}
                </span>
                <span className="ua-panel__zoom" aria-hidden="true">
                  <Expand size={16} />
                </span>
              </button>
            </Motion.li>
          );
        })}
      </ul>

      <div className="ua-info__actions">
        <AnimatedButton
          to="/booking"
          state={{ packageName: trip.title }}
          className="gap-2 rounded-xl px-6 py-3 text-[14px] font-bold tracking-wide"
        >
          Request a Quote
        </AnimatedButton>
        <button
          type="button"
          className="ua-info__flyer"
          onClick={() => setFlyer(trip)}
        >
          <Expand size={14} aria-hidden="true" />
          View flyer
        </button>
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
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
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
      ) : null}
    </dialog>
  );
}
