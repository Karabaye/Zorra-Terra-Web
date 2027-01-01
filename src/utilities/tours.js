/**
 * Every tour on the site (Tours page, Signature Journeys, tour detail pages,
 * SEO). Prices live in tourPrices.js.
 *
 * Each tour:
 *  - slug:          its address, /tours/<slug>
 *  - title, tagline (optional), location
 *  - days:          number of days (used by the 1 Day / 2 Days / 3+ Days filters)
 *  - durationLabel: shown on cards and badges
 *  - filters:       any of "gorillas", "safari", "hiking", "culture"
 *  - durationConfirmed: false = approximate; the duration label is hidden until confirmed
 *  - image:         original photo in /public (WebP sizes are made by `npm run tour:images`)
 *  - heroPhoto:     gallery photo id for the tour page hero (sharper than small tour photos);
 *                   null = use `image`. heroPosition = which part to keep.
 *  - photos:        3–4 gallery photo ids for the photo strip (opens in the lightbox)
 *  - imageAlt, imagePosition (which part of the photo to keep when cropped)
 *  - cardSummary:   one line for the tour card
 *  - summary:       one or two sentences at the top of the detail page
 *  - keyFacts:      { icon, label, value }; icon is one of
 *                   pickup, group, activity, booking, duration, hotel, route, ideal, pace, age, transport, calendar
 *  - itinerary:     { when, text } or { when, points: [...] }
 *  - included, notIncluded, goodToKnow: short points
 *  - category, idealFor, priceNote: the owner's card details (Home "Popular trips"); a tour
 *                   with `brief: true` has only these plus its summary so far, and its page
 *                   hides the sections it doesn't have yet (itinerary, inclusions, hotels)
 *
 * The four original journeys keep their own structure instead (copied word for word
 * from the old Tours page): tagline, summary (their description), tags and
 * sections: { label, text?, note?, list?, items?: [{ title, desc }],
 * groups?: [{ title, subtitle, items, footer }], routes?: [{ route, time }], footnote? }.
 */

// Shared text for the longer journeys, whose full list of services is set in each quote.
// Backed by the FAQ: "All applicable park permits and activity fees are included in your tour price."
const QUOTE_INCLUDED = [
  "All park permits and activity fees",
  "Every included service is listed in your personal quote",
];
const QUOTE_NOT_INCLUDED = ["Travel insurance", "Tips and personal expenses"];
const GORILLA_AGE = "Gorilla trekking minimum age is 15 (RDB regulations).";

// Merge "How This Journey Feels", "Travel Mood", and any existing "How This Journey Makes You Feel"
// into ONE section titled "How This Journey Makes You Feel".
// Order of combined text: "How This Journey Feels" first (if any), then existing "How This Journey Makes You Feel", then "Travel Mood".
// Place the merged section where "How This Journey Feels" is now; if none, place it right after "Who This Journey Is For".
function mergeJourneyFeelings(sections) {
  if (!Array.isArray(sections)) return sections;
  const feelingIdx = sections.findIndex((s) => s.label === "How This Journey Feels");
  const moodIdx = sections.findIndex((s) => s.label === "Travel Mood");
  const existingIdx = sections.findIndex((s) => s.label === "How This Journey Makes You Feel");
  const whoIdx = sections.findIndex((s) => s.label === "Who This Journey Is For" || s.label === "Who This Journey Is Built For");

  // Collect in order: "How This Journey Feels" first, then existing "How This Journey Makes You Feel", then "Travel Mood"
  const parts = [];
  if (feelingIdx !== -1 && sections[feelingIdx].text) parts.push(sections[feelingIdx].text);
  if (existingIdx !== -1 && sections[existingIdx].text) parts.push(sections[existingIdx].text);
  if (moodIdx !== -1 && sections[moodIdx].text) parts.push(sections[moodIdx].text);

  // If none of these sections exist, return as-is
  if (feelingIdx === -1 && moodIdx === -1 && existingIdx === -1) return sections;

  // Determine insertion position: where "How This Journey Feels" was, else after "Who This Journey Is For/Built For", else where existing was
  let insertAt = feelingIdx !== -1 ? feelingIdx : (whoIdx !== -1 ? whoIdx + 1 : (existingIdx !== -1 ? existingIdx : 0));

  // Build new sections without the three source sections
  const out = sections.filter((_, i) => i !== feelingIdx && i !== moodIdx && i !== existingIdx);

  // Adjust insertAt for removed items before it
  const removedBefore = [feelingIdx, moodIdx, existingIdx].filter((i) => i !== -1 && i < insertAt).length;
  insertAt = Math.max(0, insertAt - removedBefore);

  // Keep every word verbatim; collapse whitespace and add a full stop between sentences
  // where a source fragment didn't end with punctuation so texts don't run together.
  const cleaned = parts.map((p) => String(p).replace(/\s+/g, " ").trim()).filter(Boolean);
  const mergedText = cleaned
    .map((p, i) => (i < cleaned.length - 1 && !/[.!?]$/.test(p) ? `${p}.` : p))
    .join(" ");
  if (!mergedText) return out;

  out.splice(insertAt, 0, { label: "How This Journey Makes You Feel", text: mergedText });
  return out;
}

export const TOURS = [
  // ───────────── 1 day ─────────────
  {
    slug: "akagera-1day-bigfive-safari",
    title: "1-Day Akagera Big Five Safari",
    location: "Akagera National Park",
    days: 1,
    durationLabel: "1 Day",
    filters: ["safari"],
    image: "/assets/gallery/sizes/akagera-lion-walking-1600.webp",
    imageAlt: "A male lion walking left in yellow grass, with dark bushes behind",
    imagePosition: "50% 50%",
    heroPhoto: "akagera-lion-walking",
    heroPosition: "50% 50%",
    photos: ["akagera-elephant-bush", "akagera-giraffe-clearing", "akagera-rhinos-waterhole", "akagera-zebra-pair"],
    cardSummary: "Big Five game drive in Akagera with a private guide and pickup from Kigali.",
    // Owner's text (exact)
    summary:
      "See elephants, giraffes, buffalo, rhinos and lions in one day, with a private guide and pickup from Kigali.",
    keyFacts: [
      { icon: "pickup", label: "Pickup", value: "Your hotel or home in Kigali" },
      { icon: "group", label: "Group", value: "Private or group, 1 to 7 people in one 4x4" },
      { icon: "activity", label: "Activity level", value: "Easy to moderate" },
      { icon: "booking", label: "Booking", value: "Book at least 2 days before travel" },
    ],
    itinerary: [
      { when: "05:30", text: "Pickup in Kigali" },
      { when: "07:00", text: "Coffee and restroom stop" },
      { when: "08:30", text: "Enter Akagera, short briefing, start game drive" },
      { when: "Morning", text: "Game drive for Big Five, giraffes, zebras and more" },
      { when: "12:30", text: "Lunch at the Mihindi picnic area" },
      { when: "Afternoon", text: "Northern part of the park, best for Big Five sightings" },
      { when: "Evening", text: "Return to Kigali (exact time depends on wildlife)" },
    ],
    included: [
      "Private 4x4 safari vehicle",
      "Professional guide",
      "Park entry permits",
      "Drinking water",
      "Lunch & soft drinks",
    ],
    notIncluded: ["Tips and personal expenses", "Optional or additional activities"],
    goodToKnow: [
      "Park payments are cashless.",
      "Wear neutral colors (beige, green, brown). Avoid red, blue and bright colors.",
      "Bring sunscreen, insect repellent, and a light jacket for cold mornings.",
      "Bring a reusable bottle. The park discourages plastic.",
    ],
  },
  {
    slug: "nyungwe-gisakura-1day",
    title: "1-Day Nyungwe National Park Tour – Gisakura Experience",
    location: "Nyungwe National Park",
    days: 1,
    durationLabel: "1 Day",
    filters: ["hiking"],
    image: "/assets/tours/nyungwe-gisakura-waterfall-810.webp",
    imageAlt: "A waterfall in the Nyungwe rainforest",
    imagePosition: "50% 50%",
    heroPhoto: "nyungwe-waterfall",
    heroPosition: "50% 40%",
    photos: ["nyungwe-canopy-bridge", "nyungwe-canopy-walk"],
    cardSummary: "Rope course and waterfall hike in Nyungwe’s rainforest, from Kigali.",
    summary:
      "A gentle introduction to one of Africa’s oldest rainforests: a guided rope course and a waterfall hike in the Gisakura area.",
    keyFacts: [
      { icon: "transport", label: "Transport", value: "Private transfer from Kigali" },
      { icon: "group", label: "Group", value: "Small to medium groups, larger on request" },
      { icon: "activity", label: "Activity level", value: "Moderate, forest trails and uneven ground" },
      { icon: "calendar", label: "Availability", value: "Daily, subject to park permits" },
    ],
    itinerary: [
      { when: "Early morning", text: "Departure from Kigali" },
      { when: "Mid-morning", text: "Arrival at Nyungwe National Park (Gisakura area)" },
      { when: "Morning", text: "Rope course: light adventure" },
      { when: "Noon", text: "Waterfall hike through the forest" },
      { when: "Lunch", text: "Highland lunch at Nyungwe Nziza Eco Lodge" },
      { when: "Evening", text: "Return to Kigali" },
    ],
    included: [
      "Nyungwe National Park entry permit",
      "Guided rope course",
      "Waterfall hike",
      "Professional local guide",
      "Bottled drinking water",
    ],
    notIncluded: ["Personal expenses", "Tips", "Activities not listed"],
    goodToKnow: [
      "Expect rich birdlife and a relaxed pace.",
      "Ideal for nature lovers, soft-adventure seekers and families.",
    ],
  },
  {
    slug: "nyungwe-uwinka-1day",
    title: "1-Day Nyungwe National Park Tour – Uwinka Experience",
    location: "Nyungwe National Park",
    days: 1,
    durationLabel: "1 Day",
    filters: ["hiking"],
    image: "/assets/tours/nyungwe-zipline-1080.webp",
    imageAlt: "A traveller on the zipline above the Nyungwe rainforest",
    imagePosition: "50% 50%",
    heroPhoto: "nyungwe-canopy-walk",
    heroPosition: "50% 45%",
    photos: ["nyungwe-canopy-bridge", "nyungwe-waterfall"],
    cardSummary: "Canopy walkway and zipline above Nyungwe’s rainforest, from Kigali.",
    summary:
      "Walk the famous canopy walkway high above the forest, then zipline between forest sections in the Uwinka sector.",
    keyFacts: [
      { icon: "transport", label: "Transport", value: "Private transfer from Kigali" },
      { icon: "group", label: "Group", value: "Small to medium groups, larger on request" },
      { icon: "activity", label: "Activity level", value: "Moderate, walking and heights" },
      { icon: "calendar", label: "Availability", value: "Daily, subject to park permits" },
    ],
    itinerary: [
      { when: "Early morning", text: "Departure from Kigali" },
      { when: "Mid-morning", text: "Arrival at Nyungwe National Park (Uwinka sector)" },
      { when: "Morning", text: "Canopy walk above the treetops" },
      { when: "Midday", text: "Zipline between forest sections" },
      { when: "Lunch", text: "Lunch at Nyungwe Nziza Eco Lodge" },
      { when: "Evening", text: "Return to Kigali" },
    ],
    included: [
      "Nyungwe National Park entry permit",
      "Uwinka canopy walk",
      "Zipline",
      "Professional local guide",
      "Bottled drinking water",
    ],
    notIncluded: ["Personal expenses", "Tips", "Activities not listed"],
    goodToKnow: [
      "Views over mist-covered valleys and dense rainforest.",
      "Ideal for adventure seekers, nature lovers and couples.",
    ],
  },
  // Original journey from the old Tours page. Text below is the original, word for word.
  {
    slug: "kigali-unfiltered",
    title: "Kigali, Unfiltered",
    tagline: "City life, local culture, creativity and stories in Kigali",
    days: 1,
    durationLabel: "Half-day, full-day or flexible multi-day",
    filters: [
      "culture"
    ],
    // Photo: "Kigali, the cleanest city in Africa" by Umutaramyi, Wikimedia Commons, CC0 (public domain,
    // no credit needed): https://commons.wikimedia.org/wiki/File:Kigali,_the_cleanest_city_in_Africa.jpg
    image: "/assets/tours/kigali-unfiltered-724.webp",
    imageAlt: "Four Kigali views joined in one picture: a green cycling lane, a park with blue sky, a city view and palm trees",
    imagePosition: "50% 50%",
    heroPhoto: null,
    heroPosition: "50% 55%",
    photos: [],
    summary: "Explore the city through the eyes of locals, uncover hidden stories, and experience moments that stay with you.",
    tags: [
      "Kigali City",
      "Local Life",
      "Culture & Creativity",
      "Stories"
    ],
    sections: [
      {
        label: "Who This Journey Is Built For",
        list: [
          "International travellers with limited time in Kigali",
          "Conference and summit attendees on short stays",
          "Content creators, YouTubers, and storytellers",
          "Curious travellers"
        ]
      },
      {
        label: "How This Journey Feels",
        text: "Relaxation evening, journey adapts to your interests, energy, and purpose"
      },
      {
        label: "What You Experience",
        items: [
          {
            title: "Life in Kigali (Ground-Level Access)",
            desc: "Guided walks through local markets and neighborhoods. Visits to community hubs and youth-led initiatives. Real stories."
          },
          {
            title: "Culture You Participate In",
            desc: "Hands-on traditional cooking sessions. Traditional dance troupes."
          },
          {
            title: "Memory & Modern Rwanda",
            desc: "Guided reflective visit to the Kigali Genocide Memorial. Visits to modern museums and creative spaces shaping today’s Rwanda."
          },
          {
            title: "Outdoor & Adventures",
            desc: "City parks and eco-parks visit. Cycling routes through safe, scenic neighbourhoods. Light hiking and viewpoint walks. Optional golf sessions. Curated food and drink recommendations, from local favourites to refined spots."
          }
        ]
      },
      {
        label: "How This Journey Makes You Feel",
        text: "Safe, Relaxed, Connected, Engaged, Impactful, and Inspired."
      },
      {
        label: "Journey Rhythm",
        text: "Half-day, full-day or flexible multi-day city immersion: private, small-group or creator-focused."
      }
    ]
  },

  // ───────────── 2 days ─────────────
  {
    slug: "akagera-2day-safari",
    title: "2-Day Akagera National Park Safari",
    location: "Akagera National Park",
    days: 2,
    durationLabel: "2 Days / 1 Night",
    filters: ["safari"],
    image: "/assets/short/2_days_akagera.png",
    imageAlt: "A lioness resting in a tree in Akagera National Park",
    imagePosition: "50% 45%",
    heroPhoto: "akagera-rhinos-waterhole",
    heroPosition: "50% 55%",
    photos: ["akagera-tree-climbing-lioness", "akagera-buffalo-herd", "akagera-four-giraffes", "akagera-hills-plains"],
    cardSummary: "Game drives, a Lake Ihema boat safari and a night in the park.",
    summary:
      "Private game drives, a boat safari on Lake Ihema and a sunset drive, with a night at a safari lodge in Rwanda’s only savannah park.",
    keyFacts: [
      { icon: "transport", label: "Vehicle", value: "Private safari vehicle with guide" },
      { icon: "group", label: "Group", value: "Private: couples, families, small groups" },
      { icon: "activity", label: "Activity level", value: "Easy to moderate, mostly game drives" },
      { icon: "calendar", label: "Availability", value: "Daily, subject to permits and lodges" },
    ],
    itinerary: [
      {
        when: "Day 1",
        points: [
          "Morning departure from Kigali",
          "Full-day game drive",
          "Lake Ihema boat safari",
          "Sunset safari drive",
          "Night at a safari lodge",
        ],
      },
      {
        when: "Day 2",
        points: [
          "Optional sunrise hot air balloon",
          "Early morning game drive",
          "Return to Kigali",
        ],
      },
    ],
    included: [
      "Akagera National Park entry fees",
      "4x4 safari vehicle",
      "Lake Ihema boat safari",
      "Professional safari guide",
      "Drinking water",
    ],
    notIncluded: [
      "Accommodation (quoted separately)",
      "Meals unless specified",
      "Personal expenses & tips",
    ],
    goodToKnow: [
      "Great for first-time safari travellers and photographers.",
      "The hot air balloon is optional and booked on request.",
    ],
  },
  {
    slug: "nyungwe-2day-chimpanzee",
    title: "2-Day Nyungwe National Park Experience",
    location: "Nyungwe National Park",
    days: 2,
    durationLabel: "2 Days / 1 Night",
    filters: ["hiking"],
    image: "/assets/tours/nyungwe-chimpanzee-720.webp",
    imageAlt: "Chimpanzees in the forest",
    imagePosition: "50% 40%",
    heroPhoto: "nyungwe-canopy-walk",
    heroPosition: "50% 45%",
    photos: ["nyungwe-waterfall", "nyungwe-canopy-bridge"],
    cardSummary: "Canopy walk, waterfall hike and chimpanzee tracking in Nyungwe.",
    summary:
      "The canopy walk and a waterfall hike on day one, then chimpanzee tracking early on day two.",
    keyFacts: [
      { icon: "transport", label: "Transport", value: "Private transfer + guided activities" },
      { icon: "group", label: "Group", value: "Private travellers, couples, families, friends" },
      { icon: "activity", label: "Activity level", value: "Moderate to active, early start on day 2" },
      { icon: "calendar", label: "Availability", value: "Daily, subject to chimpanzee permits" },
    ],
    itinerary: [
      {
        when: "Day 1",
        points: [
          "Departure from Kigali",
          "Canopy walk at Uwinka",
          "Waterfall hike at Gisakura",
          "Optional zipline and rope course",
          "Night near the park",
        ],
      },
      { when: "Day 2", points: ["Early morning chimpanzee tracking", "Return to Kigali"] },
    ],
    included: [
      "Nyungwe National Park entry permits",
      "Uwinka canopy walk",
      "Gisakura waterfall hike",
      "Chimpanzee tracking permit",
      "Professional local guide",
      "Drinking water",
    ],
    notIncluded: [
      "Accommodation (quoted to your preference)",
      "Meals unless specified",
      "Personal expenses & tips",
    ],
    goodToKnow: [
      "Chimpanzee tracking starts early, when conditions are best.",
      "Expect forest terrain: some walking on uneven ground.",
    ],
  },
  {
    slug: "volcanoes-2day-gorilla",
    title: "2-Day Volcanoes National Park Gorilla Experience – Musanze",
    location: "Volcanoes National Park, Musanze",
    days: 2,
    durationLabel: "2 Days / 1 Night",
    filters: ["gorillas", "hiking"],
    image: "/assets/short/2-day gorilla.jpeg",
    imageAlt: "A mountain gorilla in the forest below the Virunga volcanoes",
    imagePosition: "50% 50%",
    heroPhoto: "volcanoes-silverback-forest",
    heroPosition: "50% 55%",
    photos: ["volcanoes-gorilla-portrait", "volcanoes-gorilla-family", "musanze-volcano-view"],
    cardSummary: "Mountain gorilla trek on day one, lighter options and rest on day two.",
    summary:
      "Gorilla trekking on day one, then rest. Day two brings lighter options like golden monkeys or the Musanze caves.",
    keyFacts: [
      { icon: "transport", label: "Transport", value: "Private transfer + guided activities" },
      { icon: "group", label: "Group", value: "Private: solo, couples, families, small groups" },
      { icon: "activity", label: "Activity level", value: "Moderate to active on day 1, lighter on day 2" },
      { icon: "calendar", label: "Availability", value: "Daily, subject to gorilla permits" },
    ],
    itinerary: [
      {
        when: "Day 1",
        points: [
          "Morning drive from Kigali to Musanze",
          "Mountain gorilla trekking (2 to 6 hours)",
          "Afternoon rest",
          "Night in Musanze",
        ],
      },
      {
        when: "Day 2",
        points: [
          "Optional golden monkey tracking or Musanze caves",
          "Optional cultural village visit",
          "Return to Kigali",
        ],
      },
    ],
    included: [
      "Volcanoes National Park entry",
      "Gorilla trekking permit",
      "Professional local guide",
      "Private transport",
      "Drinking water",
    ],
    notIncluded: [
      "Accommodation (quoted separately)",
      "Meals unless specified",
      "Optional activities (golden monkeys)",
      "Personal expenses & tips",
    ],
    goodToKnow: [GORILLA_AGE, "Gorilla permits are limited: book well in advance."],
  },
  {
    slug: "lake-kivu-2day-escape",
    title: "2-Day Lake Kivu Escape",
    location: "Kibuye (Karongi), Rwanda",
    days: 2,
    durationLabel: "2 Days / 1 Night",
    filters: [],
    image: "/assets/group/lake-kivu-karongi-1200.webp",
    imageAlt: "Lake Kivu at Karongi, Rwanda",
    imagePosition: "50% 50%",
    heroPhoto: null,
    heroPosition: "50% 50%",
    photos: [],
    cardSummary: "Slow Down. Breathe. Reconnect.",
    summary: "Slow Down. Breathe. Reconnect.",
    sections: [
      {
        label: "Who This Journey Is For",
        text: "Designed for Kigali residents seeking a weekend getaway, couples looking for a romantic escape, friends and family wanting quality time together, and travellers seeking peace, quiet and reconnection. It is also a lovely way to celebrate birthdays, anniversaries and other special moments."
      },
      {
        label: "How This Journey Makes You Feel",
        text: "Relaxed, refreshed and reconnected. Enjoy peaceful mornings, beautiful lakeside surroundings and the freedom to slow down, disconnect from everyday routines and appreciate meaningful moments with yourself or loved ones."
      },
      {
        label: "What You Can Experience",
        items: [
          {
            title: "Boat Cruises & Island Discovery",
            desc: "Explore different islands on Lake Kivu and enjoy the beauty of the lake."
          },
          {
            title: "Lakeside Staycation",
            desc: "Enjoy a relaxing stay surrounded by beautiful lake views."
          },
          {
            title: "Optional Local Fishing Experience",
            desc: "Discover the traditional fishing culture and local life around Lake Kivu."
          },
          {
            title: "Optional Coffee Experience",
            desc: "Learn about local coffee production, from the bean to the cup, and discover the stories behind Rwanda's coffee culture."
          },
          {
            title: "Slow Moments",
            desc: "Make room for relaxation, reflection, conversations and quality time."
          }
        ]
      },
      {
        label: "Journey Rhythm",
        list: [
          "Saturday Morning – The Drive: Leave Kigali and enjoy the beautiful countryside along the way to Kibuye.",
          "Saturday Afternoon – Discover: Check in, enjoy lunch and head out for your Lake Kivu boat excursion.",
          "Saturday Evening – Unwind: Enjoy the sunset, dinner, music if available and quality time together.",
          "Sunday Morning – No Rush: Enjoy breakfast, lakeside relaxation, swimming where available, reading or simply appreciating the surroundings.",
          "Sunday Midday – Optional Discovery: Choose an optional experience, such as a fishing encounter or coffee visit, for those who wish to explore more.",
          "Sunday Afternoon – Return: Enjoy lunch and prepare for your comfortable journey back to Kigali."
        ]
      },
      {
        label: "Your Getaway, Your Way",
        text: "Whether you prefer a peaceful retreat, a romantic escape or a fun weekend with friends, this journey allows you to enjoy Lake Kivu at your own pace. Let Zoravia take care of the journey while you enjoy the moments.",
        list: [
          "The Essential Escape (for couples or friends): Comfortable accommodation, return transport, breakfast and a guided boat excursion.",
          "The Signature Escape (for a premium experience): Premium accommodation, private transport, boat excursion and thoughtful personalised touches.",
          "The Celebration Escape (for special occasions): A personalised getaway with optional birthday surprises, romantic room arrangements, special dinners or anniversary touches."
        ]
      }
    ]
  },

  // ───────────── 3+ days ─────────────
  {
    slug: "3-day-gorilla-trekking",
    title: "3-Day Gorilla Trekking",
    // Owner's text (exact)
    tagline: "Discover the gorillas. Understand their world. Meet them in the wild.",
    location: "Kigali, Musanze and Volcanoes National Park",
    days: 3,
    durationLabel: "3 Days",
    filters: ["gorillas", "hiking", "culture"],
    image: "/assets/short/2-day_volcanoes.jpeg",
    imageAlt: "Close-up of a mountain gorilla in Volcanoes National Park",
    imagePosition: "45% 40%",
    heroPhoto: "volcanoes-silverback-forest",
    heroPosition: "50% 55%",
    photos: ["volcanoes-gorilla-portrait", "volcanoes-gorilla-family", "musanze-volcano-view"],
    cardSummary: "Kigali, Musanze and a gorilla trek in Volcanoes National Park.",
    summary:
      "Kigali’s memorials on day one, the Dian Fossey Gorilla Fund in Musanze on day two, and a gorilla trek on day three.",
    keyFacts: [
      { icon: "duration", label: "Duration", value: "3 days" },
      { icon: "pickup", label: "Pickup", value: "Kigali airport" },
      { icon: "hotel", label: "Hotels", value: "Hotel details on request (Kigali and Musanze)" },
      { icon: "age", label: "Minimum age", value: "15 for gorilla trekking" },
    ],
    itinerary: [
      {
        when: "Day 1 · Kigali",
        points: [
          "Airport pickup and transfer to your hotel.",
          "Visit the Genocide Memorial and the Belgian Peacekeepers Memorial.",
          "Welcome dinner with your Zoravia host.",
          "Rest.",
        ],
      },
      {
        when: "Day 2 · To Musanze",
        points: [
          "Drive to Musanze (about 3 hours).",
          "Lunch with a view of the Twin Lakes.",
          "Visit the Dian Fossey Gorilla Fund center to learn about gorillas before you meet them.",
          "Optional village or culture visit.",
          "Quiet evening.",
        ],
      },
      {
        when: "Day 3 · Gorilla Trekking",
        points: [
          "Pickup at 07:00 for the RDB meeting point.",
          "You are assigned a gorilla family.",
          "Trek 4 to 6 hours, with one hour with the gorillas.",
          "Lunch, then return to Kigali.",
        ],
      },
    ],
    included: [
      "Gorilla permit",
      "Hotel and meals",
      "Professional guide",
      "4x4 safari vehicle",
      "Refreshments (coffee, snacks, water)",
    ],
    notIncluded: [
      "Visa",
      "Flights",
      "Personal expenses",
      "Tips",
      "Extra activities or changes cost extra",
    ],
    goodToKnow: [GORILLA_AGE],
  },
  // ───────────── Owner's new trips (Oct 2026 document) ─────────────
  // Only the owner's text so far: card line, longer description, "Ideal for" and price line.
  // No day-by-day plan, inclusions or hotels yet, so their pages leave those sections out.
  {
    slug: "kigali-akagera-safari-escape",
    title: "Kigali & Akagera Safari Escape",
    location: "Kigali and Akagera National Park",
    days: 5,
    durationLabel: "5 Days",
    category: "City & Safari",
    filters: ["safari", "culture"],
    brief: true,
    image: "/assets/images/boss.jpeg",
    imageAlt: "A safari vehicle on the open plains of Akagera National Park",
    imagePosition: "50% 58%",
    heroPhoto: "akagera-mixed-herd",
    heroPosition: "50% 55%",
    photos: ["akagera-giraffe-walking", "akagera-game-drive-vehicle"],
    cardSummary:
      "Combine Kigali’s history, culture, food and shopping with exciting game drives in Akagera. Enjoy a night in the wilderness and discover Rwanda’s contrasting urban and natural landscapes.",
    summary:
      "Discover Rwanda through a refined blend of cultural discovery and exceptional wildlife encounters. From Kigali’s vibrant city life to the untamed beauty of Akagera National Park, enjoy immersive game drives, unforgettable encounters with wildlife and an overnight stay surrounded by the African wilderness.",
    idealFor: "Ideal for first-time visitors, families, couples and photographers.",
  },
  {
    slug: "kigali-volcanoes-gorilla-experience",
    title: "Kigali & Volcanoes Gorilla Experience",
    location: "Kigali, Musanze and Volcanoes National Park",
    days: 4,
    durationLabel: "4–5 Days",
    category: "Gorilla Trekking",
    filters: ["gorillas", "hiking", "culture"],
    brief: true,
    image: "/assets/short/2-day gorilla.jpeg",
    imageAlt: "A mountain gorilla in the forest below the Virunga volcanoes",
    imagePosition: "50% 50%",
    heroPhoto: "volcanoes-silverback-forest",
    heroPosition: "50% 55%",
    photos: ["musanze-volcano-view", "volcanoes-gorilla-portrait"],
    cardSummary:
      "Discover Kigali’s history, art and culture before heading to Musanze for a remarkable encounter with mountain gorillas amid Rwanda’s volcanic landscapes. Golden monkey trekking and the Ellen DeGeneres Campus are optional additions.",
    summary:
      "Discover the beauty of Kinigi, Musanze, where lush green hills and stunning volcanic mountains set the stage for an unforgettable gorilla trekking experience. Venture into Volcanoes National Park for a once-in-a-lifetime experience of encountering mountain gorillas in their natural habitat. Complement your adventure with a Kigali city tour, scenic countryside views and local cultural experiences. For an even richer journey, add golden monkey trekking or a visit to the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund.",
    idealFor:
      "Ideal for first-time visitors, couples, photographers and travellers seeking a memorable wildlife experience.",
    priceNote: "Subject to gorilla permit availability and selected accommodation.",
  },
  {
    slug: "volcanoes-lake-kivu-retreat",
    title: "Volcanoes & Lake Kivu Retreat",
    location: "Volcanoes National Park and Lake Kivu, Rubavu",
    days: 4,
    durationLabel: "4 Days",
    category: "Adventure & Relaxation",
    filters: ["gorillas", "hiking"],
    brief: true,
    image: "/assets/images/honeymoon-family-hero.jpg",
    imageAlt: "Green volcanic mountains above the plains of Kinigi, Musanze",
    imagePosition: "50% 45%",
    heroPhoto: null,
    heroPosition: "50% 45%",
    photos: ["volcanoes-gorilla-portrait", "musanze-volcano-view"],
    cardSummary:
      "Pair the thrill of mountain gorilla trekking in Volcanoes National Park with the peaceful shores of Lake Kivu in Rubavu (Gisenyi). Enjoy lakeside relaxation, optional boat excursions and beautiful sunset views.",
    summary:
      "Combine the extraordinary experience of mountain gorilla trekking in Volcanoes National Park with the scenic beauty of Lake Kivu in Rubavu (Gisenyi). Venture into the misty volcanic forests of Musanze for a once-in-a-lifetime encounter with mountain gorillas in their natural habitat, then retreat to the lake for a refreshing change of scenery. Enjoy a private boat excursion, spectacular views and an elegant lakeside stay. This exceptional journey brings together a once-in-a-lifetime wildlife encounter, adventure and lakeside luxury.",
    idealFor:
      "Ideal for honeymooners, couples, luxury travellers and anyone seeking adventure with time to unwind.",
    priceNote: "Subject to gorilla permit availability and selected accommodation.",
  },
  {
    slug: "nyungwe-forest-lake-kivu-escape",
    title: "Nyungwe Forest & Lake Kivu Escape",
    location: "Nyungwe National Park and Lake Kivu, Karongi",
    days: 5,
    durationLabel: "5 Days",
    category: "Nature & Soft Adventure",
    filters: ["hiking"],
    brief: true,
    image: "/assets/tours/nyungwe-forest-lake-kivu-escape-722.webp",
    imageAlt: "Blue Lake Kivu above dense forest in Nyungwe, joined in one picture",
    imagePosition: "50% 40%",
    heroPhoto: "nyungwe-canopy-walk",
    heroPosition: "50% 40%",
    photos: ["nyungwe-waterfall", "nyungwe-canopy-bridge"],
    cardSummary:
      "Explore Nyungwe’s ancient rainforest through chimpanzee tracking, the famous canopy walkway and forest trails, then unwind beside Lake Kivu in Karongi (Kibuye) with scenic boat rides and peaceful lakeside moments.",
    summary:
      "Discover the extraordinary beauty of Nyungwe, one of Africa’s oldest rainforests, where mist-covered mountains, lush vegetation and remarkable wildlife create an unforgettable nature escape. Walk above the forest canopy on the famous Canopy Walkway, explore scenic forest trails and embark on an exciting chimpanzee-tracking experience to observe these fascinating primates in their natural habitat. Continue to Lake Kivu in Karongi (Kibuye), where breathtaking scenery, private boat excursions and an elegant lakeside retreat invite you to relax and take in Rwanda’s natural beauty.",
    idealFor: "Ideal for nature lovers, hikers, birdwatchers, photographers and returning visitors.",
  },
  // Original journey from the old Tours page (live site). Text below is the original, word for word.
  {
    slug: "rwanda-signature-gorilla-big-five-safari",
    // Renamed by the owner (was "Into The Mist")
    title: "Rwanda’s Signature Gorilla & Big Five Safari",
    tagline: "Gorilla trekking, a Big Five safari and nature",
    days: 5,
    durationLabel: "5–7 Days",
    filters: [
      "gorillas",
      "safari",
      "hiking",
      "culture"
    ],
    image: "/assets/images/Into The Mist.png",
    imageAlt: "Mountain gorillas in the misty forest of Volcanoes National Park",
    imagePosition: "50% 50%",
    heroPhoto: null,
    heroPosition: "50% 50%",
    photos: [
      "volcanoes-silverback-forest",
      "akagera-two-lions",
      "volcanoes-gorilla-portrait",
      "akagera-giraffe-browsing"
    ],
    summary: "A choice led experiences combining gorilla trekking in Volcanoes National Park and Rwanda iconic experiences.",
    tags: [
      "Gorilla trek",
      "Big Five Africa Safari",
      "Nature"
    ],
    sections: [
      {
        label: "Who This Journey Is For",
        text: "Ideal for travellers who want to experience Gorilla Trekking and pair it with one or two additional landscapes, without rushing or overpacking the trip. Perfect for first-time visitors, couples, family, small groups, and travellers seeking comfort with authenticity."
      },
      {
        label: "How This Journey Feels",
        text: "Wild, grounding, and balanced. Early mornings in nature, calm evenings."
      },
      {
        label: "What You Can Experience",
        note: "You choose what to include, and the journey is shaped around your priorities.",
        groups: [
          {
            title: "Gorilla Trek + Big Five Safari",
            subtitle: "Volcanoes National Park + Akagera National Park",
            items: [
              "Gorilla trekking in misty rainforest",
              "Classic African safari: lions, elephants, rhinos, buffalo, giraffes",
              "Game drives and Lake Ihema boat safari"
            ],
            footer: "Best for: Travellers who want jungle and savannah in one trip."
          },
          {
            title: "Gorilla Trek + Chimpanzee Forests",
            subtitle: "Volcanoes National Park + Nyungwe National Park",
            items: [
              "Gorilla trekking in Volcanoes",
              "Chimpanzee trekking in ancient rainforest",
              "Canopy walk, forest trails, tea landscapes"
            ],
            footer: "Best for: Nature lovers and eco-focused travellers."
          },
          {
            title: "Gorilla Trek + Lake Kivu Relaxation",
            subtitle: "Volcanoes National Park + Lake Kivu",
            items: [
              "Gorilla trekking followed by lakeside slow living",
              "Boat rides, islands, kayaking, sunsets"
            ],
            footer: "Best for: Honeymooners, families, and travellers who value rest."
          },
          {
            title: "High Recommend: Culture, Memory & Living History",
            subtitle: "Kigali, the Genocide Memorial and Nyanza",
            items: [
              "Kigali through local eyes: modern life, arts, cafés",
              "Genocide memorial visit of your choice (guided or self-paced)",
              "Royal history and cultural heritage experiences in Nyanza"
            ],
            footer: "Purpose: Context, reflection, and understanding Rwanda beyond landscapes."
          }
        ]
      },
      {
        label: "Journey Rhythm",
        list: [
          "Active mornings, slow afternoons",
          "Travel days spaced for comfort",
          "Short drive times due to Rwanda’s compact size",
          "5–7 days, depending on your chosen pairing and pace."
        ]
      },
      {
        label: "Luxury Add-Ons Available",
        list: [
          "Exclusive lodges and boutique hotels",
          "Private expert guides",
          "Helicopter transfers between key destinations",
          "Curated dining and exclusive experiences only"
        ]
      },
      {
        label: "Travel Mood",
        text: "Once-in-a-lifetime and deeply emotional, Connection, Peace, Respect, and Excitement."
      }
    ]
  },
  // Original journey from the old Tours page (live site). Text below is the original, word for word.
  {
    slug: "rwanda-wild-and-wonderful",
    // Renamed by the owner (was "Best of Rwanda Safari & Primate Experience")
    title: "Rwanda: Wild & Wonderful",
    tagline: "Safari, primates, culture and heritage, Lake Kivu and local life",
    days: 7,
    durationLabel: "7–9 Days",
    filters: [
      "safari",
      "hiking",
      "culture"
    ],
    image: "/assets/images/safari buf.jpg",
    imageAlt: "A buffalo on a bush track in Akagera National Park",
    imagePosition: "50% 62%",
    heroPhoto: null,
    heroPosition: "50% 62%",
    photos: [
      "akagera-zebra-pair",
      "musanze-volcano-view",
      "nyungwe-canopy-walk",
      "akagera-rhinos-grazing"
    ],
    summary: "Experience Rwanda like never before moving through savannahs, volcanoes, rainforests, lakeshores, and local towns while leaving space for authentic moments, local stories, and meaningful contrasts. Embark on a Rwanda safari that combines primate trekking, cultural heritage experiences, and lakeside relaxation at Lake Kivu.",
    tags: [
      "Rwanda Safari",
      "Primates",
      "Culture & Heritage",
      "Lake Kivu"
    ],
    sections: [
      {
        label: "Who This Journey Is For",
        text: "Ideal for travellers who want a full Rwanda experience without feeling rushed. Perfect for:",
        list: [
          "First-time visitors",
          "Couples or small groups",
          "Families seeking adventure and culture",
          "Content creators or photographers",
          "Travellers looking for nature, wildlife, and authentic local life"
        ]
      },
      {
        label: "How This Journey Feels",
        text: "Wild mornings, calm afternoons, relaxed evenings. Each region adds contrast without overwhelming the journey."
      },
      {
        label: "What You Can Choose to Experience",
        note: "Flexible and personalised: nothing is fixed.",
        items: [
          {
            title: "Kigali: Day & Night",
            desc: "Explore Kigali, community, cafés, and modern rhythms. Optional night experiences. Thoughtful visit to the Gisozi Genocide Memorial."
          },
          {
            title: "Big 5 Safari & Conservation",
            desc: "Game drives in Akagera National Park (day or night options). Boat safari on Lake Ihema. Community experiences showing how conservation and local life connect."
          },
          {
            title: "Primates & Volcanic Landscapes",
            desc: "Golden Monkey Trekking in Volcanoes National Park is an easier alternative to gorilla trekking offering rare photo opportunities of these colorful primates. The trek is easy one because it is less physically demanding. Musanze Volcanic Landscape: guided visits to sites such as the Dian Fossey Gorilla Fund campus, twin lakes, caves, and eco-parks."
          },
          {
            title: "Lakeside Pause",
            desc: "Gisenyi & Lake Kivu experiences. Lakeside walks, boat cruises, and relaxing evenings."
          },
          {
            title: "Royal Heritage & Cultural Memory",
            desc: "Cultural experiences at the Nyanza King’s Palace and Huye Museum. Visits highlighting Rwanda’s history, identity, and continuity rather than staged performances."
          },
          {
            title: "Rainforest & Biodiversity- Nyungwe National Park experiences",
            desc: "Canopy walk, Chimpanzee trekking, Waterfalls and forest trails."
          }
        ]
      },
      {
        label: "Journey Rhythm",
        list: [
          "Active mornings: adventure and exploration when energy is high",
          "Slower afternoons & evenings: reflection, rest, or meaningful interactions",
          "Typically 7–9 days, adjusted based on:",
          "Your pace",
          "Depth of primate and forest experiences",
          "Time desired by the lake or in Kigali"
        ]
      },
      {
        label: "Travel Mood",
        text: "Breathtaking, Awe, Gratitude, Connection, Adventure, Wonders, Fun and Excitement."
      }
    ]
  },
  // Original journey from the old Tours page. Text below is the original, word for word.
  {
    slug: "heart-of-rwanda",
    title: "The Heart of Rwanda",
    tagline: "(A journey designed to be lived, not rushed)",
    days: 9,
    durationLabel: "9 to 14 days",
    filters: [
      "safari",
      "hiking",
      "culture"
    ],
    image: "/assets/images/The Heart of Rwanda.png",
    imageAlt: "Traditional huts on a hillside with a volcano and sunset sky behind",
    imagePosition: "50% 50%",
    heroPhoto: null,
    heroPosition: "50% 50%",
    photos: [
      "akagera-giraffe-clearing",
      "nyungwe-canopy-walk",
      "akagera-hills-plains",
      "nyungwe-waterfall"
    ],
    summary: "Discover Rwanda beyond the usual highlights. Our flexible journey blueprints are designed around your pace, interests, and purpose connecting you with real communities, authentic experiences, and unhurried moments.",
    tags: [
      "Wildlife",
      "Past & Modern Rwanda",
      "Primate Life",
      "Slow Travel"
    ],
    sections: [
      {
        label: "Who This Journey Is For",
        text: "Ideal for first-time visitors, curious travellers, couples, families, storytellers, and creators who want context, access, and authenticity, not rushed sightseeing. Easily adapted for premium travellers seeking comfort and privacy, without losing real connection."
      },
      {
        label: "How This Journey Feels",
        text: "Active mornings, slow evenings. Wild spaces, everyday city life, meaningful conversations, and time to pause."
      },
      {
        label: "Travel Details: What You Experience",
        note: "Choose what matters most to you; nothing is fixed.",
        items: [
          {
            title: "Wildlife & Conservation-Big Five Safaris",
            desc: "Explore Akagera National Park through boat cruises on lake Ihema, safaris day or night game drives, Hot air balloon safaris, optional camping or lodge stays, and meaningful community conservation experiences."
          },
          {
            title: "Kigali: Memory, Craft & Modern Life",
            desc: "Discover Kigali beyond the guidebooks with Kigali Through Local Eyes: time for reflection at the Kigali Genocide Memorial, contemporary museums, arts centres, cafés and dining that reveal Rwanda’s evolving identity."
          },
          {
            title: "Lakeside Escape",
            desc: "Slow down along the shores of Lake Kivu in Karongi, a scenic boat cruises, hike, island visit, and lakeside living. Stay at a lodge, hotel, or resort of your preference, creating space for rest, reflection, and a deeper connection with the landscape."
          },
          {
            title: "Primate Life & Forests",
            desc: "Trek through one of Africa’s oldest rainforests to observe habituated chimpanzees in Nyungwe National Park. Other activities in the forest include canopy walks, birdwatching, waterfalls and guided forest trails."
          },
          {
            title: "Cultural Heritage: Huye & Nyanza",
            desc: "Discover the origins of Rwandan culture and kingship through immersive heritage experiences in Huye and Nyanza. Explore royal traditions, Inyambo, and cultural narratives that connect past and present, offering a deeper understanding of Rwanda’s identity beyond what is seen."
          }
        ]
      },
      {
        label: "Journey Rhythm",
        list: [
          "Active mornings when energy is high",
          "Slow afternoons and evenings for rest, reflection, or conversation",
          "Travel days are intentionally spaced to avoid fatigue"
        ],
        routes: [
          {
            route: "Kigali → Akagera",
            time: "2–3 hours"
          },
          {
            route: "Kigali → Karongi",
            time: "2–3 hours"
          },
          {
            route: "Karongi → Nyungwe",
            time: "2–3 hours"
          },
          {
            route: "Nyungwe → Nyanza",
            time: "~3 hours"
          },
          {
            route: "Nyanza → Kigali",
            time: "2–3 hours"
          }
        ],
        footnote: "Drive times are approximate and may vary slightly depending on traffic, weather, and stay location.",
        footer: "From 9 Days / 8 Nights to 14 Days / 13 Nights, depending on your pace and interests."
      },
      {
        label: "Travel Mood",
        text: "Experience with comfort, access, storytelling, live in moments, exciting, and fun."
      }
    ]
  },
];


// Normalize journey sections: merge "How This Journey Feels" + "Travel Mood" + existing "How This Journey Makes You Feel"
// into one section titled "How This Journey Makes You Feel". This applies to all tours.
for (const t of TOURS) {
  if (Array.isArray(t.sections)) {
    t.sections = mergeJourneyFeelings(t.sections);
  }
}

/** The four journeys from the live Tours page, in their live order (shown first in the /tours grid). */
export const SIGNATURE_SLUGS = [
  "heart-of-rwanda",
  "rwanda-signature-gorilla-big-five-safari",
  "rwanda-wild-and-wonderful",
  "kigali-unfiltered",
];

/**
 * "Explore Rwanda your way" on /tours (owner's text). Each card shows the tours that match.
 * Gorilla trekking and Wildlife safaris use the filters of the same name; Lake escapes are the
 * journeys with Lake Kivu; Nature & culture are the hiking and culture tours.
 * photo: one of our gallery photos, or { file, width, height, credit } from /assets/group/.
 */
export const EXPLORE_HEADING = "Explore Rwanda your way";
export const EXPLORE_SUBLINE = "Choose the experience that speaks to you.";
export const EXPLORE_CATEGORIES = [
  {
    id: "gorillas",
    title: "Gorilla trekking",
    text: "For bucket-list wildlife encounters.",
    photo: { gallery: "volcanoes-gorilla-portrait" },
    match: (t) => t.filters.includes("gorillas"),
  },
  {
    id: "safari",
    title: "Wildlife safaris",
    text: "For game drives and wildlife photography.",
    photo: { gallery: "akagera-giraffe-walking" },
    match: (t) => t.filters.includes("safari"),
  },
  {
    id: "lake",
    title: "Lake escapes",
    text: "For relaxation, couples and scenic stays.",
    photo: {
      file: "lake-kivu-karongi",
      width: 1200,
      height: 900,
      credit: { author: "Adam Jones", license: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Balcony_of_Home_St._Jean_-_Overlooking_Lake_Kivu_-_Kibuye_(Karongi)_-_Rwanda_(8971784134).jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" },
    },
    match: (t) => /Lake Kivu/i.test(JSON.stringify(t)),
  },
  {
    id: "nature",
    title: "Nature & culture",
    text: "For forest adventures and deeper discovery.",
    photo: { gallery: "nyungwe-canopy-bridge" },
    match: (t) => t.filters.includes("hiking") || t.filters.includes("culture"),
  },
];

/** Tours page filters (owner's list). */
export const TOUR_FILTERS = [
  { id: "all", label: "All", match: () => true },
  { id: "1-day", label: "1 Day", match: (t) => t.days === 1 },
  { id: "2-days", label: "2 Days", match: (t) => t.days === 2 },
  { id: "3-plus", label: "3+ Days", match: (t) => t.days >= 3 },
  { id: "gorillas", label: "Gorillas", match: (t) => t.filters.includes("gorillas") },
  { id: "safari", label: "Safari", match: (t) => t.filters.includes("safari") },
  { id: "hiking", label: "Hiking", match: (t) => t.filters.includes("hiking") },
  { id: "culture", label: "Culture", match: (t) => t.filters.includes("culture") },
];

export const getTour = (slug) => TOURS.find((t) => t.slug === slug);

/** Duration label to show, or null while the duration is only approximate. */
export const durationLabelOf = (tour) => (tour.durationConfirmed === false ? null : tour.durationLabel);

/** Three tours that share the most with this one (filters first, then length). */
export function relatedTours(tour, count = 3) {
  const bucket = (t) => (t.days >= 3 ? 3 : t.days);
  return TOURS.filter((t) => t.slug !== tour.slug)
    .map((t, order) => ({
      t,
      order,
      score:
        t.filters.filter((f) => tour.filters.includes(f)).length * 2 +
        (bucket(t) === bucket(tour) ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, count)
    .map((x) => x.t);
}

/** "How to Book" (owner's text, exact). */
export const BOOKING_STEPS = [
  {
    title: "Choose Your Journey",
    text: "Explore our experiences or share your travel dates, interests, and preferences. We’ll help you find the right fit.",
  },
  {
    title: "Receive Your Personalised Plan",
    text: "Receive a customised itinerary and clear quotation. We’ll refine the details together to suit your travel style, pace, and budget.",
  },
  {
    title: "Confirm Your Booking",
    text: "Reserve your trip with a 60% deposit. The remaining 40% is due 10 days before arrival. Bookings made fewer than 10 days before arrival require full payment upon confirmation.",
  },
  {
    title: "Arrive & Enjoy Rwanda",
    text: "We welcome you in Kigali and coordinate your planned experiences, so you can relax and enjoy discovering Rwanda.",
  },
];
