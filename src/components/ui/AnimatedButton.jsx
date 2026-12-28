import React from "react";
import { Link } from "react-router-dom";
import "./AnimatedButton.css";

/**
 * The site's one button style (the hover from the footer's "Plan Your Journey"):
 *  - a circle of the contrasting colour grows from where the pointer enters and fills the button
 *  - the text colour changes with it, so it stays readable
 *  - the round arrow badge swaps colours; one arrow flies out, a second slides in
 *  - the button leans a few pixels toward the mouse (not on touch screens)
 *  - keyboard focus shows the same effect plus an outline
 *  - with "reduce motion" switched on: a plain colour change only
 *
 * Props:
 *  - to:        internal page (renders a react-router <Link>)
 *  - href:      other address (renders an <a>)
 *  - neither:   renders a <button> (type defaults to "button"; pass type="submit" for forms)
 *  - variant:   "primary" (gold, fills navy) or "outline" (gold border, fills gold)
 *  - showArrow: show the arrow badge (default true); turn off where it doesn't fit
 *  - className: size, spacing and typography of the button (colours come from the variant)
 * Any other props (onClick, disabled, target, aria-*…) are passed on.
 */
export default function AnimatedButton({
  to,
  href,
  type = "button",
  variant = "primary",
  showArrow = true,
  className = "",
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}) {
  const followPointer = (e) => {
    const el = e.currentTarget;
    const box = el.getBoundingClientRect();
    const fx = e.clientX - box.left;
    const fy = e.clientY - box.top;
    // Where the fill circle starts.
    el.style.setProperty("--fx", `${fx}px`);
    el.style.setProperty("--fy", `${fy}px`);
    // Magnetic lean: mouse only, not when disabled or when reduced motion is on.
    const canLean =
      e.pointerType === "mouse" &&
      !el.matches(":disabled, [aria-disabled='true']") &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (canLean) {
      el.style.setProperty("--mx", `${((fx / box.width - 0.5) * 10).toFixed(2)}px`);
      el.style.setProperty("--my", `${((fy / box.height - 0.5) * 8).toFixed(2)}px`);
    }
    onPointerMove?.(e);
  };

  const settle = (e) => {
    e.currentTarget.style.setProperty("--mx", "0px");
    e.currentTarget.style.setProperty("--my", "0px");
    onPointerLeave?.(e);
  };

  const shared = {
    ...props,
    className: `ab-btn ab-btn--${variant} ${className}`.trim(),
    onPointerEnter: followPointer,
    onPointerMove: followPointer,
    onPointerLeave: settle,
  };

  const content = (
    <>
      <span className="ab-label">{children}</span>
      {showArrow ? (
        <span className="ab-arrow" aria-hidden="true">
          <Arrow className="ab-a1" />
          <Arrow className="ab-a2" />
        </span>
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} {...shared}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} {...shared}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} {...shared}>
      {content}
    </button>
  );
}

/** The footer's arrow (12px, diagonal). */
function Arrow({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      width="12"
      height="12"
      aria-hidden="true"
    >
      <path
        d="M4.5 11.5l7-7M5.5 4.5h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
