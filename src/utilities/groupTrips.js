/**
 * Group Trips content (owner's approved text, used exactly as written).
 * Source: "Zoravia Terra Journeys Website Changes – October 2026", section 5 (docs/GROUP_TRIPS_BRIEF.md).
 * No prices, dates or availability beyond what is written here.
 *
 * Each experience has its own page at /group-trips/<slug>.
 *  - includes / optional: the brief's "Includes:" / "Optional:" sentence, item by item (same words)
 *  - notes: the brief's other short lines for that experience
 *  - photo: { gallery: id } = one of our own gallery photos, or { file, width, height, credit }
 *           = a photo in /assets/group/ (<file>-480/800/1200.webp) from Wikimedia Commons
 *  - heroPhoto: (optional) a different photo for the top of the experience page
 *  - photos: (optional) photos in /assets/group/ for the experience page's photo strip
 *  - gallery: more of our own gallery photos for the experience page's photo strip
 *  - widths: the sizes made for a photo, when it is smaller than 1200px wide
 */

export const GROUP_HERO = {
  title: "Group Journeys & Experiences",
  subline: "Go with friends. Pick your date. Make it memorable.",
};

// The brief's intro, paragraph by paragraph
export const GROUP_INTRO =
  "Whether you are planning a getaway with friends, a ladies’ escape, a family adventure, or a group retreat or corporate retreat, Zoravia brings people together through memorable experiences across Rwanda.";
export const GROUP_FACTS = [
  {
    icon: "car",
    label: "Small group",
    short: "5–7 travellers sharing a 4x4 vehicle",
    figure: "5–7",
    text: "Our small group trips are designed for groups of 5–7 travellers sharing a 4x4 vehicle.",
    strong: "5–7 travellers",
  },
  {
    icon: "bus",
    label: "Large group",
    short: "12 or more, sharing a van or coaster",
    figure: "12+",
    text: "Larger groups of 12 or more are also welcome, sharing a van or coaster, with arrangements made according to group size and availability.",
    strong: "12 or more",
  },
  {
    icon: "calendar",
    label: "Dates",
    short: "No fixed departure dates",
    text: "For private group trips, there are no fixed departure dates. Choose your preferred experience and travel date, and we will help organise the details.",
    strong: "no fixed departure dates",
  },
];

// Photo credits (Wikimedia Commons). CC BY / CC BY-SA need a credit where the photo is shown.
const C = {
  goldenMonkey: { author: "Charles J. Sharp", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Golden_monkey_(Cercopithecus_kandti)_eating.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  kibuye: { author: "Adam Jones", license: "CC BY-SA 2.0", page: "https://commons.wikimedia.org/wiki/File:Balcony_of_Home_St._Jean_-_Overlooking_Lake_Kivu_-_Kibuye_(Karongi)_-_Rwanda_(8971784134).jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/" },
  volcanoes: { author: "Adygrafix250", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Muhabura,Gahinga_and_Sabyinyo.jpg", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
  kigali: { author: "IGANZE", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Kigali_Convention_Center.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
  gisenyi: { author: "Francisco Anzola", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Saturday_at_the_lake.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  nyanza: { author: "Wood Wildlife Photography", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:INZU_YIBWAMI.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
  ihema: { author: "John Cooke", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Lake_Ihema.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  coffee: { author: "François Terrier", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Coffee_bean_in_Rwanda.jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  hiking: { author: "Tuyishimejosue", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:HIKING_GROUP.png", licenseUrl: "https://creativecommons.org/licenses/by/4.0/" },
  celebration: { author: "Shemadebrice", license: "CC0", page: "https://commons.wikimedia.org/wiki/File:Celebration_of_love_and_unity_of_rwanda%27s.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" },
};

/** Experiences 1–10 (the detailed ones). */
export const GROUP_EXPERIENCES = [
  {
    slug: "ladies-safari",
    number: 1,
    label: "Women-only experience",
    title: "Ladies’ Safari Game Drive — Akagera",
    description:
      "A safari escape designed for women who love adventure, connection, and unforgettable moments in the wild. Gather your ladies for a day of wildlife, laughter, and a little celebration in Akagera.",
    includes: ["Park fees", "guide", "round-trip transport", "water", "lunch", "photography", "selected celebratory drinks"],
    photo: { gallery: "akagera-safari-vehicle-steps" },
    gallery: ["akagera-giraffe-clearing", "akagera-zebra-pair", "akagera-elephant-bush", "akagera-game-drive-vehicle"],
  },
  {
    slug: "squad-safari",
    number: 2,
    label: "Friends & private groups",
    title: "Squad Safari — Akagera",
    description:
      "Your crew, the wild, and a day worth remembering. Explore Akagera on a shared adventure filled with wildlife encounters, great company, and a relaxed safari atmosphere.",
    includes: ["Park fees", "guide", "round-trip transport", "water", "lunch", "photography", "selected drinks"],
    photo: { gallery: "akagera-two-lions" },
    gallery: ["akagera-lion-standing", "akagera-rhinos-waterhole", "akagera-buffalo-herd", "akagera-giraffe-browsing"],
  },
  {
    slug: "bush-picnic-safari",
    number: 3,
    label: "Multi-day safari",
    title: "Bush Picnic Safari — Akagera",
    description:
      "Slow down and immerse yourself in the wilderness. Enjoy scenic game drives, a bush-inspired picnic, and two nights in Akagera, with stays at Ruzizi Tented Lodge and Karenge Bush Camp, subject to availability.",
    includes: ["Accommodation", "safari activities", "transport", "meals", "park fees", "picnic arrangements according to the selected itinerary"],
    photo: { gallery: "akagera-mixed-herd" },
    gallery: ["akagera-hills-plains", "akagera-giraffe-family", "akagera-lion-walking", "akagera-main-gate"],
  },
  {
    slug: "bigogwe-golden-monkey",
    number: 4,
    label: "Nature & cultural adventure",
    title: "Bigogwe & Golden Monkey Experience",
    description:
      "From the rolling countryside of Bigogwe to the enchanting golden monkeys of Volcanoes National Park, enjoy a journey that blends Rwanda’s rural charm with a memorable wildlife encounter.",
    includes: ["Golden monkey permit", "transport", "lunch", "breakfast after the trek", "selected games or activities"],
    notes: ["Small groups from 5 travellers, larger groups from 12 or more."],
    // Bigogwe photos from the owner; the golden monkey photo is from Wikimedia Commons
    photo: { file: "bigogwe-sunset", width: 736, height: 981, widths: [480, 736] },
    heroPhoto: { file: "bigogwe-hills", width: 1066, height: 711, widths: [480, 800, 1066] },
    photos: [
      { file: "bigogwe-sunset", width: 736, height: 981, widths: [480, 736], title: "Sunset over the hills", location: "Bigogwe", alt: "Green hills of Bigogwe at sunset" },
      { file: "bigogwe-jump", width: 1066, height: 711, widths: [480, 800, 1066], title: "On the hillside", location: "Bigogwe", alt: "A man leaping over a wooden bar on a green hillside in Bigogwe" },
      { file: "golden-monkey", width: 1200, height: 800, title: "Golden monkey", location: "Volcanoes National Park", alt: "A golden monkey eating bamboo in Volcanoes National Park", credit: C.goldenMonkey },
    ],
  },
  {
    slug: "lake-kivu-karongi",
    number: 5,
    label: "Relaxation & retreats",
    title: "Lake Kivu Lakeside Escape — Karongi",
    description:
      "Trade the city for peaceful lakeside views, fresh air, and time with your favourite people. Ideal for private getaways, retreats, celebrations, and slow weekends.",
    optional: ["Accommodation", "boat trips", "meals", "private transport", "group activities"],
    photo: { file: "lake-kivu-karongi", width: 1200, height: 900, credit: C.kibuye },
  },
  {
    slug: "volcano-hiking",
    number: 6,
    label: "Adventure & trekking",
    title: "Volcano Hiking Adventures",
    description:
      "Challenge yourself and your crew on Rwanda’s spectacular volcanic trails. Choose from Mount Bisoke, Mount Gahinga, Mount Sabyinyo, Mount Muhabura, or Mount Karisimbi.",
    includes: ["Permits", "guide", "transport", "arrangements based on the selected hike"],
    notes: ["Karisimbi typically requires a two-day trek."],
    photo: { file: "volcanoes-hiking", width: 1200, height: 675, credit: C.volcanoes },
  },
  {
    slug: "kigali-city-nightlife",
    number: 7,
    label: "Private & customised",
    title: "Kigali City & Nightlife Experiences",
    description:
      "Discover Kigali beyond the usual stops. Explore its history, hidden gems, local culture, food scene, and vibrant nightlife through an experience tailored to your interests.",
    notes: ["Perfect for business travellers, conference guests, first-time visitors, and private groups."],
    photo: { file: "kigali-night", width: 1200, height: 801, credit: C.kigali },
  },
  {
    slug: "nature-hikes",
    number: 8,
    label: "Outdoor & community experiences",
    title: "Nature Hikes & Outdoor Escapes",
    description:
      "Reconnect with nature through scenic hikes, countryside walks, and outdoor adventures across Rwanda’s beautiful landscapes. Choose a private outing or join a scheduled community hike.",
    notes: [
      "Day hikes, evening walks, and selected recurring departures.",
      "Kigali hiking available for day and evening walks. Join our biweekly hiking community.",
    ],
    photo: { gallery: "rwanda-mountain-view" },
    gallery: ["rwanda-forest-road", "musanze-volcano-view"],
    // The owner's link for this one: the hiking trips on /tours
    link: { label: "Explore Hiking Trips", to: "/tours?filter=hiking" },
  },
  {
    slug: "gisenyi-escape",
    number: 9,
    label: "Lakeside getaway",
    title: "Gisenyi Escape — Rubavu",
    description:
      "Enjoy a refreshing getaway on the shores of Lake Kivu. From lakeside relaxation to boat rides and time by the water, create a memorable escape with your group.",
    optional: ["Accommodation", "boat excursions", "meals", "private transport"],
    photo: { file: "gisenyi-beach", width: 1200, height: 810, credit: C.gisenyi },
  },
  {
    slug: "royal-heritage",
    number: 10,
    label: "Heritage & culture",
    title: "Royal Heritage & Cultural Journey",
    description:
      "Discover Rwanda’s royal history, traditions, and cultural heritage through visits to Nyanza and other heritage sites. A meaningful journey for groups looking to experience Rwanda beyond its landscapes.",
    optional: ["Cultural visits", "guided experiences", "transport", "meals"],
    photo: { file: "nyanza-royal-house", width: 1200, height: 800, credit: C.nyanza },
  },
];

/** Experiences 11–14 (the short extra ones). */
export const GROUP_EXTRAS = [
  {
    slug: "lake-ihema-boat",
    number: 11,
    title: "Lake Ihema Boat Escape",
    description: "A scenic boat excursion to discover Akagera’s aquatic wildlife and landscapes.",
    photo: { file: "lake-ihema", width: 1200, height: 800, credit: C.ihema },
    gallery: ["akagera-fish-eagle", "akagera-hills-plains"],
  },
  {
    slug: "coffee-lake",
    number: 12,
    title: "Coffee & Lake Experience",
    description: "Explore Rwanda’s coffee culture, enjoy a tasting, and unwind by Lake Kivu.",
    photo: { file: "rwanda-coffee", width: 1200, height: 800, credit: C.coffee },
  },
  {
    slug: "team-building",
    number: 13,
    title: "Team Building & Corporate Retreats",
    description: "Customised outdoor experiences for companies, teams, and organisations.",
    photo: { file: "team-building-hikers", width: 1600, height: 1066, widths: [480, 800, 1200], alt: "A group of hikers together in front of a waterfall" },
  },
  {
    slug: "celebrate",
    number: 14,
    title: "Celebrate in Rwanda",
    description: "Birthdays, anniversaries, proposals, and special occasions planned around your group.",
    photo: { file: "celebration", width: 1200, height: 675, credit: C.celebration },
  },
];

export const ALL_GROUP_EXPERIENCES = [...GROUP_EXPERIENCES, ...GROUP_EXTRAS];
export const getGroupExperience = (slug) => ALL_GROUP_EXPERIENCES.find((e) => e.slug === slug);

/** Three other experiences for "More group experiences" (the next ones in the list). */
export function moreGroupExperiences(slug, count = 3) {
  const i = ALL_GROUP_EXPERIENCES.findIndex((e) => e.slug === slug);
  return Array.from({ length: count }, (_, k) => ALL_GROUP_EXPERIENCES[(i + 1 + k) % ALL_GROUP_EXPERIENCES.length]);
}

/** "How to Book Your Group Experience" (owner's text, exact). */
export const GROUP_STEPS_TITLE = "How to Book Your Group Experience";
export const GROUP_STEPS = [
  { title: "Choose Your Experience", text: "Browse our group trips and select the adventure that interests you." },
  { title: "Choose Your Date", text: "Tell us when you would like to travel." },
  {
    title: "Send Your Group Details",
    text: "Share your group size, your interests, and any special requests, so we can personalise the trip around you.",
  },
  {
    title: "Receive Your Plan & Quote",
    text: "We confirm availability, provide your itinerary and quotation, and guide you through the booking process.",
  },
];

export const GROUP_CLOSING = "Bring your people. We’ll take care of the journey.";
export const GROUP_BOOK_LABEL = "Book Your Group (customisation available)";
