import { TOURS } from "../utilities/tours.js";
import { ALL_GROUP_EXPERIENCES } from "../utilities/groupTrips.js";
import { TOUR_PRICES } from "../utilities/tourPrices.js";
import { FAQ_ITEMS } from "../utilities/faqData.js";

const SITE_URL = "https://www.zoraviaterrajourneys.com";
const DEFAULT_IMAGE = `${SITE_URL}/assets/images/zoravia-logo.png`;

export const staticRoutesMeta = {
  "/": {
    path: "/",
    title: "Rwanda Tours & Safaris - Zoravia Terra Journeys",
    description: "Private and group tours in Rwanda: gorilla trekking, Akagera safari, Nyungwe and Kigali. Local team, clear prices.",
    canonical: `${SITE_URL}/`,
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: "Zoravia Terra Journeys Ltd",
      url: SITE_URL,
      logo: `${SITE_URL}/assets/images/zoravia-logo.png`,
      description:
        "Bespoke luxury tour operator offering private Rwanda safaris, gorilla trekking, chimpanzee tracking, and tailored adventures.",
      telephone: "+250783482368",
      email: "zoraviaterrajourneys@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Remera, KG 17 Ave",
        addressLocality: "Kigali",
        addressCountry: "RW",
      },
      sameAs: [
        "https://www.instagram.com/zoraviajourneys.rw/",
        "https://www.tiktok.com/@zoravia_journeysrw",
        "https://facebook.com/zoraviaterrajourneys",
        "https://linkedin.com/company/zoraviaterrajourneys",
      ],
    },
  },
  "/about": {
    path: "/about",
    title: "About Zoravia Terra Journeys - Kigali Tour Company",
    description: "Meet the local team planning personal trips across Rwanda.",
    canonical: `${SITE_URL}/about`,
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/group-trips": {
    path: "/group-trips",
    title: "Group Trips in Rwanda - Zoravia",
    description: "Safari and hiking trips for friends. Pick your date.",
    canonical: `${SITE_URL}/group-trips`,
    ogImage: `${SITE_URL}/assets/gallery/13.jpg`,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/gallery": {
    path: "/gallery",
    title: "Rwanda Safari & Gorilla Photo Gallery | Zoravia Terra Journeys",
    description:
      "A visual journey through Rwanda captured on Zoravia Terra Journeys trips: Akagera wildlife safaris, mountain gorillas in the Virungas and the Nyungwe rainforest.",
    canonical: `${SITE_URL}/gallery`,
    ogTitle: "Rwanda Safari Photo Gallery | Zoravia Terra Journeys",
    ogDescription:
      "Explore high-resolution photography from Akagera National Park and scenic Rwanda travel experiences.",
    ogImage: `${SITE_URL}/assets/gallery/1.jpg`,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/tours": {
    path: "/tours",
    title: "Rwanda Tours & Safari Packages",
    description: "1, 2 and 3-day Rwanda trips with prices. Gorillas, chimpanzees, Big Five safari.",
    canonical: `${SITE_URL}/tours`,
    ogImage: `${SITE_URL}/assets/images/The Heart of Rwanda.png`,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/booking": {
    path: "/booking",
    title: "Book Your Journey | Zoravia Terra Journeys Rwanda",
    description:
      "Start planning your Rwandan adventure. Share your travel preferences, dates, and group size to receive a personalised safari and tour proposal.",
    canonical: `${SITE_URL}/booking`,
    ogTitle: "Plan & Book Your Custom Rwanda Journey",
    ogDescription:
      "Tailor-made Rwanda itineraries: safaris, gorilla permits, accommodation, and private guided transport.",
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/get-in-touch": {
    path: "/get-in-touch",
    title: "Contact Zoravia Terra Journeys - Kigali",
    description: "Phone, email and contact form for your Rwanda trip.",
    canonical: `${SITE_URL}/get-in-touch`,
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/faq": {
    path: "/faq",
    title: "Rwanda Travel FAQ - Zoravia",
    description: "Visas, permits, best time, safety, payments and cancellations.",
    canonical: `${SITE_URL}/faq`,
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    // Lets Google show the questions and answers in search results.
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  },
  // Placeholder pages: content is coming. Remove `robots` from each one when its
  // real content is added (and add it to public/sitemap.xml), so Google can list it.
  "/honeymoon-family": {
    path: "/honeymoon-family",
    title: "Rwanda Honeymoon & Family Holidays – Zoravia",
    description: "Private, slow-paced honeymoon and family trips in Rwanda.",
    canonical: `${SITE_URL}/honeymoon-family`,
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    robots: "noindex, follow",
  },
  "/reviews": {
    path: "/reviews",
    title: "Reviews - Zoravia Terra Journeys",
    description: "Traveller reviews for Zoravia Terra Journeys, a tour company in Kigali, Rwanda.",
    canonical: `${SITE_URL}/reviews`,
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
    robots: "noindex, follow",
  },
  "/privacy-policy": {
    path: "/privacy-policy",
    title: "Privacy Policy | Zoravia Terra Journeys Rwanda",
    description:
      "Learn how Zoravia Terra Journeys collects, uses, and protects personal information when inquiring about bespoke safaris and travel experiences in Rwanda.",
    canonical: `${SITE_URL}/privacy-policy`,
    ogTitle: "Privacy Policy | Zoravia Terra Journeys",
    ogDescription:
      "Our commitment to privacy, data protection, and transparency for travellers inquiring about Rwanda journeys.",
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/terms-and-conditions": {
    path: "/terms-and-conditions",
    title: "Terms & Conditions | Zoravia Terra Journeys Rwanda",
    description:
      "Read the terms and conditions governing website use, safari inquiries, custom itinerary proposals, and travel services with Zoravia Terra Journeys.",
    canonical: `${SITE_URL}/terms-and-conditions`,
    ogTitle: "Terms & Conditions | Zoravia Terra Journeys",
    ogDescription:
      "Guidelines and terms governing travel planning, safari inquiries, and website use with Zoravia Terra Journeys.",
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
  "/cancellation-policy": {
    path: "/cancellation-policy",
    title: "Cancellation & Refund Policy | Zoravia Terra Journeys Rwanda",
    description:
      "Understand our cancellation, rescheduling, and refund framework for bespoke safaris, short escapes, and national park permits across Rwanda.",
    canonical: `${SITE_URL}/cancellation-policy`,
    ogTitle: "Cancellation & Refund Policy | Zoravia Terra Journeys",
    ogDescription:
      "Clear guidance on travel modifications, cancellation requests, and national park permit policies in Rwanda.",
    ogImage: DEFAULT_IMAGE,
    ogType: "website",
    twitterCard: "summary_large_image",
  },
};

// SEO metadata for every tour page (/tours/<slug>), built from utilities/tours.js
export function getTourRoutesMeta() {
  const tourMeta = {};
  for (const tour of TOURS) {
    const path = `/tours/${tour.slug}`;
    const url = `${SITE_URL}${path}`;
    const price = TOUR_PRICES[tour.slug];
    const trip = {
      "@type": "TouristTrip",
      name: tour.title,
      description: tour.summary,
      url,
      provider: {
        "@type": "TravelAgency",
        name: "Zoravia Terra Journeys Ltd",
        url: SITE_URL,
      },
    };
    // Only confirmed prices go into Google's data; indicative prices stay on the page.
    if (price && !price.isPlaceholder) {
      trip.offers = {
        "@type": "Offer",
        price: price.from,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url,
      };
    }

    tourMeta[path] = {
      path,
      title: `${tour.title} | Zoravia Terra Journeys`,
      description: tour.summary,
      canonical: url,
      ogImage: `${SITE_URL}${encodeURI(tour.image)}`,
      ogType: "article",
      twitterCard: "summary_large_image",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          trip,
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Tours", item: `${SITE_URL}/tours` },
              { "@type": "ListItem", position: 3, name: tour.title, item: url },
            ],
          },
        ],
      },
    };
  }
  return tourMeta;
}

// SEO metadata for every group experience page (/group-trips/<slug>), from utilities/groupTrips.js
export function getGroupRoutesMeta() {
  const meta = {};
  for (const e of ALL_GROUP_EXPERIENCES) {
    const path = `/group-trips/${e.slug}`;
    const url = `${SITE_URL}${path}`;
    const image = e.photo.file
      ? `/assets/group/${e.photo.file}-${(e.photo.widths ?? [1200]).at(-1)}.webp`
      : "/assets/images/group-trips-hero.jpg";
    meta[path] = {
      path,
      title: `${e.title} | Zoravia Terra Journeys`,
      description: e.description,
      canonical: url,
      ogImage: `${SITE_URL}${image}`,
      ogType: "article",
      twitterCard: "summary_large_image",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "TouristTrip",
            name: e.title,
            description: e.description,
            url,
            provider: { "@type": "TravelAgency", name: "Zoravia Terra Journeys Ltd", url: SITE_URL },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Group Trips", item: `${SITE_URL}/group-trips` },
              { "@type": "ListItem", position: 3, name: e.title, item: url },
            ],
          },
        ],
      },
    };
  }
  return meta;
}

export function getAllRoutesMeta() {
  return {
    ...staticRoutesMeta,
    ...getTourRoutesMeta(),
    ...getGroupRoutesMeta(),
  };
}
