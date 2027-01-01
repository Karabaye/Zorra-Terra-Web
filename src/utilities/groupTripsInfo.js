/**
 * Extra information for the group experience pages (/group-trips/<slug>): what each place is
 * like, highlights, practical tips and an "at a glance" summary.
 *
 * The owner's own texts stay in groupTrips.js. Everything here is general destination
 * information, researched in November 2026 from:
 *  - Wikipedia (Akagera National Park, Lake Ihema, Volcanoes National Park, Golden monkey,
 *    Mount Bisoke / Karisimbi / Muhabura / Gahinga / Sabyinyo, Lake Kivu, Kibuye, Gisenyi,
 *    Rubavu District, Nyanza, Nyanza District, Kigali, Mount Kigali, Coffee production in Rwanda,
 *    Nyabihu District)
 *  - visitrwanda.com (Rwanda Development Board): Akagera, Volcanoes, primate tracking, hiking,
 *    Lake Kivu, Rubavu, Nyanza, King's Palace, culture & heritage, coffee
 *  - visitakagera.org (the park's own site): day visitors, Ruzizi Tented Lodge, Karenge Bush Camp
 *  - The Akagera tips marked "owner" come from the owner's 1-Day Akagera tour (utilities/tours.js).
 * Opening times and departures can change; check them again from time to time.
 */

const AKAGERA_ABOUT = [
  "Akagera National Park lies in eastern Rwanda, along the border with Tanzania. Founded in 1934, it covers about 1,122 km² of savannah, woodland, papyrus swamps and lakes. It is named after the Kagera River on its eastern edge, and about a third of the park is water, making it the largest protected wetland in central-eastern Africa.",
  "Since African Parks began managing Akagera with the Rwanda Development Board in 2010, its wildlife has come back strongly. Lions returned in 2015, eastern black rhinos in 2017 and white rhinos in 2021, so the park is again home to the Big Five: lion, leopard, elephant, rhino and buffalo. Giraffe, zebra, hippo, crocodile and many kinds of antelope live here too, with close to 500 species of birds.",
];
const AKAGERA_HIGHLIGHTS = [
  "Game drives for the Big Five: lion, leopard, elephant, rhino and buffalo",
  "Giraffe, zebra and antelope on the open savannah",
  "Hippos and crocodiles around Lake Ihema, Rwanda’s largest lake inside its borders",
  "Close to 500 species of birds",
];
const AKAGERA_TIPS = [
  // owner (1-Day Akagera tour)
  "Park payments are cashless.",
  "Wear neutral colours (beige, green, brown). Avoid red, blue and bright colours.",
  "Bring sunscreen, insect repellent, and a light jacket for cold mornings.",
  "Bring a reusable bottle. The park discourages plastic.",
  // park
  "Game viewing in the park runs from 6am to 6pm; night drives are only for guests staying overnight.",
  "Days are warm and nights cool all year.",
];
const AKAGERA_GLANCE = [
  { icon: "pin", label: "Where", value: "Akagera National Park, Eastern Province" },
  { icon: "car", label: "From Kigali", value: "About 2 to 2.5 hours by road (around 110 km)" },
];

const VOLCANOES_TIPS = [
  "Wear sturdy clothing and solid walking shoes. In the rainy season, a light waterproof and gaiters help.",
  "Every trek and hike in the park needs a permit and a park guide.",
];

const KIVU_ABOUT =
  "Lake Kivu is one of Africa’s Great Lakes. It lies on Rwanda’s western border with DR Congo, in the Albertine Rift, and covers about 2,700 km².";

export const GROUP_INFO = {
  "ladies-safari": {
    aboutTitle: "About Akagera National Park",
    about: AKAGERA_ABOUT,
    highlights: AKAGERA_HIGHLIGHTS,
    tips: AKAGERA_TIPS,
    glance: [...AKAGERA_GLANCE, { icon: "clock", label: "Duration", value: "One day" }],
    bestTime: "November to April (the park’s advice)",
    map: "Akagera National Park, Rwanda",
  },
  "squad-safari": {
    aboutTitle: "About Akagera National Park",
    about: AKAGERA_ABOUT,
    highlights: AKAGERA_HIGHLIGHTS,
    tips: AKAGERA_TIPS,
    glance: [...AKAGERA_GLANCE, { icon: "clock", label: "Duration", value: "One day" }],
    bestTime: "November to April (the park’s advice)",
    map: "Akagera National Park, Rwanda",
  },
  "bush-picnic-safari": {
    aboutTitle: "About Akagera National Park",
    about: [
      ...AKAGERA_ABOUT,
      "Ruzizi Tented Lodge is an eco-lodge on the shore of Lake Ihema in the south of the park, run by the park itself, with nine tents and full board. Karenge Bush Camp is a canvas tented camp on the Kilala Plains in the north, with seven tents, each with its own bathroom and outdoor shower, for up to 16 guests.",
    ],
    highlights: [...AKAGERA_HIGHLIGHTS, "Nights in the park, with night drives for overnight guests"],
    tips: AKAGERA_TIPS,
    glance: [
      ...AKAGERA_GLANCE,
      { icon: "clock", label: "Duration", value: "Two nights" },
      { icon: "bed", label: "Stays", value: "Ruzizi Tented Lodge & Karenge Bush Camp (subject to availability)" },
    ],
    bestTime: "November to April (the park’s advice)",
    map: "Akagera National Park, Rwanda",
  },
  "bigogwe-golden-monkey": {
    aboutTitle: "About the golden monkeys and Bigogwe",
    about: [
      "Golden monkeys are a rare subspecies of the blue monkey, easy to recognise by the golden-orange colour on their back and flanks. They live only in the Virunga volcanoes and nearby highland forests, especially near bamboo, in groups of up to 30. They feed mainly on bamboo, leaves and fruit, and are listed as endangered.",
      "In Volcanoes National Park in Rwanda’s far north-west, two habituated groups can be visited: one on the slopes of Karisimbi and one in the bamboo forest of Sabyinyo. Treks leave once a day from the park headquarters at Kinigi.",
      "Bigogwe is a sector of Nyabihu District in the Western Province, in the highlands between Musanze and Rubavu.",
    ],
    highlights: [
      "Golden monkeys in the bamboo forest of Volcanoes National Park",
      "Two habituated groups: on Karisimbi and on Sabyinyo",
      "The rolling countryside of Bigogwe",
    ],
    tips: [...VOLCANOES_TIPS, "Golden monkey treks leave from the park headquarters at Kinigi once a day."],
    glance: [
      { icon: "pin", label: "Where", value: "Volcanoes National Park & Bigogwe" },
      { icon: "flag", label: "Trek starts", value: "Park headquarters, Kinigi" },
    ],
    map: "Kinigi, Musanze, Rwanda",
  },
  "lake-kivu-karongi": {
    aboutTitle: "About Karongi and Lake Kivu",
    about: [
      KIVU_ABOUT,
      "Karongi, also known as Kibuye, sits halfway along Rwanda’s shore of the lake, about 135 km by road west of Kigali. It is a popular lakeside resort, with hills of pine and eucalyptus running down to the water, and the Ndaba Falls nearby.",
    ],
    highlights: [
      "Kayaking on the lake",
      "At dawn and dusk, the song of local fishermen as they paddle out together",
      "The Congo Nile Trail, 227 km along the lakeshore, on foot or by mountain bike",
      "Ndaba Falls, near the town",
    ],
    tips: ["The Congo Nile Trail can be walked or cycled in sections; it runs from Rubavu in the north to Rusizi in the south."],
    glance: [
      { icon: "pin", label: "Where", value: "Karongi (Kibuye), Lake Kivu, Western Province" },
      { icon: "car", label: "From Kigali", value: "About 135 km by road" },
    ],
    map: "Kibuye, Karongi, Rwanda",
  },
  "volcano-hiking": {
    aboutTitle: "About the Virunga volcanoes",
    about: [
      "Volcanoes National Park, in Rwanda’s far north-west, protects five of the eight volcanoes of the Virunga range: Karisimbi, Bisoke, Muhabura, Gahinga and Sabyinyo. Each climb needs a permit and a park guide, and starts from the park headquarters.",
    ],
    volcanoes: [
      { name: "Mount Bisoke", height: "About 3,700 m", text: "A crater lake at the summit. Five hours to a full day." },
      { name: "Mount Karisimbi", height: "4,507 m", text: "Rwanda’s highest point. A strenuous two-day climb with a night camping on the way." },
      { name: "Mount Muhabura", height: "4,127 m", text: "On the border with Uganda, with a small crater lake at the top. A demanding full-day climb." },
      { name: "Mount Gahinga", height: "3,473 m", text: "Between Muhabura and Sabyinyo, the smallest of the three, with a swampy crater at the top." },
      { name: "Mount Sabyinyo", height: "3,669 m", text: "The oldest volcano of the range; Rwanda, Uganda and DR Congo meet at its summit." },
    ],
    highlights: [
      "Five volcanoes to choose from, from a day hike to a two-day climb",
      "The crater lake on top of Bisoke",
      "Snow can sometimes be found on Karisimbi’s summit in June, July and August",
    ],
    tips: VOLCANOES_TIPS,
    glance: [
      { icon: "pin", label: "Where", value: "Volcanoes National Park, Northern Province" },
      { icon: "clock", label: "Duration", value: "One day (Karisimbi: two days)" },
      { icon: "flag", label: "Hikes start", value: "Park headquarters, Kinigi" },
    ],
    map: "Volcanoes National Park, Rwanda",
  },
  "kigali-city-nightlife": {
    aboutTitle: "About Kigali",
    about: [
      "Kigali, Rwanda’s capital, spreads over green hills and valleys near the centre of the country. Founded in 1907, it became the capital at independence in 1962 and is now home to around 1.7 million people.",
      "Places that tell the city’s story include the Kigali Genocide Memorial at Gisozi, where more than 250,000 victims are buried and the history of 1994 is explained; the Kandt House Museum, in the house of the first colonial governor; the Rwanda Art Museum, in the former Presidential Palace; and the Kigali Cultural Village, a market space where artisans and food vendors trade, with events and music.",
    ],
    highlights: [
      "The Kigali Genocide Memorial at Gisozi",
      "Museums: Kandt House and the Rwanda Art Museum",
      "Kigali Cultural Village: local artisans, food, events and music",
      "The city’s food scene and nightlife",
    ],
    tips: ["Kigali Fashion Week takes place every July, and the Rwanda Cultural Fashion Week every September."],
    glance: [{ icon: "pin", label: "Where", value: "Kigali" }],
    map: "Kigali, Rwanda",
  },
  "nature-hikes": {
    aboutTitle: "About hiking in and around Kigali",
    about: [
      "Kigali is a city of hills, so good walks start close to town. Mount Kigali, the hill the city is named after, rises to 1,853 m west of the centre and gives wide views over Kigali and the provinces around it. Further out, Rwanda’s countryside of terraced hills, forests and lakes offers longer walks.",
    ],
    highlights: ["Views over the whole city from Mount Kigali (1,853 m)", "Day hikes and evening walks", "Countryside walks and outdoor escapes across Rwanda"],
    tips: ["Wear comfortable walking shoes and bring water."],
    glance: [{ icon: "pin", label: "Where", value: "Kigali and the countryside" }],
    map: "Mount Kigali, Kigali, Rwanda",
  },
  "gisenyi-escape": {
    aboutTitle: "About Rubavu (Gisenyi) and Lake Kivu",
    about: [
      KIVU_ABOUT,
      "Rubavu, formerly Gisenyi, is Rwanda’s second-largest city, on the northern shore of the lake next to the border with DR Congo, about 155 km from Kigali. It is a lakeside resort with sandy beaches, a promenade and hotels by the water, about an hour’s drive from Volcanoes National Park.",
    ],
    highlights: [
      "Sandy beaches and warm, clean water",
      "The lakeside promenade and sundowners on the waterfront",
      "Watersports and birdwatching",
      "The start of the 227 km Congo Nile Trail",
      "Tea and coffee plantations nearby",
    ],
    tips: ["Rubavu is about an hour’s drive from Volcanoes National Park, so it combines well with a primate trek or a volcano hike."],
    glance: [
      { icon: "pin", label: "Where", value: "Rubavu (Gisenyi), Lake Kivu, Western Province" },
      { icon: "car", label: "From Kigali", value: "About 155 km by road" },
    ],
    map: "Gisenyi, Rubavu, Rwanda",
  },
  "royal-heritage": {
    aboutTitle: "About Nyanza, the royal capital",
    about: [
      "Nyanza, in Rwanda’s Southern Province, was the royal capital of the Kingdom of Rwanda. King Yuhi V Musinga made it the first permanent capital in 1899, and it kept that role until Rwanda became a republic in 1962.",
      "The King’s Palace is a reconstruction of the traditional royal residence: a finely made thatched house shaped like a beehive. Nearby you can meet the long-horned Inyambo cattle, descended from the king’s herd, whose keepers still tend them and sing to them. The Ethnographic Museum in Huye, with one of Africa’s finest ethnographic collections, makes a good pairing with the palace.",
    ],
    highlights: [
      "The King’s Palace, the reconstructed royal residence",
      "The long-horned Inyambo cattle and their keepers",
      "Traditional Intore dance",
      "The Ethnographic Museum in Huye",
    ],
    tips: ["Nyanza is known for ikivuguto, a traditional fermented milk sold in small shops around town."],
    glance: [
      { icon: "pin", label: "Where", value: "Nyanza, Southern Province" },
      { icon: "car", label: "From Kigali", value: "About 2.5 hours by road" },
    ],
    map: "King’s Palace Museum, Nyanza, Rwanda",
  },
  "lake-ihema-boat": {
    aboutTitle: "About Lake Ihema",
    about: [
      "Lake Ihema, in the south of Akagera National Park, is the largest lake entirely within Rwanda, at about 100 km². It lies in the marshes of the Kagera River and is home to hippos, Nile crocodiles and many waterbirds, including the birds on the island in the middle of the lake.",
      "Boat trips leave from Ruzizi Tented Lodge and the park’s campsite, at set times through the day.",
    ],
    highlights: ["Hippos and Nile crocodiles up close", "Waterbirds and the island in the middle of the lake", "Morning and afternoon departures"],
    tips: ["Scheduled boat trips leave at 7:30am, 9am, 3pm and 4:30pm.", ...AKAGERA_TIPS.slice(0, 4)],
    glance: [
      { icon: "pin", label: "Where", value: "Lake Ihema, Akagera National Park" },
      { icon: "car", label: "From Kigali", value: "About 2 to 2.5 hours by road (around 110 km)" },
      { icon: "clock", label: "Boat times", value: "7:30am, 9am, 3pm, 4:30pm" },
    ],
    map: "Lake Ihema, Rwanda",
  },
  "coffee-lake": {
    aboutTitle: "About Rwanda’s coffee",
    about: [
      "Coffee is an important part of Rwanda's agricultural heritage, and the beautiful hills surrounding Kibuye (Karongi), along Lake Kivu, are home to coffee-growing communities. Rwanda is renowned for its high-quality Arabica coffee, particularly the Bourbon variety.",
      "During your coffee tour, discover the journey from farm to cup. Visit local coffee farmers and a coffee washing station to learn how ripe cherries are harvested, sorted, washed, fermented and dried. Enjoy the beautiful Lake Kivu scenery while discovering the people, traditions and craftsmanship behind Rwanda's famous coffee.",
    ],
    highlights: ["Coffee farms and washing stations by Lake Kivu", "From hand-picked cherries to sun-dried beans", "A tasting, then time by the lake"],
    tips: ["Coffee farms don’t take visitors directly; visits are arranged through a tour operator."],
    glance: [{ icon: "pin", label: "Where", value: "Kibuye (Karongi), along Lake Kivu" }],
    bestTime: "February to May (main coffee harvest season)",
    dates: "Available upon request",
    map: "Kibuye, Karongi, Rwanda",
  },
  "team-building": {
    pairWith: ["nature-hikes", "volcano-hiking", "lake-kivu-karongi", "kigali-city-nightlife"],
    glance: [{ icon: "sparkles", label: "For", value: "Companies, teams and organisations" }],
  },
  celebrate: {
    pairWith: ["ladies-safari", "lake-kivu-karongi", "gisenyi-escape", "bush-picnic-safari"],
    glance: [{ icon: "sparkles", label: "For", value: "Birthdays, anniversaries, proposals and special occasions" }],
  },
};

export const getGroupInfo = (slug) => GROUP_INFO[slug] ?? {};
