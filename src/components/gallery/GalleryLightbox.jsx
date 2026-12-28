import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getGalleryImageProps } from "./galleryImageSources";

const SWIPE_DISTANCE = 50;
const THUMB_SIZES = "120px";

/**
 * Full-screen photo viewer with a thumbnail strip.
 * Keyboard: ← / → to move, Esc to close. Touch: swipe left / right.
 */
export default function GalleryLightbox({ images, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const stripRef = useRef(null);
  const touchStart = useRef(null);
  const [direction, setDirection] = useState(0);
  const [loadedIds, setLoadedIds] = useState(() => new Set());

  const isOpen = index !== null && images[index] !== undefined;
  const total = images.length;
  const image = isOpen ? images[index] : null;

  const goTo = useCallback(
    (next) => {
      if (!isOpen || next === index) return;
      setDirection(next > index ? 1 : -1);
      onChange(next);
    },
    [index, isOpen, onChange],
  );

  const step = useCallback(
    (delta) => {
      if (!isOpen || total < 2) return;
      setDirection(delta);
      onChange((index + delta + total) % total);
    },
    [index, isOpen, onChange, total],
  );

  const markLoaded = useCallback((id) => {
    setLoadedIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);

  // Keyboard controls + keep Tab focus inside the dialog.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const focusable = [
          ...dialogRef.current.querySelectorAll("button"),
        ].filter((el) => el.offsetParent !== null);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, step, onClose]);

  // Lock page scroll and move focus into the dialog while open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const previousFocus = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  // Keep the current thumbnail in view.
  useEffect(() => {
    if (!isOpen || !stripRef.current) return;
    const strip = stripRef.current;
    const thumb = strip.querySelector(`[data-index="${index}"]`);
    if (!thumb) return;
    const left =
      thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index, isOpen]);

  // Preload the neighbouring photos so next / previous feel instant.
  useEffect(() => {
    if (!isOpen || total < 2) return;
    [index + 1, index - 1].forEach((i) => {
      const { src, srcSet } = getGalleryImageProps(
        images[(i + total) % total],
        "100vw",
      );
      const img = new Image();
      img.sizes = "100vw";
      if (srcSet) img.srcset = srcSet;
      img.src = src;
    });
  }, [images, index, isOpen, total]);

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy))
      step(dx < 0 ? 1 : -1);
  };

  if (typeof document === "undefined") return null;

  const isLoaded = image ? loadedIds.has(image.id) : false;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[10001] flex flex-col bg-[#010f1c]/95 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Close */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close full screen view"
            className="absolute top-2 right-2 z-20 flex h-11 w-11 items-center justify-center text-white/80 hover:text-white focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none sm:top-4 sm:right-5"
          >
            <X size={26} strokeWidth={1.5} />
          </button>

          {/* Photo + edge arrows */}
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 pt-14 pb-3 sm:px-20 sm:pt-6 sm:pb-4"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {!isLoaded && (
              <span
                className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-2 border-white/20 border-t-white/80"
                role="status"
                aria-label="Loading photo"
              />
            )}

            <AnimatePresence
              mode="popLayout"
              initial={false}
              custom={direction}
            >
              <Motion.figure
                key={image.id}
                custom={direction}
                variants={{
                  enter: (d) => ({ opacity: 0, x: d * 30 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d) => ({ opacity: 0, x: d * -30 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full w-full flex-col items-center justify-center"
              >
                <img
                  {...getGalleryImageProps(image, "100vw")}
                  ref={(el) => {
                    if (el?.complete && el.naturalWidth) markLoaded(image.id);
                  }}
                  onLoad={() => markLoaded(image.id)}
                  alt={image.alt}
                  draggable={false}
                  className={`h-auto max-h-[calc(100svh-14rem)] w-auto max-w-full object-contain transition-opacity duration-300 select-none sm:max-h-[calc(100svh-12rem)] ${
                    isLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              </Motion.figure>
            </AnimatePresence>

            {total > 1 && (
              <>
                <EdgeArrow
                  side="left"
                  label="Previous photo"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft
                    className="h-8 w-8 sm:h-11 sm:w-11"
                    strokeWidth={1}
                  />
                </EdgeArrow>
                <EdgeArrow
                  side="right"
                  label="Next photo"
                  onClick={() => step(1)}
                >
                  <ChevronRight
                    className="h-8 w-8 sm:h-11 sm:w-11"
                    strokeWidth={1}
                  />
                </EdgeArrow>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          {total > 1 && (
            <div
              ref={stripRef}
              className="scrollbar-hide flex shrink-0 gap-2 overflow-x-auto px-3 pt-1 pb-3 sm:gap-3 sm:px-5 sm:pb-4"
              aria-label="All photos in this category"
              role="group"
            >
              {images.map((thumb, i) => {
                const current = i === index;
                const props = getGalleryImageProps(thumb, THUMB_SIZES);
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    data-index={i}
                    onClick={() => goTo(i)}
                    aria-label={`Show photo ${i + 1} of ${total}: ${thumb.title}`}
                    aria-current={current ? "true" : undefined}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none sm:h-20 sm:w-20 ${
                      current
                        ? "opacity-100 outline-1 -outline-offset-1 outline-[#D4A574]"
                        : "opacity-40 hover:opacity-80"
                    }`}
                  >
                    <img
                      src={props.src}
                      srcSet={props.srcSet}
                      sizes={THUMB_SIZES}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </Motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Thin chevron at the far left / right edge of the screen. */
function EdgeArrow({ side, label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 z-10 flex h-20 w-10 -translate-y-1/2 items-center justify-center text-white/65 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none sm:h-24 sm:w-14 ${
        side === "left"
          ? "left-0 sm:left-2 lg:left-4"
          : "right-0 sm:right-2 lg:right-4"
      }`}
    >
      {children}
    </button>
  );
}
