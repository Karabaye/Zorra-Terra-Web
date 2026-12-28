import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import "./Dialog.css";

/*
  The site’s one popup, laid out like the owner’s reference dialog: a header bar
  (icon, title, close X), a body that scrolls on its own, and a footer with a short
  note on the left and the buttons on the right. Navy, gold and Georgia.
  Used by the Terms popup (TermsModal).

  <Dialog> props:
   - open, onClose
   - title, icon (optional element shown before the title)
   - size: "md" (520px wide) or "lg" (680px wide)
   - closeOnOverlay: a click on the dimmed page closes it (default true)
   - closeLabel: what screen readers hear for the X
   - initialFocusRef: what gets focus on open (default: the popup itself)
   - children: usually <DialogBody> then <DialogFooter>
  While open: page scroll pauses, Tab stays inside, Escape closes, focus goes back on close.
*/
export default function Dialog({ open, ...props }) {
  return (
    <AnimatePresence>{open ? <DialogPanel key="dialog" {...props} /> : null}</AnimatePresence>
  );
}

const EASE = [0.22, 1, 0.36, 1];

function DialogPanel({
  onClose,
  title,
  icon = null,
  size = "md",
  panelClassName = "",
  closeOnOverlay = true,
  closeLabel = "Close",
  initialFocusRef,
  children,
}) {
  const titleId = useId();
  const panelRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Pause page scroll, move focus in, and put focus back where it was on close.
  useEffect(() => {
    const root = document.documentElement;
    const { body } = document;
    const previousFocus = document.activeElement;
    const saved = { overflow: root.style.overflow, paddingRight: body.style.paddingRight };
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    (initialFocusRef?.current ?? panelRef.current)?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = saved.overflow;
      body.style.paddingRight = saved.paddingRight;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [initialFocusRef]);

  // Escape closes; Tab and Shift+Tab stay inside the popup.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = [
        ...panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const index = focusable.indexOf(document.activeElement);
      if (e.shiftKey && index <= 0) {
        e.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!e.shiftKey && index === focusable.length - 1) {
        e.preventDefault();
        focusable[0].focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const motionProps = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 18, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 10, scale: 0.98 },
      };

  return createPortal(
    <div className="dlg-root">
      <Motion.div
        className="dlg-overlay"
        aria-hidden="true"
        onClick={closeOnOverlay ? onClose : undefined}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      />

      <Motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`dlg-panel dlg-panel--${size} ${panelClassName}`.trim()}
        {...motionProps}
        transition={{ duration: 0.35, ease: EASE }}
      >
        <header className="dlg-header">
          <div className="dlg-heading">
            {icon ? (
              <span className="dlg-icon" aria-hidden="true">
                {icon}
              </span>
            ) : null}
            <h2 id={titleId} className="dlg-title">
              {title}
            </h2>
          </div>
          <button type="button" className="dlg-close" onClick={onClose} aria-label={closeLabel}>
            <X size={18} aria-hidden="true" />
          </button>
        </header>
        {children}
      </Motion.div>
    </div>,
    document.body,
  );
}

/** The part of the popup that scrolls. Accepts a ref (React 19). */
export function DialogBody({ className = "", ...props }) {
  return <div className={`dlg-body ${className}`.trim()} {...props} />;
}

/** The bottom bar: a short note (DialogNote) on the left, buttons (in .dlg-actions) on the right. */
export function DialogFooter({ className = "", ...props }) {
  return <div className={`dlg-footer ${className}`.trim()} {...props} />;
}

export function DialogNote({ className = "", ...props }) {
  return <p className={`dlg-note ${className}`.trim()} {...props} />;
}
