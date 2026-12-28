import React from "react";
import MeadowRiseFooter from "../components/MeadowRiseFooter";
import { trackEmailClick, trackPhoneClick } from "../utilities/analytics";
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_LINK, SOCIAL_LINKS } from "../utilities/contactInfo";
import "./Footer.css";

const SOCIALS = [
  { icon: "instagram", href: SOCIAL_LINKS.instagram, label: "Zoravia Terra Journeys on Instagram (@zoraviajourneys.rw)" },
  { icon: "tiktok", href: SOCIAL_LINKS.tiktok, label: "Zoravia Terra Journeys on TikTok (@zoravia_journeysrw)" },
  { icon: "facebook", href: SOCIAL_LINKS.facebook, label: "Zoravia Terra Journeys on Facebook" },
  { icon: "linkedin", href: SOCIAL_LINKS.linkedin, label: "Zoravia Terra Journeys on LinkedIn" },
];

const COLUMNS = [
  {
    title: "Explore",
    splitLinks: 3,
    links: [
      { label: "Home", href: "/" },
      { label: "Tours", href: "/tours" },
      { label: "Honeymoon & Family", href: "/honeymoon-family" },
      { label: "Group Trips", href: "/group-trips" },
      { label: "About Us", href: "/about" },
      { label: "Get in Touch", href: "/get-in-touch" },
    ],
    belowLinks: [
      // Owner's request: this footer link opens the About Us page.
      { label: "Cancellation Policy", href: "/about" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: EMAIL, href: `mailto:${EMAIL}`, onClick: trackEmailClick, ariaLabel: `Email us at ${EMAIL}` },
      {
        label: `${PHONE_DISPLAY} (phone and WhatsApp)`,
        href: PHONE_LINK,
        onClick: trackPhoneClick,
        ariaLabel: `Call us on ${PHONE_DISPLAY} (phone and WhatsApp)`,
      },
      { label: ADDRESS },
    ],
  },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

/**
 * The template's dark "moonlit" scene (night sky with stars and a moon, dark
 * green hills, near-black green ground) with the brand's gold accents.
 */
const PALETTE = {
  // Scene: the template's moonlit colours
  sky: ["#121a26", "#27324a"],
  haze: "#2a3549",
  glow: "#c9d8ff",
  hills: [
    ["#3b4859", "#2e3a4a"],
    ["#33443f", "#253432"],
    ["#2d3f33", "#1f2d25"],
    ["#26382b", "#19281e"],
    ["#1e2e22", "#132017"],
    ["#162319", "#0c150f"],
  ],
  ground: "#0d1510",
  ink: "#eef0e8", // headline
  sub: "#b4bdb0",
  night: true, // stars and a moon
  // Brand accents
  pill: "#D4A574", // gold button, like "Book Now"
  pillInk: "#021732", // navy label
  text: "#D4A574", // gold: column headings, link hover, brand name
  muted: "#dcdfd6", // off-white links and small text
  line: "rgba(231, 235, 225, 0.13)",
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <MeadowRiseFooter
      className="ztj-footer"
      name="Zoravia Terra Journeys"
      brandHref="/"
      fontFamily="var(--body-font)"
      serifFamily="var(--body-font)"
      headingFamily="var(--body-font)"
      logo={
        <img
          src="/assets/images/zoravia-logo.png"
          alt="Zoravia Terra Journeys logo"
          width="70"
          height="44"
          loading="lazy"
          decoding="async"
          className="ztj-footer-logo"
        />
      }
      heading={"Your gateway to the\n*Thousand Hills*"}
      subheading="Tailor-made safaris, gorilla treks and journeys across Rwanda, planned by people who call it home."
      cta={{ label: "Plan Your Journey", href: "/booking" }}
      tagline="Every journey tells a story"
      newsletter={false}
      columns={COLUMNS}
      socialTitle="Follow Us"
      socials={SOCIALS}
      copyright={`© ${year} Zoravia Terra Journeys Ltd.`}
      credit={{ prefix: "Designed & developed by", label: "INGABE TECH", href: "https://ingabetech.org/" }}
      legal={LEGAL}
      // The template's scene and effects, in Rwanda's colours.
      preset="moonlit"
      palette={PALETTE}
      seed={3}
      // Let the footer size itself to its content (the template forces 1040px).
      height="0px"
    />
  );
};

export default Footer;
