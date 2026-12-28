import React from "react";
import LegalDocument, { LegalList, LegalSection } from "../components/legal/LegalDocument";
import { galleryHeroImage } from "../components/gallery/galleryImageSources";
import { TERMS_OVERVIEW, TERMS_SECTIONS } from "../utilities/termsContent";

// The wording lives in utilities/termsContent.js (shared with the Terms popup).
// The page leaves out the closing "Inquiries & Official Communication" section (owner's request).
const PAGE_SECTIONS = TERMS_SECTIONS.filter((section) => section.id !== "contact");

export default function TermsConditions() {
  return (
    <LegalDocument
      title="Terms & Conditions"
      image={galleryHeroImage("akagera-zebras-grazing-pair", { position: "50% 45%", overlay: 0.44 })}
    >
      <LegalSection title={TERMS_OVERVIEW.title}>
        <p>{TERMS_OVERVIEW.text}</p>
      </LegalSection>

      {PAGE_SECTIONS.map((section) => (
        <LegalSection key={section.id} title={section.title}>
          {section.items ? <LegalList items={section.items} /> : <p>{section.text}</p>}
        </LegalSection>
      ))}
    </LegalDocument>
  );
}
