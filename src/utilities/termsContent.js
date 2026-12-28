/*
  The Terms & Conditions wording, in one place.
  Used by the Terms & Conditions page (/terms-and-conditions) and by the Terms popup
  (components/TermsModal.jsx), so both always show the same text. Edit the wording here.

  Each section has a title and either:
   - items: a list of { label, text } points, or
   - text:  one paragraph.
*/

export const TERMS_OVERVIEW = {
  title: "Website & Service Overview",
  text:
    "Welcome to Zoravia Terra Journeys Ltd. By browsing our website, requesting customised tour proposals, " +
    "or engaging our team for private travel planning in Rwanda, you agree to comply with the general terms and " +
    "practices outlined on this page.",
};

export const TERMS_SECTIONS = [
  {
    id: "inquiries",
    title: "1. Inquiries, Quotes & Itinerary Proposals",
    items: [
      {
        label: "Informational Proposals",
        text: "Tour descriptions, durations, and sample itineraries published on our website or shared via email are illustrative frameworks designed to guide travel planning.",
      },
      {
        label: "Price Quotes",
        text: "All official quotations are provided individually based on travel dates, group size, vehicle specifications, accommodation category, and official park activity permit availability.",
      },
      {
        label: "Permit Availability",
        text: "Regulated park activities (including Volcanoes National Park gorilla permits, golden monkey permits, and Nyungwe chimpanzee permits) are issued by relevant wildlife authorities and are subject to real-time availability upon booking confirmation.",
      },
    ],
  },
  {
    id: "responsibilities",
    title: "2. Traveller Responsibilities",
    items: [
      {
        label: "Passports & Visas",
        text: "Travellers are responsible for ensuring their passports have at least six months’ validity from the entry date and for obtaining necessary entry visas for Rwanda.",
      },
      {
        label: "Health & Fitness",
        text: "Certain excursions (e.g. rainforest hikes, gorilla trekking) require moderate physical exertion. Travellers should ensure adequate personal fitness and declare any health conditions or dietary requirements prior to travel.",
      },
      {
        label: "Travel Insurance",
        text: "We strongly advise all guests to secure comprehensive international travel, medical, and evacuation insurance prior to departure.",
      },
      {
        label: "Park Regulations",
        text: "Travellers agree to adhere strictly to all official national park guidelines, wildlife ranger instructions, and environmental conservation rules while in protected reserves.",
      },
    ],
  },
  {
    id: "content",
    title: "3. Website Content & Intellectual Property",
    text:
      "All text, branding, photography, graphics, videos, and custom itinerary descriptions published on this website " +
      "are the property of Zoravia Terra Journeys Ltd or licensed for our use. Content may not be copied, reproduced, " +
      "or distributed for commercial purposes without prior written authorisation.",
  },
  {
    id: "adjustments",
    title: "4. Service Adjustments & Force Majeure",
    text:
      "While Zoravia Terra Journeys exercises meticulous care in coordinating transportation, professional driver-guides, " +
      "and park activities, we cannot be held liable for unforeseen delays or itinerary adjustments caused by adverse " +
      "weather, park authority route closures, international flight schedule changes, or events beyond reasonable operational control. " +
      "In such instances, our team will make all reasonable efforts to adapt schedules in the best interest of guest safety and comfort.",
  },
  {
    id: "contact",
    title: "5. Inquiries & Official Communication",
    text:
      "Specific contractual terms regarding confirmed private bookings, payment schedules, and tailored services " +
      "are provided directly in official itinerary proposals. For questions regarding these general terms, contact:",
  },
];

export const TERMS_CONTACT = {
  email: "zoraviaterrajourneys@gmail.com",
  phone: "+250 783 482 368",
};
