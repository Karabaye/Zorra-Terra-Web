import React from "react";
import LegalDocument, { LegalList, LegalSection } from "../components/legal/LegalDocument";

export default function PrivacyPolicy() {
  return (
    <LegalDocument
      title="Privacy Policy"
      image="privacy-policy"
    >
      <LegalSection title="Our Commitment to Your Privacy">
        <p>
          At Zoravia Terra Journeys Ltd, we value your trust and are dedicated to safeguarding your
          personal privacy. This policy outlines our practices regarding the collection, storage, and
          handling of information gathered through our website, booking inquiry forms, email
          correspondence, and direct messaging channels.
        </p>
      </LegalSection>

      <LegalSection title="1. Information We Collect">
        <p>
          We only collect personal information that you voluntarily provide to us when inquiring about
          or arranging a journey:
        </p>
        <LegalList
          items={[
            {
              label: "Contact Details",
              text: "Your full name, email address, phone or WhatsApp number, and country of residence.",
            },
            {
              label: "Travel Preferences",
              text: "Anticipated travel dates, group size, preferred destinations (e.g. Akagera, Volcanoes, Nyungwe), accommodation preferences, and special interests.",
            },
            {
              label: "Direct Inquiries",
              text: "Any questions, travel notes, or itinerary requests submitted through our contact and booking forms or sent via direct email.",
            },
          ]}
        />
      </LegalSection>

      <LegalSection title="2. How We Use Your Information">
        <p>
          Your information is used exclusively to facilitate your travel inquiries and provide
          high-touch service:
        </p>
        <LegalList
          items={[
            "Designing, quoting, and tailoring custom travel itineraries and short escape safaris across Rwanda.",
            "Responding directly to questions regarding national park activities, permits, transport, and logistics.",
            "Communicating logistical updates or confirmations regarding your confirmed travel arrangements.",
            "We do not sell, rent, or trade your personal contact details to third-party marketing companies.",
          ]}
        />
      </LegalSection>

      <LegalSection title="3. Third-Party Service Providers">
        <p>
          Our online contact and booking inquiry forms utilize secure third-party form processing (such
          as Formspree) to transmit your inquiries directly to our administrative team in Kigali. When
          you click to contact us via WhatsApp, you will be redirected to the WhatsApp platform, subject
          to WhatsApp’s own privacy policy and terms.
        </p>
      </LegalSection>

      <LegalSection title="4. Data Security & Retention">
        <p>
          We employ industry-standard technical measures, including SSL encryption (HTTPS) across our
          website, to protect information in transit. We retain enquiry correspondence only for as long
          as necessary to fulfil your travel requests or comply with local legal and accounting
          requirements in Rwanda.
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
