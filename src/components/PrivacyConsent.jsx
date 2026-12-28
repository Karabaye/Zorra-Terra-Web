import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStoredConsent, initConsentMode, setStoredConsent } from "../utilities/analytics";
import AnimatedButton from "./ui/AnimatedButton";
import "./PrivacyConsent.css";

export default function PrivacyConsent({ ready = true }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    initConsentMode();
  }, []);

  useEffect(() => {
    if (!ready || getStoredConsent()) return undefined;
    const timer = window.setTimeout(() => setOpen(true), 600);
    return () => window.clearTimeout(timer);
  }, [ready]);

  // The footer's "Cookie settings" link reopens the card.
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-cookie-settings", handleOpen);
    return () => window.removeEventListener("open-cookie-settings", handleOpen);
  }, []);

  const save = useCallback((allowAnalytics) => {
    setStoredConsent(allowAnalytics);
    setOpen(false);
  }, []);

  if (!open) return null;

  return (
    <div className="cookieOverlay">
      <div className="cookieCard cookieCompactCard" role="dialog" aria-labelledby="cookieHeading">
        <p className="cookieDescription" id="cookieHeading">
          We use cookies that are essential for our site to work. Please visit our{" "}
          <Link to="/privacy-policy" onClick={() => setOpen(false)}>
            cookie policy
          </Link>{" "}
          for more information. To accept all cookies click{" "}
          <span className="cookieKeep">“Accept &amp; close”</span>.
        </p>

        <div className="buttonContainer">
          <AnimatedButton
            className="acceptButton"
            showArrow={false}
            onClick={() => save(true)}
          >
            Accept &amp; close
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}
