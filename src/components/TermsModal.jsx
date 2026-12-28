import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, FileText, Mail, Phone } from "lucide-react";
import AnimatedButton from "./ui/AnimatedButton";
import Dialog, { DialogBody, DialogFooter, DialogNote } from "./ui/Dialog";
import { TERMS_CONTACT, TERMS_OVERVIEW, TERMS_SECTIONS } from "../utilities/termsContent";
import "./TermsModal.css";

/*
  Terms & Conditions popup, built on the site’s Dialog.
  - Shows the same wording as /terms-and-conditions (utilities/termsContent.js).
  - "I agree" unlocks once the reader reaches the end. If the terms fit without
    scrolling, it is unlocked straight away. A gold line under the title shows reading progress.

  Props:
   - open, onClose
   - onAgree: called on "I agree". Without it, the footer shows a single Close button.
*/
export default function TermsModal({ open, onClose, onAgree }) {
  const bodyRef = useRef(null);
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title="Terms & Conditions"
      icon={<FileText size={20} />}
      closeLabel="Close terms"
      initialFocusRef={bodyRef}
    >
      <TermsContent bodyRef={bodyRef} onClose={onClose} onAgree={onAgree} />
    </Dialog>
  );
}

const END_SLACK_PX = 8; // "reached the end" allows a few pixels of rounding

// Mounted each time the popup opens, so reading progress starts fresh.
function TermsContent({ bodyRef, onClose, onAgree }) {
  const [progress, setProgress] = useState(0);
  const [hasRead, setHasRead] = useState(false);

  const measure = useCallback(() => {
    const el = bodyRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    const atEnd = max <= END_SLACK_PX || el.scrollTop >= max - END_SLACK_PX;
    setProgress(max <= END_SLACK_PX ? 1 : Math.min(1, el.scrollTop / max));
    if (atEnd) setHasRead(true);
  }, [bodyRef]);

  // Measure on open and whenever the window size changes the scroll length.
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return undefined;
    if (typeof ResizeObserver === "undefined") {
      const frame = window.requestAnimationFrame(measure);
      return () => window.cancelAnimationFrame(frame);
    }
    // The observer reports once straight away, then on every size change.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [bodyRef, measure]);

  return (
    <>
      <div className="tm-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <DialogBody
        ref={bodyRef}
        className="tm-body"
        tabIndex={0}
        role="region"
        aria-label="Terms and conditions text"
        onScroll={measure}
      >
        <section className="tm-section">
          <h3 className="tm-section__title">{TERMS_OVERVIEW.title}</h3>
          <p className="tm-text">{TERMS_OVERVIEW.text}</p>
        </section>

        {TERMS_SECTIONS.map((section) => (
          <section key={section.id} className="tm-section">
            <h3 className="tm-section__title">{section.title}</h3>
            {section.items ? (
              <ul className="tm-list">
                {section.items.map((item) => (
                  <li key={item.label} className="tm-text">
                    <strong>{item.label}:</strong> {item.text}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="tm-text">{section.text}</p>
            )}
            {section.id === "contact" ? (
              <div className="tm-contact">
                <a href={`mailto:${TERMS_CONTACT.email}`}>
                  <Mail size={16} aria-hidden="true" />
                  {TERMS_CONTACT.email}
                </a>
                <a href={`tel:${TERMS_CONTACT.phone.replace(/\s+/g, "")}`}>
                  <Phone size={16} aria-hidden="true" />
                  {TERMS_CONTACT.phone}
                </a>
              </div>
            ) : null}
          </section>
        ))}
      </DialogBody>

      {onAgree ? (
        <DialogFooter>
          <DialogNote aria-live="polite">
            {hasRead ? (
              <>
                <Check size={15} aria-hidden="true" /> You&rsquo;ve read the terms.
              </>
            ) : (
              "Read to the end to accept."
            )}
          </DialogNote>
          <div className="dlg-actions">
            <AnimatedButton variant="outline" showArrow={false} onClick={onClose} className="dlg-btn">
              Cancel
            </AnimatedButton>
            <AnimatedButton
              variant="primary"
              showArrow={false}
              disabled={!hasRead}
              onClick={onAgree}
              className="dlg-btn"
            >
              I agree
            </AnimatedButton>
          </div>
        </DialogFooter>
      ) : (
        <DialogFooter className="dlg-footer--end">
          <div className="dlg-actions">
            <AnimatedButton variant="outline" showArrow={false} onClick={onClose} className="dlg-btn">
              Close
            </AnimatedButton>
          </div>
        </DialogFooter>
      )}
    </>
  );
}
