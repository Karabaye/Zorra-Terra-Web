import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion as Motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import "./Header.css";

const LOGO = "/assets/images/zoravia-logo.png";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/tours", label: "Tours" },
  { to: "/group-trips", label: "Group Trips" },
  { to: "/gallery", label: "Gallery" },
  { to: "/get-in-touch", label: "Get in Touch" },
];

// Pages without a hero: the navbar is solid from the start and takes up space.
const SOLID_NAV_ROUTES = ["/get-in-touch", "/booking"];

const HOME_HERO = {
  headline: "EVERY JOURNEY TELLS A STORY",
  subline: "Let Us Help You Create Yours",
};

// Scroll distance (px) over which the navbar fades from transparent to navy.
const FADE = [0, 380];

export default function Header({ onMenuOpenChange }) {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const isHome = path === "/";
  const isSolid = SOLID_NAV_ROUTES.includes(path);
  const [menuState, setMenuState] = useState({ path: null, open: false });
  const open = menuState.path === pathname && menuState.open;
  const [navHidden, setNavHidden] = useState(false);
  const navRef = useRef(null);
  const previousScrollY = useRef(0);

  const { scrollY } = useScroll();
  const background = useTransform(scrollY, FADE, ["rgba(2, 23, 50, 0)", "rgba(2, 23, 50, 0.97)"]);
  const border = useTransform(scrollY, FADE, ["rgba(212, 165, 116, 0)", "rgba(212, 165, 116, 0.22)"]);
  const shadow = useTransform(scrollY, FADE, [
    "0px 10px 30px rgba(0, 0, 0, 0)",
    "0px 10px 30px rgba(0, 0, 0, 0.35)",
  ]);
  const padding = useTransform(scrollY, FADE, [30, 12]);
  const logoScale = useTransform(scrollY, FADE, [1, 0.84]);
  const videoY = useTransform(scrollY, [0, 800], [0, 300]);

  useEffect(() => {
    previousScrollY.current = window.scrollY;
    setNavHidden(false);
  }, [pathname]);

  useEffect(() => {
    onMenuOpenChange(open);
  }, [open, onMenuOpenChange]);

  useEffect(() => {
    previousScrollY.current = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 0) {
        previousScrollY.current = currentY;
        setNavHidden(false);
        return;
      }
      if (Math.abs(currentY - previousScrollY.current) < 8) return;

      const scrollingDown = currentY > previousScrollY.current;
      previousScrollY.current = currentY;
      const active = document.activeElement;
      const keyboardFocus = navRef.current?.contains(active) && active.matches(":focus-visible");
      if (open || keyboardFocus) {
        setNavHidden(false);
        return;
      }
      setNavHidden(scrollingDown);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const closeMenu = () => setMenuState({ path: pathname, open: false });

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    const onKeyDown = (event) =>
      event.key === "Escape" &&
      setMenuState({ path: pathname, open: false });
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, pathname]);

  return (
    <>
      <Motion.nav
        ref={navRef}
        className={`zt-nav${navHidden && !open ? " is-hidden" : ""}`}
        onFocusCapture={(event) => {
          if (event.target.matches(":focus-visible")) setNavHidden(false);
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          backgroundColor: isSolid ? "rgba(2, 23, 50, 0.97)" : background,
          borderBottomColor: isSolid ? "rgba(212, 165, 116, 0.22)" : border,
          boxShadow: isSolid ? "0px 10px 30px rgba(0, 0, 0, 0.35)" : shadow,
          paddingTop: isSolid ? 12 : padding,
          paddingBottom: isSolid ? 12 : padding,
        }}
      >
        <div className="zt-nav__inner">
          <Link to="/" className="zt-nav__logo" aria-label="Zoravia Terra Journeys, home">
            <Motion.img
              src={LOGO}
              alt="Zoravia Terra Journeys"
              style={{ scale: isSolid ? 0.84 : logoScale }}
            />
          </Link>

          <ul className="zt-nav__links">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`zt-nav__link ${path === to ? "is-active" : ""}`}
                  aria-current={path === to ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="zt-nav__actions">
            <Link to="/booking" className="zt-nav__cta">
              Book Now
            </Link>
            <Motion.button
              type="button"
              onClick={() => setMenuState({ path: pathname, open: !open })}
              className="zt-nav__burger"
              whileTap={{ scale: 0.92 }}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation-sidebar"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Motion.button>
          </div>
        </div>
      </Motion.nav>

      <AnimatePresence>
        {open && <MobileMenu path={path} onClose={closeMenu} />}
      </AnimatePresence>

      {isHome && (
        <header className="zt-hero">
          <Motion.div className="zt-hero__media zt-hero__media--parallax" style={{ y: videoY }}>
            <video
              className="zt-hero__video"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/assets/gallery/13.jpg"
            >
              <source src="/assets/videos/hero2.mp4" type="video/mp4" />
            </video>
          </Motion.div>
          <div className="zt-hero__shade" aria-hidden="true" />
          <div className="zt-hero__inner">
            <h1 className="zt-hero__title zt-rise" style={{ "--d": 0 }}>
              {HOME_HERO.headline}
            </h1>
            <p className="zt-hero__sub zt-rise" style={{ "--d": 1 }}>
              {HOME_HERO.subline}
            </p>
          </div>
        </header>
      )}

      {isSolid && <div className="pt-16 md:pt-[76px]" />}
    </>
  );
}

function MobileMenu({ path, onClose }) {
  return (
    <Motion.div
      className="fixed inset-0 z-[60] lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.1 }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)" }}
        onClick={onClose}
      />
      <Motion.div
        id="mobile-navigation-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 26, stiffness: 240 }}
        className="absolute right-0 top-0 h-full w-[85%] max-w-[320px] flex flex-col"
        style={{
          background: "linear-gradient(160deg, #061220 0%, #020c18 60%, #010a14 100%)",
          borderLeft: "0.5px solid rgba(255,255,255,0.07)",
          boxShadow: "-24px 0 60px rgba(0,0,0,0.6)",
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-5"
          style={{ borderBottom: "0.5px solid rgba(255,255,255,0.07)" }}
        >
          <Link to="/" onClick={onClose}>
            <img src={LOGO} alt="Zoravia Terra Journeys" className="h-9 w-auto object-contain rounded-lg" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex items-center justify-center transition-all duration-200"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "0.5px solid rgba(255,255,255,0.13)",
              background: "rgba(255,255,255,0.03)",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3.5 pt-3 pb-2 flex flex-col gap-0.5">
          {NAV_LINKS.map(({ to, label }) => {
            const active = path === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className="flex items-center justify-between px-3.5 py-[13px] rounded-[10px] text-[13px] uppercase transition-all duration-200"
                style={{
                  fontFamily: "var(--body-font)",
                  letterSpacing: "0.14em",
                  color: active ? "#D4A574" : "rgba(247,241,232,0.7)",
                  background: active ? "rgba(212,165,116,0.09)" : "none",
                  border: `0.5px solid ${active ? "rgba(212,165,116,0.18)" : "transparent"}`,
                }}
              >
                <span>{label}</span>
                {active ? (
                  <span
                    style={{ width: 6, height: 6, borderRadius: "50%", background: "#D4A574", opacity: 0.9 }}
                  />
                ) : (
                  <ArrowRight size={14} style={{ opacity: 0.22, color: "rgba(255,255,255,0.8)" }} />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-3.5 py-4" style={{ borderTop: "0.5px solid rgba(255,255,255,0.06)" }}>
          <Link
            to="/booking"
            onClick={onClose}
            className="ab-btn ab-btn--primary w-full gap-2.5 py-[15px] rounded-[11px] text-[12px] font-bold uppercase tracking-[0.12em]"
          >
            <span className="ab-label">Book Your Journey</span>
            <span className="ab-arrow" aria-hidden="true">
              <ArrowUpRight className="ab-a1" />
              <ArrowUpRight className="ab-a2" />
            </span>
          </Link>
        </div>
      </Motion.div>
    </Motion.div>
  );
}
