import React from "react";
import { motion as Motion } from "framer-motion";
import { Bus, CalendarCheck, Car } from "lucide-react";
import AnimatedButton from "../ui/AnimatedButton";
import { GROUP_STEPS } from "../../utilities/groupTrips";
import "./GroupTrips.css";

/** Small pieces shared by the Group Trips page and the experience pages. */

const FACT_ICONS = { car: Car, bus: Bus, calendar: CalendarCheck };

export function FactIcon({ name, size = 20 }) {
  const Icon = FACT_ICONS[name];
  return Icon ? <Icon size={size} strokeWidth={1.6} aria-hidden="true" /> : null;
}

/** `text` with `strong` highlighted (same words, nothing added). */
export function Highlight({ text, strong }) {
  const i = strong ? text.indexOf(strong) : -1;
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <strong>{strong}</strong>
      {text.slice(i + strong.length)}
    </>
  );
}

/** Ordered booking steps shared by the Group Trips and experience pages. */
export function GroupSteps({ vertical = false, steps = GROUP_STEPS }) {
  return (
    <ol className={`gt-steps${vertical ? " gt-steps--vertical" : ""}`}>
      {steps.map((step, i) => (
        <Motion.li
          key={step.title}
          className="gt-step"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </Motion.li>
      ))}
    </ol>
  );
}
