import React from "react";
import { motion as Motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Heading whose words fade in from a soft blur, one after another, when it
 * scrolls into view (adapted from React Bits "Blur Text").
 * The words stay real text (one copy only), so copying and screen readers get the plain sentence.
 */
export default function BlurText({
  text,
  as = "h2",
  id,
  className = "",
  stagger = 0.08,
  ...rest
}) {
  const words = text.split(" ");
  return (
    <Heading as={as} id={id} className={className} {...rest}>
      {words.map((word, i) => (
        <React.Fragment key={i}>
          <Motion.span
            className="inline-block"
            initial={{ opacity: 0, filter: "blur(10px)", y: -10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: i * stagger, ease: EASE }}
          >
            {word}
          </Motion.span>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Heading>
  );
}

// Renders the requested heading element (h1–h6, p…).
function Heading({ as, children, ...props }) {
  return React.createElement(as, props, children);
}
