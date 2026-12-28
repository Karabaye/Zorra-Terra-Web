/**
 * FAQ page content (the website owner's official text). Edit questions and
 * answers here; the FAQ page and its Google structured data (seo/routeMeta.js)
 * both read from this file.
 *
 *  - links: words in the answer that become links. `text` must match the
 *    answer word for word; `href` starting with "/" is a page on this site.
 */
export const FAQ_CATEGORIES = [
  {
    id: "planning",
    title: "Planning Your Trip",
    questions: [
      {
        q: "Do I need a visa to visit Rwanda?",
        a: "Visa requirements depend on your nationality. Rwanda offers visa-on-arrival facilities for many travellers, while some visitors may qualify for visa-free entry. Please check the official Rwanda Directorate General of Immigration and Emigration website for the latest requirements. We are happy to share relevant information when planning your trip.",
        links: [
          {
            text: "official Rwanda Directorate General of Immigration and Emigration website",
            href: "https://www.migration.gov.rw",
          },
        ],
      },
      {
        q: "When is the best time to visit Rwanda?",
        a: "Rwanda can be visited throughout the year. The drier periods, generally June to September and December to February, are often preferred for gorilla trekking, hiking, and wildlife safaris. The greener months offer beautiful scenery and excellent nature experiences.",
      },
      {
        q: "Is Rwanda safe for travellers?",
        a: "Rwanda is a popular destination for international visitors. As with any destination, travellers should follow local guidance, take reasonable precautions, and remain aware of their surroundings. Our team will provide relevant travel information and assistance for your planned experience.",
      },
      {
        q: "Do I need travel insurance?",
        a: "We strongly recommend comprehensive travel insurance covering medical emergencies, evacuation, trip cancellation, interruption, and other unforeseen travel-related expenses. Travellers are responsible for arranging their own insurance before departure.",
      },
    ],
  },
  {
    id: "gorilla-trekking",
    title: "Gorilla Trekking & Permits",
    questions: [
      {
        q: "How physically demanding is gorilla trekking?",
        a: "Gorilla trekking involves hiking through mountainous forest terrain, which can be steep, muddy, and physically demanding. Trek duration and difficulty vary depending on the gorilla family’s location. Porters are available to assist. We recommend preparing with regular walking or hiking before your trek.",
      },
      {
        q: "How do I book a gorilla trekking permit?",
        a: "Zoravia can assist with arranging your gorilla trekking permit through the relevant authorities. Permits are limited and subject to availability. We recommend booking well in advance. Permit prices depend on visitor category and applicable rates.",
      },
      {
        q: "Are park permits included in the tour price?",
        a: "Yes. All applicable park permits and activity fees are included in your tour price. Your personalised quotation will clearly outline what is covered, including park entrance fees, trekking permits and other activity costs, where applicable. We believe in transparent pricing, so you know exactly what you are paying for before confirming your booking.",
      },
    ],
  },
  {
    id: "booking-payments",
    title: "Booking & Payments",
    questions: [
      {
        q: "How do I book and pay for a trip?",
        a: "Choose your preferred experience or contact us with your travel dates and requirements. We will provide a personalised itinerary and quotation. A 60% deposit is required to confirm your booking, with the remaining 40% due 10 days before arrival. Bookings made fewer than 10 days before arrival require full payment upon confirmation.",
        links: [{ text: "contact us", href: "/get-in-touch" }],
      },
      {
        q: "What is your cancellation policy?",
        a: "Cancellation charges depend on how close the cancellation is to your travel date. Gorilla trekking permits and certain third-party services are subject to their own refund conditions. Please review our Cancellation & Refund Policy for complete details.",
        links: [
          {
            text: "Cancellation & Refund Policy",
            href: "/cancellation-policy",
          },
        ],
      },
      {
        q: "Can I book a trip at short notice?",
        a: "Yes, subject to availability. Some experiences, especially gorilla trekking, chimpanzee tracking, Akagera Safari Game Drive and other permit-based activities, require advance reservations. Last-minute bookings are welcomed and also require full payment upon confirmation.",
      },
      {
        q: "What is included in the tour price?",
        a: "Inclusions vary by experience. Your quotation will clearly outline the services included, such as transportation, guiding, permits, accommodation, meals, and activities, as well as any exclusions or additional costs.",
      },
      {
        q: "Do you accept different payment methods?",
        a: "Available payment methods will be confirmed during the booking process. Your quotation and booking confirmation will specify the accepted payment options and any applicable transaction charges.",
      },
    ],
  },
  {
    id: "your-trip",
    title: "Your Trip",
    questions: [
      {
        q: "Are your trips private or shared?",
        a: "We offer private journeys for individuals, couples, families, and groups. Selected group experiences are also available, allowing travellers to join scheduled departures or organise a trip with their own group. Group size and vehicle arrangements depend on the experience.",
      },
      {
        q: "Can solo travellers book with Zoravia?",
        a: "Yes. Solo travellers are welcome to book private experiences or enquire about joining selected group trips. Pricing depends on the solo experience, accommodation, and arrangements.",
      },
      {
        q: "Can I customise my trip?",
        a: "Absolutely. We can tailor your itinerary to your interests, preferred pace, accommodation preferences, budget, and travel dates. Activities requiring permits or advance reservations should be arranged early and remain subject to availability.",
      },
      {
        q: "Can children join your trips?",
        a: "Many of our experiences are suitable for families. However, age restrictions and activity requirements vary, particularly for gorilla trekking, hiking, and certain adventure activities. Please share the ages of your children when requesting a quotation so we can recommend suitable experiences.",
      },
      {
        q: "Are meals and accommodation included?",
        a: "Meals and accommodation depend on the selected package. Your itinerary and quotation will clearly specify the accommodation category, meal plan, and included services. Additional arrangements can be made upon request.",
      },
      {
        q: "What languages do your guides speak?",
        a: "Our professional guides provide experiences in English and French, subject to availability. Please let us know your preferred language when making your booking.",
      },
    ],
  },
  {
    id: "packing-travel-days",
    title: "Packing & Travel Days",
    questions: [
      {
        q: "What should I wear and pack?",
        a: "For safaris and outdoor activities, we recommend comfortable neutral-coloured clothing, sturdy walking shoes, sunscreen, insect repellent, a reusable water bottle, and a rain jacket. For gorilla trekking, waterproof hiking boots, long trousers, gloves, and layered clothing are particularly useful.",
      },
      {
        q: "How much luggage can I bring?",
        a: "Luggage capacity depends on the vehicle and the number of travellers. For safari and multi-day journeys, we recommend soft-sided luggage where possible. Please inform us of your luggage requirements when booking so we can arrange suitable transportation.",
      },
      {
        q: "Can you arrange airport transfers?",
        a: "Yes. Airport transfers between Kigali International Airport, your accommodation, and selected destinations can be arranged.",
      },
      {
        q: "Is tipping expected in Rwanda?",
        a: "Tipping is appreciated but generally discretionary. Travellers may choose to tip guides, drivers, porters, and hospitality staff in recognition of good service. We can provide general guidance during your trip.",
      },
      {
        q: "What happens if my flight is delayed?",
        a: "Please inform us as soon as possible if your flight is delayed or your arrival plans change. We will make reasonable efforts to adjust airport transfers and other arrangements, subject to availability and any applicable additional costs.",
      },
    ],
  },
];

/** Every question with a stable page-order ID and category. */
export const FAQ_ITEMS = FAQ_CATEGORIES.flatMap((category) =>
  category.questions.map((item) => ({ ...item, categoryId: category.id })),
).map((item, index) => ({
  ...item,
  id: `faq-${index + 1}`,
}));
