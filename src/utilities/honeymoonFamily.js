/**
 * Honeymoon & Family page (owner's text, used exactly as written).
 * Source: the owner's document, section "4. HONEYMOON & FAMILY".
 * Photos (public/assets/honeymoon/<file>-<width>.webp) were supplied by the site owner.
 * Held back until the owner confirms it: "surprise touches such as flowers or a private dinner
 * [confirm what you offer]".
 */
export const HF_HEADLINE = "Slow, private, unforgettable.";
export const HF_INTRO =
  "Whether it is your first trip together or a family holiday, we plan the pace, hotels and moments to suit you. No rushing and no crowds.";

export const HF_PANELS = [
  {
    id: "honeymoon",
    title: "Honeymoon",
    items: [
      "private guide and vehicle",
      "romantic lodges",
      "sunrise gorilla trek",
      "lakeside rest at Lake Kivu",
    ],
    photo: {
      file: "couple-lake-kivu",
      width: 1200,
      height: 800,
      widths: [480, 800, 1200],
      position: "50% 50%",
      alt: "A couple standing on a rock above Lake Kivu, looking out at a green island.",
    },
    cta: { label: "Plan Our Honeymoon", packageName: "Honeymoon" },
  },
  {
    id: "family",
    title: "Family",
    items: [
      "relaxed pace",
      "activities for all ages",
      "child-friendly hotels",
      "flexible days",
    ],
    note: "Note: gorilla trekking has a minimum age of 15 (RDB regulations).",
    photo: {
      file: "family-together",
      width: 417,
      height: 626,
      widths: [417],
      position: "50% 80%",
      alt: "A smiling family with two children under a blue sky.",
    },
    cta: { label: "Plan Our Family Trip", packageName: "Family trip" },
  },
];

export const HF_ITINERARY_TITLE = "Itinerary";
export const HF_ITINERARY_PHOTO = {
  file: "lodge-fire-pit",
  width: 1200,
  height: 1600,
  widths: [480, 800],
  position: "50% 55%",
  alt: "Chairs around a fire pit in a lodge garden at dusk, with string lights and lanterns.",
};
export const HF_ITINERARY = [
  { days: "Days 1 to 2", place: "Kigali", text: "arrival, city and culture" },
  {
    days: "Days 3 to 4",
    place: "Musanze",
    text: "gorilla trek, Golden Monkeys",
  },
  { days: "Days 5 to 6", place: "Lake Kivu", text: "boat, relax" },
  {
    days: "Optional",
    place: "Akagera safari",
    text: "1 to 2 days",
    optional: true,
  },
];

export const HF_QUOTE_TITLE = "Request Quote";
