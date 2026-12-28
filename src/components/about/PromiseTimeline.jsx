import React, { useRef } from "react";
import {
  motion as Motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import AnimatedButton from "../ui/AnimatedButton";

/**
 * "With You, Every Step of the Way" on the About page.
 *
 * The same editorial composition as Our Story: on desktop and tablet the heading and gold rule
 * sit in a narrow left column (with the forest-road photo beneath them), and the owner's
 * intro, the four promises and "Start Your Journey" fill the wider right column. Phones stack the
 * two, heading first.
 *
 * The promises run down a gold rail that draws itself as the list scrolls through the screen;
 * each one pops its dot and slides its title and text up from behind a mask. With "reduce motion"
 * switched on everything is shown in place, with no movement.
 */

const EASE = [0.22, 1, 0.36, 1];
const clamp = (v) => Math.min(1, Math.max(0, v));
const reveal = (still, i = 0) => ({
  initial: still ? false : { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay: i * 0.08, ease: EASE },
});

export default function PromiseTimeline({
  title,
  intro,
  items,
  button,
  photo,
}) {
  const listRef = useRef(null);
  const still = useReducedMotion();
  // The gold line draws downwards as the promises pass through the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 85%", "end 65%"],
  });
  const lineScale = useTransform(scrollYProgress, (p) => (still ? 1 : clamp(p)));

  return (
    <section className="ab-pr" aria-labelledby="ab-promise">
      <div className="ab-pr__inner">
        <div className="ab-pr__head">
          <Motion.h2 id="ab-promise" className="ab-pr__title" {...reveal(still)}>
            {title}
          </Motion.h2>
          <Motion.span
            className="ab-pr__rule"
            aria-hidden="true"
            {...reveal(still, 1)}
          />
          <Motion.div
            className="ab-pr__photo"
            initial={still ? false : { opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <img
              {...photo.props}
              sizes="(min-width: 900px) 34vw, 100vw"
              alt={photo.alt}
              style={{ objectPosition: photo.position }}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </Motion.div>
        </div>

        <div className="ab-pr__body">
          <Motion.p className="ab-desc ab-pr__intro" {...reveal(still, 1)}>
            {intro}
          </Motion.p>

          <div ref={listRef} className="ab-pr__rail">
            <span className="ab-pr__line" aria-hidden="true">
              <Motion.span className="ab-pr__fill" style={{ scaleY: lineScale }} />
            </span>
            <ol className="ab-pr__items">
              {items.map((item) => (
                <Promise key={item.title} item={item} still={still} />
              ))}
            </ol>
          </div>

          <div className="ab-pr__end">
            <AnimatedButton
              to="/booking"
              variant="outline"
              className="gap-2 rounded-xl border px-8 py-3.5 text-[15px] font-bold tracking-wide"
            >
              {button}
            </AnimatedButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The words start hidden behind their mask, so the browser sees none of them on screen and would
   never report them as "scrolled into view". The row is what gets watched; the dot and the words
   follow it through these variants. */
const POP = { hidden: { scale: 0 }, shown: { scale: 1 } };
const SLIDE_UP = { hidden: { y: "105%" }, shown: { y: "0%" } };

/** One promise: its dot pops, then the title and text slide up from behind their masks. */
function Promise({ item, still }) {
  return (
    <Motion.li
      className="ab-pr__item"
      initial={still ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "-70px" }}
    >
      <Motion.span
        className="ab-pr__dot"
        aria-hidden="true"
        variants={POP}
        transition={{ duration: 0.5, ease: EASE }}
      />
      <div className="ab-pr__itemBody">
        <span className="ab-pr__mask">
          <Motion.h3
            variants={SLIDE_UP}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          >
            {item.title}
          </Motion.h3>
        </span>
        <span className="ab-pr__mask">
          <Motion.p
            variants={SLIDE_UP}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          >
            {item.text}
          </Motion.p>
        </span>
      </div>
    </Motion.li>
  );
}
