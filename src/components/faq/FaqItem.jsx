import React from "react";
import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Wraps every search word found in `text` in a gold <mark>. */
function highlight(text, terms) {
  if (!terms.length) return text;
  const pattern = new RegExp(`(${terms.map(escapeRegExp).join("|")})`, "gi");
  // With a capture group, split() puts the matches at the odd positions.
  return text.split(pattern).map((part, i) =>
    i % 2 === 1 ? (
      <mark
        key={i}
        className="rounded-[3px] bg-[#D4A574]/25 px-0.5 text-[#f0d3b0]"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** Splits an answer into plain text and link pieces (see `links` in faqData.js). */
function splitLinks(text, links = []) {
  let pieces = [{ text }];
  for (const link of links) {
    pieces = pieces.flatMap((piece) => {
      const at = piece.href ? -1 : piece.text.indexOf(link.text);
      if (at === -1) return [piece];
      return [
        { text: piece.text.slice(0, at) },
        { text: link.text, href: link.href },
        { text: piece.text.slice(at + link.text.length) },
      ].filter((p) => p.text);
    });
  }
  return pieces;
}

const LINK_CLASS =
  "text-[#D4A574] underline decoration-[#D4A574]/40 underline-offset-[3px] transition-colors hover:text-[#e8c39b] hover:decoration-[#e8c39b] focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none";

function Answer({ item, terms }) {
  return splitLinks(item.a, item.links).map((piece, i) => {
    const content = highlight(piece.text, terms);
    if (!piece.href) return <React.Fragment key={i}>{content}</React.Fragment>;
    if (piece.href.startsWith("/")) {
      return (
        <Link key={i} to={piece.href} className={LINK_CLASS}>
          {content}
        </Link>
      );
    }
    return (
      <a
        key={i}
        href={piece.href}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK_CLASS}
      >
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  });
}

/**
 * One question. The answer opens with a smooth height animation
 * (CSS grid rows), stays in the page for search engines, and is `inert`
 * while closed so its links can't be tabbed to.
 */
export default function FaqItem({ item, isOpen, onToggle, terms, order }) {
  const buttonId = `${item.id}-question`;
  const panelId = `${item.id}-answer`;

  return (
    <Motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(order, 5) * 0.07,
        ease: EASE,
      }}
      className="border-b border-white/10"
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-start gap-4 rounded-md py-6 text-left focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:ring-offset-4 focus-visible:ring-offset-[#021732] focus-visible:outline-none sm:gap-6"
        >
          <span
            className={`zt-desc-title flex-1 transition-colors duration-300 ${
              isOpen ? "text-white" : "text-white/85 group-hover:text-white"
            }`}
          >
            {highlight(item.q, terms)}
          </span>
          <PlusMinus open={isOpen} />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p
            className={`zt-desc max-w-[68ch] pr-2 pb-7 transition-opacity duration-500 motion-reduce:transition-none sm:pr-12 ${
              isOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            <Answer item={item} terms={terms} />
          </p>
        </div>
      </div>
    </Motion.li>
  );
}

/** Gold plus that turns into a minus (and rotates) when the answer is open. */
function PlusMinus({ open }) {
  return (
    <span
      aria-hidden="true"
      className={`relative mt-0.5 h-8 w-8 shrink-0 rounded-full border transition-all duration-500 motion-reduce:transition-none ${
        open
          ? "rotate-180 border-[#D4A574] bg-[#D4A574]/10"
          : "border-white/15 group-hover:border-[#D4A574]/60"
      }`}
    >
      <span className="absolute top-1/2 left-1/2 h-[1.5px] w-3 -translate-x-1/2 -translate-y-1/2 bg-[#D4A574]" />
      <span
        className={`absolute top-1/2 left-1/2 h-3 w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-[#D4A574] transition-transform duration-500 motion-reduce:transition-none ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}
