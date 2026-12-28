import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Search, X } from "lucide-react";
import PageHero from "../components/PageHero";
import BlurText from "../components/faq/BlurText";
import FaqItem from "../components/faq/FaqItem";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "../utilities/faqData";

const searchTerms = (query) =>
  query.trim().toLowerCase().split(/\s+/).filter(Boolean);

/** A question matches when every search word appears in it or in its answer. */
const matches = (item, terms) => {
  const text = `${item.q} ${item.a}`.toLowerCase();
  return terms.every((term) => text.includes(term));
};

// Where a category heading should land when jumped to: below the navbar,
// and on phones also below the sticky row of category chips.
const scrollOffset = () =>
  window.matchMedia("(min-width: 1024px)").matches ? 112 : 144;
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FOCUS_RING =
  "focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021732] focus-visible:outline-none";

export default function Faq() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);
  const [activeId, setActiveId] = useState(FAQ_CATEGORIES[0].id);
  const searchRef = useRef(null);
  const chipRowRef = useRef(null);

  const terms = useMemo(() => searchTerms(query), [query]);
  const groups = useMemo(
    () =>
      FAQ_CATEGORIES.map((category) => ({
        ...category,
        items: FAQ_ITEMS.filter(
          (item) =>
            item.categoryId === category.id &&
            (!terms.length || matches(item, terms)),
        ),
      })),
    [terms],
  );
  const resultCount = groups.reduce((sum, g) => sum + g.items.length, 0);

  const onSearch = (e) => {
    const next = e.target.value;
    setQuery(next);
    const nextTerms = searchTerms(next);
    // While searching, open the best match so its highlighted answer shows.
    setOpenId(
      nextTerms.length
        ? (FAQ_ITEMS.find((item) => matches(item, nextTerms))?.id ?? null)
        : null,
    );
  };

  const clearSearch = () => {
    setQuery("");
    setOpenId(null);
    searchRef.current?.focus();
  };

  // Highlight the category being read in the sidebar / chip row.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = scrollOffset() + 40;
      let current = null;
      for (const category of FAQ_CATEGORIES) {
        const section = document.getElementById(category.id);
        if (!section) continue;
        if (!current || section.getBoundingClientRect().top <= line)
          current = category.id;
      }
      if (current) setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [terms]);

  // Phones: keep the active chip in view in the sideways-scrolling row.
  useEffect(() => {
    const row = chipRowRef.current;
    const chip = row?.querySelector(`[data-category="${activeId}"]`);
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: chip.offsetLeft - 16,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }, [activeId]);

  const goToCategory = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (!section) return;
    setActiveId(id);
    window.scrollTo({
      top:
        section.getBoundingClientRect().top + window.scrollY - scrollOffset(),
      behavior: reducedMotion() ? "auto" : "smooth",
    });
    // Move keyboard focus to the category heading without scrolling twice.
    section.querySelector("h2")?.focus({ preventScroll: true });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="faq-page bg-[#021732] text-white selection:bg-[#D4A574]/30 selection:text-white">
        <PageHero
          size="medium"
          image="faq"
          title="Frequently Asked Questions"
          description="Planning your journey to Rwanda? Find answers to some of the most common questions about our experiences, bookings, and travel arrangements."
        />

        <section className="px-4 pt-12 pb-20 sm:px-6 md:pt-16 lg:px-8 lg:pb-28">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            {/* ───── Desktop: sticky category sidebar ───── */}
            <aside className="hidden lg:block">
              <nav aria-label="FAQ categories" className="sticky top-28">
                <p className="text-[11px] font-semibold tracking-[0.3em] text-[#D4A574]/80 uppercase">
                  Categories
                </p>
                <ul className="relative mt-6 border-l border-white/12">
                  {groups.map((category) => {
                    const isActive = activeId === category.id;
                    const isEmpty = category.items.length === 0;
                    return (
                      <li key={category.id} className="relative">
                        <span
                          aria-hidden="true"
                          className={`absolute top-0 -left-px h-full w-[2px] origin-top bg-[#D4A574] transition-transform duration-500 motion-reduce:transition-none ${
                            isActive && !isEmpty ? "scale-y-100" : "scale-y-0"
                          }`}
                        />
                        {isEmpty ? (
                          <span className="block py-2.5 pl-5 text-[15px] text-white/30">
                            {category.title}
                          </span>
                        ) : (
                          <a
                            href={`#${category.id}`}
                            onClick={(e) => goToCategory(e, category.id)}
                            aria-current={isActive ? "true" : undefined}
                            className={`flex items-baseline justify-between gap-3 rounded-sm py-2.5 pl-5 text-[15px] transition-colors duration-300 ${FOCUS_RING} ${
                              isActive
                                ? "text-[#D4A574]"
                                : "text-white/60 hover:text-white"
                            }`}
                          >
                            {category.title}
                            {terms.length ? (
                              <span className="text-xs text-white/45 tabular-nums">
                                {category.items.length}
                              </span>
                            ) : null}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>

            <div className="min-w-0">
              {/* ───── Search ───── */}
              <div role="search" className="relative">
                <label htmlFor="faq-search" className="sr-only">
                  Search questions
                </label>
                <Search
                  size={18}
                  className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-[#D4A574]"
                  aria-hidden="true"
                />
                <input
                  ref={searchRef}
                  id="faq-search"
                  type="search"
                  value={query}
                  onChange={onSearch}
                  placeholder="Search questions…"
                  autoComplete="off"
                  className="h-14 w-full rounded-xl border border-white/15 bg-white/[0.04] pr-12 pl-13 text-base text-white transition-colors duration-300 placeholder:text-white/45 hover:border-white/25 focus:border-[#D4A574] focus:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A574]/40 [&::-webkit-search-cancel-button]:hidden"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className={`absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white ${FOCUS_RING}`}
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <p
                aria-live="polite"
                className="mt-3 min-h-5 text-sm text-white/55"
              >
                {terms.length && resultCount
                  ? `${resultCount} ${resultCount === 1 ? "question" : "questions"} found`
                  : ""}
              </p>

              {/* ───── Phones and tablets: category chips ───── */}
              <nav
                aria-label="FAQ categories"
                className="sticky top-[66px] z-20 -mx-4 mt-2 border-b border-white/10 bg-[#021732]/95 backdrop-blur-md sm:-mx-6 lg:hidden"
              >
                <ul
                  ref={chipRowRef}
                  className="relative flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
                >
                  {groups.map((category) => {
                    const isActive = activeId === category.id;
                    const isEmpty = category.items.length === 0;
                    return (
                      <li key={category.id} className="shrink-0">
                        <a
                          href={`#${category.id}`}
                          data-category={category.id}
                          onClick={(e) =>
                            isEmpty
                              ? e.preventDefault()
                              : goToCategory(e, category.id)
                          }
                          aria-current={isActive ? "true" : undefined}
                          aria-disabled={isEmpty || undefined}
                          className={`block rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors duration-300 ${FOCUS_RING} ${
                            isEmpty
                              ? "border-white/10 text-white/30"
                              : isActive
                                ? "border-[#D4A574] bg-[#D4A574] text-[#021732]"
                                : "border-white/15 text-white/75"
                          }`}
                        >
                          {category.title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {/* ───── Questions ───── */}
              {resultCount ? (
                groups.map((category) =>
                  category.items.length ? (
                    <section
                      key={category.id}
                      id={category.id}
                      aria-labelledby={`${category.id}-heading`}
                      className="pt-10 first-of-type:pt-6 lg:pt-12 lg:first-of-type:pt-4"
                    >
                      <BlurText
                        as="h2"
                        id={`${category.id}-heading`}
                        text={category.title}
                        tabIndex={-1}
                        className="font-display text-[1.9rem] leading-tight font-light text-[#D4A574] outline-none sm:text-4xl"
                      />
                      <div
                        className="mt-4 h-px w-16 bg-[#D4A574]/60"
                        aria-hidden="true"
                      />
                      <ul className="mt-2">
                        {category.items.map((item, i) => (
                          <FaqItem
                            key={item.id}
                            item={item}
                            order={i}
                            terms={terms}
                            isOpen={openId === item.id}
                            onToggle={() =>
                              setOpenId(openId === item.id ? null : item.id)
                            }
                          />
                        ))}
                      </ul>
                    </section>
                  ) : null,
                )
              ) : (
                <div className="py-16 text-center" role="status">
                  <p className="font-display text-2xl text-white sm:text-3xl">
                    No results –{" "}
                    <Link
                      to="/get-in-touch"
                      className={`rounded-sm text-[#D4A574] underline decoration-[#D4A574]/40 underline-offset-4 hover:text-[#e8c39b] ${FOCUS_RING}`}
                    >
                      contact us
                    </Link>
                  </p>
                  <button
                    type="button"
                    onClick={clearSearch}
                    className={`mt-5 rounded-sm text-sm text-white/60 underline underline-offset-4 hover:text-white ${FOCUS_RING}`}
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
