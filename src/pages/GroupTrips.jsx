import React from "react";
import { motion as Motion } from "framer-motion";
import PageHero from "../components/PageHero";
import GroupCoverflow from "../components/group/GroupCoverflow";
import GroupTile from "../components/group/GroupTile";
import UpcomingAdventures from "../components/group/UpcomingAdventures";
import { FactIcon, GroupSteps, Highlight } from "../components/group/GroupParts";
import {
  GROUP_EXPERIENCES,
  GROUP_EXTRAS,
  GROUP_FACTS,
  GROUP_HERO,
  GROUP_INTRO,
  GROUP_STEPS_TITLE,
} from "../utilities/groupTrips";

/*
  Group Trips (/group-trips): hero → the brief’s intro (statement + group-size figures) →
  "Your Group Experiences" (3D cover-flow of 1–10) → large tiles for 11–14 →
  Upcoming Group Adventures (flyers carousel) → How to Book.
  Every experience opens its own page (/group-trips/<slug>). Text: utilities/groupTrips.js.
*/

const SIZE_FACTS = GROUP_FACTS.filter((f) => f.figure);
const DATE_FACT = GROUP_FACTS.find((f) => f.icon === "calendar");

const reveal = (i = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
});

export default function GroupTrips() {
  return (
    <div className="gt">
      <PageHero size="medium" title={GROUP_HERO.title} image="group-trips" plain />

      {/* The brief’s intro: a statement, the two group sizes as big figures, then the dates */}
      <section className="gt-intro" aria-label="About group trips">
        <Motion.span className="gt-intro__mark" aria-hidden="true" {...reveal()} />
        <Motion.p className="gt-intro__lead" {...reveal()}>
          {GROUP_INTRO}
        </Motion.p>
        <div className="gt-stats">
          {SIZE_FACTS.map((fact, i) => (
            <Motion.div key={fact.icon} className="gt-stat" {...reveal(i + 1)}>
              <span className="gt-stat__icon" aria-hidden="true">
                <FactIcon name={fact.icon} size={18} />
              </span>
              <span className="gt-stat__num" aria-hidden="true">
                {fact.figure}
              </span>
              <p>{fact.text}</p>
            </Motion.div>
          ))}
        </div>
        <Motion.p className="gt-intro__note" {...reveal(3)}>
          <span className="gt-intro__note-icon" aria-hidden="true">
            <FactIcon name="calendar" size={18} />
          </span>
          <span>
            <Highlight text={DATE_FACT.text} strong={DATE_FACT.strong} />
          </span>
        </Motion.p>
      </section>

      {/* Experiences 1–10 */}
      <section className="gt-experiences" aria-labelledby="gt-experiences">
        <h2 id="gt-experiences" className="gt-h2">
          Your Group Experiences
        </h2>
        <GroupCoverflow items={GROUP_EXPERIENCES} />
      </section>

      {/* Experiences 11–14 */}
      <section className="gt-section" aria-label="More group experiences">
        <div className="gt-tiles">
          {GROUP_EXTRAS.map((item, i) => (
            <Motion.div key={item.slug} {...reveal(i)}>
              <GroupTile item={item} />
            </Motion.div>
          ))}
        </div>
      </section>

      {/* The owner’s flyers for upcoming trips */}
      <UpcomingAdventures />

      {/* How to Book */}
      <section className="gt-band" aria-labelledby="gt-steps">
        <div className="gt-section">
          <h2 id="gt-steps" className="gt-h2">
            {GROUP_STEPS_TITLE}
          </h2>
          <GroupSteps />
        </div>
      </section>
    </div>
  );
}
