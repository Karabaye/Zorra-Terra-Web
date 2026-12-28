/**
 * All tour prices in one place (USD).
 *
 *  - from:          "From $X per person" on cards, slides and detail pages
 *                   (international visitors, 2 people sharing)
 *  - isPlaceholder: true = indicative estimate, shown with a note until the owner confirms it.
 *                   Replace `from` and set isPlaceholder: false when the real price is known.
 *  - basedOn:       for placeholders, which reference price it was taken from
 *  - groupTable:    full price table (totals for the whole group), shown on the detail page
 */
export const PLACEHOLDER_NOTE = "Indicative price. The final quote is confirmed when you book.";
export const RESIDENT_NOTE = "Rwandan & African resident rates available on request.";
export const GROUP_TABLE_NOTE =
  "Prices are totals for the whole group, in USD. More people in the car means a lower price each!";

export const TOUR_PRICES = {
  // Owner's real prices. `from` = 2 people sharing, international (640 / 2).
  "akagera-1day-bigfive-safari": {
    from: 320,
    isPlaceholder: false,
    groupTable: {
      columns: [
        { id: "international", label: "International" },
        { id: "africans", label: "Africans" },
        { id: "rwandans", label: "Rwandans" },
      ],
      // Totals for the whole group; the price each is worked out on the page.
      rows: [
        { people: 1, international: 490, africans: 400, rwandans: 380 },
        { people: 2, international: 640, africans: 520, rwandans: 440 },
        { people: 3, international: 790, africans: 640, rwandans: 500 },
        { people: 4, international: 940, africans: 780, rwandans: 560 },
        { people: 5, international: 1090, africans: 900, rwandans: 620 },
        { people: 6, international: 1240, africans: 1020, rwandans: 680 },
        { people: 7, international: 1390, africans: 1140, rwandans: 740 },
      ],
    },
  },

  // Indicative prices (per person, international, 2 people sharing, mid-range, permits included)
  "nyungwe-gisakura-1day": { from: 350, isPlaceholder: true, basedOn: "1-Day Nyungwe tours" },
  "nyungwe-uwinka-1day": { from: 350, isPlaceholder: true, basedOn: "1-Day Nyungwe tours" },
  "akagera-2day-safari": { from: 690, isPlaceholder: true, basedOn: "2-Day Akagera Safari" },
  "nyungwe-2day-chimpanzee": { from: 790, isPlaceholder: true, basedOn: "2-Day Nyungwe Experience" },
  "volcanoes-2day-gorilla": { from: 2050, isPlaceholder: true, basedOn: "2-Day Volcanoes Gorilla Experience" },
  "3-day-gorilla-trekking": { from: 2650, isPlaceholder: true, basedOn: "3-Day Gorilla Trekking" },

  // Not shown: the four journeys from the live Tours page have no price on the live site.
  // Placeholders kept here so they can be switched back on quickly:
  // "kigali-unfiltered": { from: 150, isPlaceholder: true, basedOn: "Kigali city tours (full day)" },
  // "rwanda-signature-gorilla-big-five-safari": {
  //   from: 3200,
  //   isPlaceholder: true,
  //   basedOn: "Rwanda's Signature Gorilla & Big Five Safari (about 4 days)",
  // },
  // "rwanda-wild-and-wonderful": {
  //   from: 3950,
  //   isPlaceholder: true,
  //   basedOn: "Rwanda: Wild & Wonderful (about 7 days)",
  // },
  // // No reference price for a 9 to 14-day trip: closest match by length is Wild & Wonderful.
  // "heart-of-rwanda": { from: 3950, isPlaceholder: true, basedOn: "Rwanda: Wild & Wonderful (closest match)" },
};

export const getTourPrice = (slug) => TOUR_PRICES[slug] ?? null;

/** 1490 → "$1,490" */
export const formatUsd = (amount) => `$${amount.toLocaleString("en-US")}`;
