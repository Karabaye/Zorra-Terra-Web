import React from "react";

/*
  ExperienceIcons – the six "Choose your Rwanda experience" glyphs.

  One family, drawn by hand so each one says what the experience is:
  a 64 × 64 canvas, no fills (except the owner's filled gorilla), currentColor (the section’s gold), 1.7 stroke
  with round caps and joins, and the same optical weight and ~48px subject
  area in every glyph. Being SVG line art they stay sharp at any size, and
  because they carry no colours of their own the section’s navy-and-gold
  palette and hover effects keep working untouched.
*/

/** Shared canvas: every glyph inherits the same stroke, weight and caps. */
function Glyph({ children }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/**
 * Gorillas & Primates – the owner's gorilla face (filled). Its dark greys become the section's gold,
 * the face and inner ears the section's navy, and the brow a softer gold, so the face shows on navy.
 */
function GorillaIcon() {
  const dark = { fill: "currentColor" };
  const mid = { style: { fill: "var(--midnight-blue, #021732)" } };
  const light = { fill: "currentColor", fillOpacity: 0.6 };
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false">
      <path {...dark} d="M5 16c0-4-5-3-4 1s3 5 3 5zm26 0c0-4 5-3 4 1s-3 5-3 5z" />
      <path {...dark} d="M32.65 21.736c0 10.892-4.691 14.087-14.65 14.087S3.349 32.628 3.349 21.736S8.042.323 18 .323s14.65 10.521 14.65 21.413" />
      <path {...mid} d="M27.567 23c1.49-4.458 2.088-7.312-.443-7.312H8.876c-2.532 0-1.933 2.854-.444 7.312C3.504 34.201 17.166 34.823 18 34.823S32.303 33.764 27.567 23" />
      <path {...dark} d="M15 18.003a2 2 0 0 1-4 0c0-1.104.896-1 2-1s2-.105 2 1m10 0a2 2 0 0 1-4 0c0-1.104.896-1 2-1s2-.105 2 1" />
      <ellipse {...dark} cx="15.572" cy="23.655" rx="1.428" ry="1" />
      <path {...dark} d="M21.856 23.655c0 .553-.639 1-1.428 1c-.79 0-1.429-.447-1.429-1s.639-1 1.429-1s1.428.448 1.428 1" />
      <path {...light} d="M21.02 21.04c-1.965-.26-3.02.834-3.02.834s-1.055-1.094-3.021-.834c-3.156.417-3.285 3.287-1.939 3.105c.766-.104.135-.938 1.713-1.556c1.579-.616 3.247.66 3.247.66s1.667-1.276 3.246-.659s.947 1.452 1.714 1.556c1.346.181 1.218-2.689-1.94-3.106" />
      <path {...dark} d="M24.835 30.021c-1.209.323-3.204.596-6.835.596s-5.625-.272-6.835-.596c-3.205-.854-1.923-1.735 0-1.477c1.923.259 3.631.415 6.835.415s4.914-.156 6.835-.415c1.923-.258 3.204.623 0 1.477" />
      <path {...mid} d="M4.253 16.625c1.403-1.225-1.078-3.766-2.196-2.544c-.341.373.921-.188 1.336 1.086c.308.942.001 2.208.86 1.458m27.493 0c-1.402-1.225 1.078-3.766 2.196-2.544c.341.373-.921-.188-1.337 1.086c-.306.942 0 2.208-.859 1.458" />
    </svg>
  );
}

/** Safari – an open-sided 4x4 game-drive vehicle: canopy roof on posts, open sides with seats, spare wheel and bull bar. */
function SafariVehicleIcon() {
  return (
    <Glyph>
      {/* canopy roof */}
      <path d="M9 15.5h40.5a1.5 1.5 0 0 1 1.5 1.5v1.5H7.5V17a1.5 1.5 0 0 1 1.5-1.5Z" />
      {/* roof posts – the sides stay open */}
      <path d="M11 18.5v13M28 18.5v13" />
      {/* windscreen frame */}
      <path d="M47.5 18.5l2.5 13" />
      {/* seat backs seen through the open sides */}
      <path d="M15 24.5v7h6M31 24.5v7h6" />
      {/* body and bonnet */}
      <path d="M7.5 41.5V31.5H50l6.5 2.5v7.5" />
      {/* sills, broken for the wheels */}
      <path d="M7.5 41.5h3.5M25 41.5h14M53 41.5h3.5" />
      {/* bull bar */}
      <path d="M56.5 35h2.5v7" />
      {/* spare wheel on the back */}
      <path d="M7.5 33.5a3.5 3.5 0 0 0 0 7" />
      {/* wheels */}
      <circle cx="18" cy="43.5" r="6.2" />
      <circle cx="46" cy="43.5" r="6.2" />
      <circle cx="18" cy="43.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="46" cy="43.5" r="1.4" fill="currentColor" stroke="none" />
    </Glyph>
  );
}

/** Hiking & Outdoors – a volcanic ridge with a snow cap, a summit marker and a high sun. */
function MountainTrailIcon() {
  return (
    <Glyph>
      {/* sun */}
      <circle cx="47.5" cy="17.5" r="5" />
      {/* ridge line */}
      <path d="M5.6 50.4 24 23.4l9.4 13.8 5-6 19 19.2Z" />
      {/* snow cap */}
      <path d="M18 32.6c2.1 1.7 4.1 2.5 6 2.5s3.9-.8 6-2.5" />
      {/* summit marker */}
      <path d="M24 23.4v-9.2" />
      <path d="M24 14.6l6.8 2.3-6.8 2.3" />
      {/* trail up the lower slope */}
      <path d="M13.8 50.4c4.4-1.6 5.6-4.4 3.6-8.4" />
    </Glyph>
  );
}

/** Culture & City – a traditional Rwandan royal dwelling: woven dome, ribs and arched doorway. */
function HeritageIcon() {
  return (
    <Glyph>
      {/* finial */}
      <path d="M32 23.6v-5.2" />
      {/* thatched dome */}
      <path d="M10 48.4c0-13.2 9.8-24 22-24s22 10.8 22 24" />
      {/* ground */}
      <path d="M6 48.4h52" />
      {/* radial ribs */}
      <path d="M21.4 48.4c0-8.6 3.2-15.8 10.6-20.4" />
      <path d="M42.6 48.4c0-8.6-3.2-15.8-10.6-20.4" />
      {/* woven bands */}
      <path d="M13.8 40.2h12.4M37.8 40.2h12.4" />
      {/* arched doorway */}
      <path d="M26.6 48.4v-7.2a5.4 5.4 0 0 1 10.8 0v7.2" />
    </Glyph>
  );
}

/** Honeymoon & Family – two hearts, a larger and a smaller, for couples and families. */
function HoneymoonIcon() {
  return (
    <Glyph>
      {/* smaller heart */}
      <path d="M47.6 26.6c-4.6-3.2-7.4-5.9-7.4-9.1a4.2 4.2 0 0 1 7.4-2.5 4.2 4.2 0 0 1 7.4 2.5c0 3.2-2.8 5.9-7.4 9.1Z" />
      {/* larger heart */}
      <path d="M27 51.4c-10.2-7.1-16.4-13.1-16.4-20.2a9.2 9.2 0 0 1 16.4-5.6 9.2 9.2 0 0 1 16.4 5.6c0 7.1-6.2 13.1-16.4 20.2Z" />
    </Glyph>
  );
}

/** Group Trips – three travellers side by side, one carrying a daypack. */
function TravellersIcon() {
  return (
    <Glyph>
      {/* ground */}
      <path d="M6 53.6h52" />
      {/* traveller, left, with a daypack */}
      <circle cx="16" cy="26.4" r="4.9" />
      <path d="M10 53.6V40a6 6 0 0 1 12 0v13.6" />
      <path d="M16 46.6v7" />
      <path d="M10 44c-2.6 1-3.9 3.1-3.9 6.2v3.4" />
      {/* traveller, centre, taller, in a sun hat */}
      <path d="M26.4 16.4h12.4" />
      <path d="M29.4 16.4a3.3 3.3 0 0 1 6.4 0" />
      <circle cx="32.6" cy="22.6" r="5.2" />
      <path d="M25.6 53.6V37a7 7 0 0 1 14 0v16.6" />
      <path d="M32.6 44.2v9.4" />
      {/* traveller, right, smaller */}
      <circle cx="50" cy="31" r="4.3" />
      <path d="M44.8 53.6V43.4a5.2 5.2 0 0 1 10.4 0v10.2" />
      <path d="M50 48v5.6" />
    </Glyph>
  );
}

/** icon key in homeContent.js → glyph */
export const EXPERIENCE_ICONS = {
  primates: GorillaIcon,
  safari: SafariVehicleIcon,
  outdoors: MountainTrailIcon,
  culture: HeritageIcon,
  family: HoneymoonIcon,
  groups: TravellersIcon,
};

export default EXPERIENCE_ICONS;
