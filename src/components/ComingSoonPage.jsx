import React from "react";
import PageHero from "./PageHero";
import AnimatedButton from "./ui/AnimatedButton";

/**
 * Temporary page for sections whose content is still being written (FAQ,
 * Honeymoon & Family, Reviews). Uses the shared plain hero, then points
 * visitors to the team until the real content is added. `image`: the hero photo.
 */
export default function ComingSoonPage({
  title,
  description,
  image,
}) {
  return (
    <div className="min-h-screen bg-[#021732] pb-24 text-white selection:bg-[#D4A574]/30 selection:text-white">
      <PageHero size="medium" title={title} description={description} image={image} plain />

      <section className="px-6 pt-12 pb-16 sm:pb-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="h-px w-20 bg-[#D4A574]" aria-hidden="true" />
          <p className="zt-desc-title mt-8 text-white">
            This page is coming soon.
          </p>
          <p className="zt-desc mt-4 max-w-xl">
            In the meantime, our team in Kigali is happy to answer your
            questions.
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center sm:w-auto">
            <AnimatedButton
              to="/get-in-touch"
              className="w-full sm:w-auto gap-2 rounded-xl px-8 py-3.5 text-[15px] font-bold tracking-wide"
            >
              Get in Touch
            </AnimatedButton>
          </div>
        </div>
      </section>
    </div>
  );
}
