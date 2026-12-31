/**
 * Home page text: the owner's approved content ("Zoravia Terra Journeys Website Changes –
 * October 2026", section 2 HOME, with her layout and trip-card mockups). Word for word.
 * Photos are our own (the mockup photos were only examples).
 */

export const HOME_HERO = {
  headline: "Every Journey Tells a Story",
  subline: "Let Us Help You Create Yours",
  goldLine:
    "Tell us your idea and your budget. We’ll turn it into a trip you can trust.",
  primary: { label: "See Tours", to: "/tours" },
};

/** Trust strip: four short items in one row. icon: team | guide | reply | group */
export const HOME_TRUST = [
  { icon: "team",  title: "Local team in Kigali",      text: "We live here, so you get real local knowledge and help on the ground, day and night." },
  { icon: "guide", title: "Licensed local guides",     text: "Every guide is certified and knows the parks, the people and the stories behind them." },
  { icon: "reply", title: "We reply in under 2 hours", text: "Send us your idea and budget. A real person answers fast with a clear plan." },
  { icon: "group", title: "Private or group trips",    text: "Travel with just your own people, or join friends on a shared group trip." },
];

/**
 * Explore Travel Experiences: six linked categories with concise descriptions.
 */
export const HOME_EXPLORE = {
  label: "",
  heading: "Explore Travel Experiences",
  subline: "",
  cta: { label: "Explore all experiences", to: "/tours" },
  tiles: [
    {
      icon: "primates",
      title: "Gorillas & Primates",
      text: "Encounter Mountain Gorillas, Chimpanzees and Golden Monkeys in their natural habitats.",
      link: "Explore trips",
      to: "/tours?filter=gorillas",
    },
    {
      icon: "safari",
      title: "Safari",
      text: "Discover Africa's iconic wildlife, including the Big Five, on game drives in Akagera National Park.",
      link: "Explore trips",
      to: "/tours?filter=safari",
    },
    {
      icon: "outdoors",
      title: "Hiking & Outdoors",
      text: "Explore volcanic landscapes, national parks, natural forests and Rwanda's breathtaking trails across a thousand hills.",
      link: "Explore trips",
      to: "/tours?filter=hiking",
    },
    {
      icon: "culture",
      title: "Culture & City",
      text: "Discover Kigali through city tours, history, culture, economics, and authentic community experiences.",
      link: "Explore trips",
      to: "/tours?filter=culture",
    },
    {
      icon: "family",
      title: "Honeymoon & Family",
      text: "Enjoy thoughtfully curated private escapes and unforgettable family adventures.",
      link: "Plan your trip",
      to: "/honeymoon-family",
    },
    {
      icon: "groups",
      title: "Group Trips",
      text: "Travel with friends or connect with fellow adventurers on memorable group journeys.",
      link: "See group trips",
      to: "/group-trips",
    },
  ],
};

/**
 * Popular-trip text and ordering for the Home page. Cards are view-only; itinerary requests
 * go to booking. Home adds one extra, Home-only gorilla card in the card renderer.
 */
export const HOME_POPULAR = {
  heading: "Popular trips",
  allLink: "See all tours",
  // Home layout (user, 9 Nov 2026), after the "Tourism" section of visitrwanda.com:
  // a split slider with four trips, then a row of four tiles (three trips + All Tours).
  slider: [
    "rwanda-signature-gorilla-big-five-safari",
    "rwanda-wild-and-wonderful",
    "kigali-volcanoes-gorilla-experience",
    "nyungwe-forest-lake-kivu-escape",
  ],
  // A larger photo of ours for a slide whose trip photo is too small for half the screen.
  slidePhotos: {
    "rwanda-signature-gorilla-big-five-safari": { gallery: "akagera-two-lions" },
  },
  tiles: [
    "akagera-1day-bigfive-safari",
    "kigali-akagera-safari-escape",
    "volcanoes-lake-kivu-retreat",
  ],
  allTours: {
    label: "Explore more",
    title: "All Tours",
    to: "/tours",
    photo: { gallery: "akagera-mixed-herd" },
  },
  button: "Request Itinerary",
  cardOrder: [
    "akagera-1day-bigfive-safari",
    "home-gorilla-trekking",
    "volcanoes-lake-kivu-retreat",
    "kigali-akagera-safari-escape",
    "kigali-volcanoes-gorilla-experience",
    "nyungwe-forest-lake-kivu-escape",
    "rwanda-signature-gorilla-big-five-safari",
    "rwanda-wild-and-wonderful",
  ],
  gorillaCard: {
    slug: "home-gorilla-trekking",
    title: "1-Day Gorilla Trekking Experience",
    text: "Come face to face with mountain gorillas in the heart of Volcanoes National Park. Enjoy a guided forest trek and one unforgettable hour observing a gorilla family in its natural habitat.",
    duration: "1 Day",
    location: "Volcanoes National Park, Rwanda",
    minimumAge: "Minimum age: 15 years",
    buttonLabel: "Check Availability & Book Now",
    note: "Advance booking recommended. Gorilla permits are subject to availability.",
    imageAlt: "Close portrait of a mountain gorilla looking to the side, surrounded by green leaves.",
    photo: { gallery: "volcanoes-gorilla-portrait" },
  },
  trips: [
    {
      slug: "akagera-1day-bigfive-safari",
      title: "1-Day Akagera Big Five Safari",
      category: "Wildlife Safari",
      text: "Step into the heart of Rwanda's wilderness. Enjoy a full-day safari across Akagera's beautiful savannah landscapes, watching iconic wildlife including Africa's Big Five, giraffes, zebras, impalas and other wildlife, with an optional boat trip on Lake Ihema.",
      duration: "1 Day",
      idealFor:
        "Ideal for wildlife lovers, families, couples, business travellers and visitors with limited time.",
      priceNote:
        "Final price depends on visitor category, group size and selected activities.",
    },
    {
      slug: "volcanoes-lake-kivu-retreat",
      title: "Gorillas & Lake Kivu Escape",
      text: "Experience Rwanda's extraordinary contrasts, from the misty volcanic forests of Musanze to the tranquil shores of Lake Kivu. Encounter mountain gorillas in their natural habitat, then unwind in Rubavu with scenic boat excursions, breathtaking lakeside views and elegant stays. A beautiful blend of wildlife, adventure and lakeside relaxation.",
      duration: "4 Days",
    },
    {
      slug: "kigali-akagera-safari-escape",
      title: "Kigali & Akagera: The Ultimate Safari Escape",
      text: "Experience the best of Rwanda in five unforgettable days. Discover Kigali's vibrant culture and relaxed city charm, then immerse yourself in an authentic African safari in Akagera. Enjoy beautiful lodge stays, thrilling wildlife game drives, a scenic Lake Ihema boat cruise, an exciting night safari and magical early-morning adventures as the wilderness awakens.",
      duration: "5 Days",
    },
    {
      slug: "kigali-volcanoes-gorilla-experience",
      text: "Discover Rwanda through an unforgettable blend of wildlife, culture and scenic beauty. Journey to the breathtaking volcanic landscapes of Musanze, where an extraordinary mountain gorilla encounter awaits in the lush forests of Volcanoes National Park. Complement this once-in-a-lifetime experience with Kigali city discovery, local cultural encounters and beautiful countryside views. For an even richer adventure, add golden monkey trekking or a visit to the Ellen DeGeneres Campus of the Dian Fossey Gorilla Fund.",
      duration: "5 Days",
    },
    {
      slug: "nyungwe-forest-lake-kivu-escape",
      title: "Rwanda: Nature, Lake & Royal Heritage",
      text: "Discover Rwanda through an unforgettable blend of nature, culture and adventure. Explore the ancient Nyungwe rainforest through chimpanzee tracking, the famous Canopy Walkway, spectacular waterfalls, scenic trails and adventures. Enjoy the tranquil beauty of Lake Kivu with private boat excursions and elegant lakeside stays, complemented by the rich royal heritage and cultural history of Nyanza's King's Palace.",
      duration: "7 Days",
      location: "Nyungwe National Park, Lake Kivu and Nyanza",
    },
    {
      slug: "rwanda-signature-gorilla-big-five-safari",
      title: "Rwanda's Signature Gorilla & Big Five Safari",
      category: "Safari & Gorillas",
      text: "Experience Rwanda's ultimate wildlife adventure, combining thrilling Big Five game drives across Akagera's golden savannahs with a once-in-a-lifetime mountain gorilla encounter in the misty forests of Volcanoes National Park. Complete your journey with Kigali's vibrant culture and history for an unforgettable taste of Africa.",
      duration: "5–7 Days",
      idealFor:
        "Ideal for wildlife enthusiasts, photographers and travellers wanting two of Rwanda’s signature experiences in one trip.",
      priceNote: "Six to seven days is preferable for a more comfortable pace.",
    },
    {
      slug: "rwanda-wild-and-wonderful",
      category: "Complete Rwanda Circuit",
      title: "Rwanda: A Land of Endless Wonders",
      text: "Discover Rwanda in all its extraordinary beauty, from Kigali's vibrant city life to Akagera's untamed savannahs, the mist-covered volcanic forests of Volcanoes National Park, home to the magnificent mountain gorillas, and the ancient rainforests of Nyungwe. Explore Rwanda's rich royal heritage and cultural traditions at Nyanza's King's Palace, then embrace the peaceful shores of Lake Kivu, where breathtaking scenery, scenic boat excursions and lakeside relaxation complete your journey.",
      duration: "9–12 Days",
      idealFor:
        "Ideal for international visitors who want a varied, immersive introduction to Rwanda.",
    },
  ],
};

/**
 * How to Book with Us (owner's Home text). Each step shows one of our photos:
 * { gallery: id } or { group: file, width, height } (/assets/group/<file>-480/800/1200.webp).
 */
export const HOME_BOOKING = {
  heading: "How to Book with Us",
  subline: "",
  steps: [
    {
      title: "Choose Your Journey",
      text: "Explore our experiences or share your travel dates, interests, and preferences. We’ll help you find the right fit.",
      photo: { group: "volcanoes-hiking", width: 1200, height: 675 },
      position: "50% 40%",
    },
    {
      title: "Receive Your Personalised Plan",
      text: "Receive a customised itinerary and clear quotation. We’ll refine the details together to suit your travel style, pace, and budget.",
      photo: { group: "lake-kivu-karongi", width: 1200, height: 900 },
      position: "50% 50%",
    },
    {
      title: "Confirm Your Booking",
      text: "Reserve your trip with a 60% deposit. The remaining 40% is due 10 days before arrival. Last-minute bookings and bookings made fewer than 10 days before arrival require full payment upon confirmation.",
      photo: { gallery: "akagera-safari-vehicle-steps" },
      position: "50% 35%",
    },
    {
      title: "Arrive & Enjoy Rwanda",
      text: "We welcome you in Kigali and coordinate your planned experiences, so you can relax and enjoy discovering Rwanda.",
      photo: { group: "kigali-night", width: 1200, height: 801 },
      position: "50% 55%",
    },
  ],
};


/**
 * Testimonials. ONLY genuine guest feedback that can be verified and that the owner has
 * approved for publishing. No invented names, quotes or ratings.
 *
 * The section sits where the old closing call to action was (removed by the user, 9 Nov 2026).
 * While `items` has no approved entry it shows the short `empty` message below instead of
 * reviews; approved entries replace that message automatically.
 *
 * Checked on 9 Nov 2026: no public reviews found on the website, Instagram, Google or
 * Tripadvisor; Facebook and LinkedIn need a login and could not be checked.
 *
 * Entry format:
 *   {
 *     quote: "The guest's words, exactly as written",
 *     name: "Sarah M.",                 // as the guest agreed to be shown
 *     country: "United Kingdom",        // optional
 *     trip: "Kigali & Volcanoes Gorilla Experience", // optional
 *     rating: 5,                        // optional, 1–5, only if the guest gave one
 *     photo: { gallery: "..." },        // optional, only with the guest's permission
 *     source: "Google review",          // where the review was given (e.g. Google, Tripadvisor, email)
 *     sourceUrl: "https://...",         // optional public link to the original review
 *     approved: true,                   // set by the owner once approved for publishing
 *   }
 */
export const HOME_TESTIMONIALS = {
  label: "",
  heading: "Guest Experiences",
  items: [],
  // Shown only while there is no approved review (no invented reviews, no placeholders).
  empty: {
    text: "Our first guest reviews will appear here soon.",
    invite: "Travelled with us? We would love to hear about your journey.",
    button: "Review us on Tripadvisor",
    href: "https://www.tripadvisor.com/Attraction_Review-g293829-d34868413-Reviews-Zoravia_Terra_Journeys-Kigali_Kigali_Province.html",
  },
};
