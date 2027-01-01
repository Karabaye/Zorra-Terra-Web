import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "framer-motion";
import { Compass, Leaf, UsersRound } from "lucide-react";
import PageHero from "../components/PageHero";
import AnimatedButton from "../components/ui/AnimatedButton";
import PromiseTimeline from "../components/about/PromiseTimeline";
import { groupPhotoProps } from "../components/group/groupPhotos";
import {
  ABOUT_BEYOND,
  ABOUT_FOUNDER,
  ABOUT_HEADLINE,
  ABOUT_PHILOSOPHY,
  ABOUT_PROMISE,
  ABOUT_STORY,
} from "../utilities/aboutContent";
import "../components/about/About.css";

/*
  About (/about). The owner’s text is unchanged (utilities/aboutContent.js); only the layout is new.
  Hero "Travel that feels personal." → Our Story (editorial two columns: the label, heading and gold
  rule on the left, the story and an "Explore Our Tours" button on the right; stacked on phones) → Our Philosophy (statement + three traveller photos) → Beyond Traveling (full-width photo
  under navy, three points side by side) → With You, Every Step of the Way (the same editorial
  two columns, with the four promises down a gold rail) → the founder’s message. (The footer carries the closing call to action.)
*/

const BTN = "gap-2 rounded-xl px-8 py-3.5 text-[15px] font-bold tracking-wide";
const EASE = [0.22, 1, 0.36, 1];
const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay: i * 0.1, ease: EASE },
});
const photoIn = {
  initial: { opacity: 0, scale: 1.06 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 1.2, ease: EASE },
};

// Photos: our own gallery and owner-supplied pictures
const srcSet = (base, widths) =>
  widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ");
const PHOTOS = {
  travellers: [
    {
      src: "/assets/honeymoon/lodge-fire-pit-800.webp",
      srcSet: srcSet("/assets/honeymoon/lodge-fire-pit", [480, 800]),
      width: 1200,
      height: 1600,
      position: "50% 60%",
    },
    {
      src: "/assets/about/philosophy-connection-1066.webp",
      srcSet: srcSet("/assets/about/philosophy-connection", [480, 800, 1066]),
      width: 1066,
      height: 1600,
      position: "50% 100%",
    },
    {
      src: "/assets/about/nyungwe-canopy-woman-1080.webp",
      srcSet: srcSet("/assets/about/nyungwe-canopy-woman", [480, 800, 1080]),
      width: 1080,
      height: 1621,
      position: "50% 55%",
    },
  ],
  beyond: {
    ...groupPhotoProps({ gallery: "musanze-volcano-view" }, "100vw"),
    position: "50% 50%",
  },
  promise: {
    props: {
      src: "/assets/about/nyungwe-forest-hills-1080.webp",
      srcSet: srcSet("/assets/about/nyungwe-forest-hills", [480, 800, 1080]),
      width: 1080,
      height: 720,
      sizes: "(min-width: 1024px) 30vw, 80vw",
    },
    position: "50% 50%",
    alt: "Forest hills seen between dark trees, with blue sky at the top.",
  },
  founder: {
    src: "/assets/about/founder-1200.webp",
    srcSet: srcSet("/assets/about/founder", [480, 800, 1200]),
    width: 2455,
    height: 3273,
    position: "62% 38%",
  },
};
const BEYOND_ICONS = [UsersRound, Compass, Leaf];

function Photo({ photo, sizes, alt = "", className }) {
  const { position, ...props } = photo;
  return (
    <Motion.img
      {...props}
      sizes={props.sizes ?? sizes}
      alt={alt}
      className={className}
      style={{ objectPosition: position }}
      loading="lazy"
      decoding="async"
      {...photoIn}
    />
  );
}

export default function About() {
  const founderRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: founderRef,
    offset: ["start end", "end start"],
  });
  const founderY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const beyondRef = useRef(null);
  const { scrollYProgress: beyondProgress } = useScroll({
    target: beyondRef,
    offset: ["start end", "end start"],
  });
  const beyondY = useTransform(beyondProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div className="ab">
      <PageHero size="medium" title={ABOUT_HEADLINE} image="about" plain />

      {/* 1. Our Story: editorial two-column – the heading on the left, the story on the right */}
      <section className="ab-story" aria-labelledby="ab-story">
        <div className="ab-story__inner">
          <div className="ab-story__head">
            <Motion.h2 id="ab-story" className="ab-story__title" {...reveal()}>
              {ABOUT_STORY.title}
            </Motion.h2>
            <Motion.span
              className="ab-story__rule"
              aria-hidden="true"
              {...reveal(1)}
            />
          </div>

          <div className="ab-story__text">
            {ABOUT_STORY.paragraphs.map((p, i) => (
              <Motion.p key={p} className="ab-desc ab-story__p" {...reveal(i + 1)}>
                {p}
              </Motion.p>
            ))}
            <Motion.p className="ab-story__last" {...reveal(4)}>
              {ABOUT_STORY.closing}
            </Motion.p>
            <Motion.div className="ab-story__cta" {...reveal(5)}>
              <AnimatedButton
                to="/tours"
                variant="outline"
                className={`${BTN} border`}
              >
                Explore Our Tours
              </AnimatedButton>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* 2. Our Philosophy */}
      <section className="ab-philo" aria-labelledby="ab-philo">
        <Motion.h2 id="ab-philo" className="ab-h2" {...reveal()}>
          {ABOUT_PHILOSOPHY.title}
        </Motion.h2>
        <Motion.p className="ab-desc ab-statement" {...reveal(1)}>
          {ABOUT_PHILOSOPHY.intro}
        </Motion.p>
        <ul className="ab-cards">
          {ABOUT_PHILOSOPHY.travellers.map((line, i) => (
            <Motion.li key={line} className="ab-card" {...reveal(i)}>
              <Photo
                photo={PHOTOS.travellers[i]}
                sizes="(min-width: 900px) 380px, 100vw"
                alt={
                  i === 1
                    ? "A group of travellers together on the canopy walkway"
                    : i === 2
                      ? "A woman in a brown jacket standing on the Nyungwe canopy walkway"
                      : ""
                }
              />
              <p className="ab-card__text">{line}</p>
            </Motion.li>
          ))}
        </ul>
      </section>

      {/* 3. Beyond Traveling */}
      <section
        className="ab-beyond"
        aria-labelledby="ab-beyond"
        ref={beyondRef}
      >
        <Motion.div
          className="ab-beyond__bg"
          style={{ y: beyondY }}
          aria-hidden="true"
        >
          <Photo photo={PHOTOS.beyond} />
        </Motion.div>
        <div className="ab-beyond__inner">
          <Motion.h2 id="ab-beyond" className="ab-h2" {...reveal()}>
            {ABOUT_BEYOND.title}
          </Motion.h2>
          <span className="ab-rule ab-rule--center" aria-hidden="true" />
          <div className="ab-beyond__intro">
            {ABOUT_BEYOND.paragraphs.map((text, i) => (
              <Motion.p
                key={text}
                className="ab-desc ab-beyond__paragraph"
                {...reveal(i + 1)}
              >
                {text}
              </Motion.p>
            ))}
          </div>
          <ul className="ab-points">
            {ABOUT_BEYOND.points.map((text, i) => {
              const Icon = BEYOND_ICONS[i];
              return (
                <Motion.li key={text} {...reveal(i + 2)}>
                  <span className="ab-points__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span>{text}</span>
                </Motion.li>
              );
            })}
          </ul>
          <Motion.div className="ab-beyond__cta" {...reveal(5)}>
            <p>{ABOUT_BEYOND.cta}</p>
            <AnimatedButton
              to="/tours"
              className={`${BTN} border`}
            >
              Explore Our Experiences
            </AnimatedButton>
          </Motion.div>
        </div>
      </section>

      {/* 4. With You, Every Step of the Way: editorial two-column + the promise rail */}
      <PromiseTimeline
        title={ABOUT_PROMISE.title}
        intro={ABOUT_PROMISE.intro}
        items={ABOUT_PROMISE.items}
        button={ABOUT_PROMISE.button}
        photo={PHOTOS.promise}
      />

      {/* 5. The founder’s message */}
      <section
        className="ab-founder"
        aria-labelledby="ab-founder"
        ref={founderRef}
      >
        <div className="ab-founder__media">
          <Motion.div className="ab-founder__frame" style={{ y: founderY }}>
            <Photo
              photo={PHOTOS.founder}
              sizes="(min-width: 900px) 45vw, 100vw"
              alt="Consolee Tuyishimire, Founder"
            />
          </Motion.div>
        </div>
        <div className="ab-founder__text">
          <Motion.h2
            id="ab-founder"
            className="ab-founder__title"
            {...reveal()}
          >
            {ABOUT_FOUNDER.label}
          </Motion.h2>
          <span className="ab-quote" aria-hidden="true">
            &ldquo;
          </span>
          {ABOUT_FOUNDER.paragraphs.map((lines, i) => (
            <Motion.p
              key={lines[0]}
              className="ab-desc ab-founder__p"
              {...reveal(i + 1)}
            >
              {lines.map((line, j) => (
                <React.Fragment key={line}>
                  {j > 0 ? <br /> : null}
                  {line}
                </React.Fragment>
              ))}
            </Motion.p>
          ))}
          <Motion.div className="ab-sign" {...reveal(3)}>
            <p className="ab-sign__name">{ABOUT_FOUNDER.name}</p>
            <p className="ab-sign__role">{ABOUT_FOUNDER.role}</p>
          </Motion.div>
        </div>
      </section>
    </div>
  );
}
