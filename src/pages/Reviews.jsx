import React from "react";
import ComingSoonPage from "../components/ComingSoonPage";
import { galleryHeroImage } from "../components/gallery/galleryImageSources";

// Placeholder until the reviews content arrives.
export default function Reviews() {
  return (
    <ComingSoonPage
      title="Traveller Reviews"
      image={galleryHeroImage("akagera-lion-golden-plains", { position: "50% 0%", overlay: 0.32 })}
      trackingLocation="reviews_page"
    />
  );
}
