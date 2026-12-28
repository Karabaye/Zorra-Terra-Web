/**
 * Hero photos for each page (used by components/PageHero.jsx).
 *
 *  - src:            original photo in /public
 *  - position:       which part of the photo to keep on wide screens (CSS object-position)
 *  - mobilePosition: same for phones and tablets, where only part of the photo shows
 *  - overlay:        how much of the navy overlay covers the middle of the photo, 0–1
 *                    (default 0.12). Use a little more for bright photos so the text stays
 *                    readable; the top and bottom are always a bit darker.
 *
 * Photos are chosen so the hero text sits on open ground or sky, not on an animal,
 * at every screen size. After changing a photo, run `npm run hero:images`.
 * The Gallery hero uses a photo from the gallery folder instead (see pages/Gallery.jsx).
 */
export const heroImages = {
  // Hills over the Akagera plains – no animals behind the text
  about: {
    src: "/assets/Akagera/24.jpg",
    position: "50% 50%",
    mobilePosition: "35% 50%",
    overlay: 0.15,
  },
  // Two lions at the far left and right, open grass in the middle
  tours: {
    src: "/assets/Akagera/40.jpg",
    position: "50% 50%",
    mobilePosition: "50% 50%",
    overlay: 0.26,
  },
  // Friends together on a safari vehicle (owner's photo); a little more overlay for the text
  "group-trips": {
    src: "/assets/images/group-trips-hero.jpg",
    position: "50% 40%",
    mobilePosition: "58% 45%",
    overlay: 0.42,
  },
  // Mount Sabyinyo behind the woven gorilla at Kinigi, Musanze (owner's photo)
  "honeymoon-family": {
    src: "/assets/images/honeymoon-family-hero.jpg",
    position: "50% 45%",
    mobilePosition: "56% 50%",
    overlay: 0.38,
  },
  // A dirt road winding through the plains – "Begin your journey"
  booking: {
    src: "/assets/Akagera/25.jpg",
    position: "50% 55%",
    mobilePosition: "60% 50%",
    overlay: 0.24,
  },
  // Akagera hills and plains. Wide screens show the top of the photo (the two rhinos
  // stay below the hero); on phones the rhinos stand either side of the title.
  // Open plains with a few animals far away: calm space behind the title
  "privacy-policy": {
    src: "/assets/Akagera/20.jpg",
    position: "50% 40%",
    mobilePosition: "50% 45%",
    overlay: 0.3,
  },
  faq: {
    src: "/assets/Akagera/26.jpg",
    position: "50% 0%",
    mobilePosition: "50% 50%",
    overlay: 0.3,
  },
};
