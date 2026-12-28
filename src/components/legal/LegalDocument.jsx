import React from "react";
import PageHero from "../PageHero";
import "./Legal.css";

/*
  The legal pages (Privacy Policy, Terms & Conditions): the site's page banner, then the text in
  one centred, readable column on a white background, section after section, with no boxes.
*/

export default function LegalDocument({ title, description, image, children }) {
  return (
    <div className="ld-page">
      <PageHero image={image} size="medium" title={title} description={description} plain />
      <div className="ld-content">
        <article className="ld-article">{children}</article>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }) {
  return (
    <section className="ld-section">
      <h2 className="ld-h2">{title}</h2>
      {children}
    </section>
  );
}

/** List items: plain text, or "Label: text". */
export function LegalList({ items }) {
  return (
    <ul className="ld-list">
      {items.map((item) =>
        typeof item === "string" ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.label}>
            <strong>{item.label}:</strong> {item.text}
          </li>
        ),
      )}
    </ul>
  );
}
