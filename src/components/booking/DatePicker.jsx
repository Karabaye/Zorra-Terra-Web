import React, { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

/*
  Date field for the booking form: a field-styled button that opens a month calendar below it.
  Keyboard: arrows move a day / week, Page Up/Down a month, Home/End the week, Enter picks,
  Escape closes. Dates outside min…max are disabled. Values are "YYYY-MM-DD".
*/

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const pad = (n) => String(n).padStart(2, "0");
const toIso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parse = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
};
const utc = (iso) => {
  const { y, m, d } = parse(iso);
  return new Date(Date.UTC(y, m, d));
};
const addDays = (iso, n) => {
  const t = utc(iso);
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};
const addMonths = (iso, n) => {
  const { y, m, d } = parse(iso);
  const last = new Date(Date.UTC(y, m + n + 1, 0)).getUTCDate();
  const t = new Date(Date.UTC(y, m + n, Math.min(d, last)));
  return t.toISOString().slice(0, 10);
};
const weekday = (iso) => (utc(iso).getUTCDay() + 6) % 7; // Monday = 0
const format = (iso, long) =>
  utc(iso).toLocaleDateString("en-GB", {
    weekday: long ? "long" : "short",
    day: "numeric",
    month: long ? "long" : "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function DatePicker({
  id,
  name,
  label,
  value,
  min,
  max,
  today,
  rangeStart,
  rangeEnd,
  onChange,
  placeholder = "Select a date",
  align = "start",
  invalid,
  describedBy,
}) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ y: 2026, m: 0 });
  const [active, setActive] = useState(null);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const gridRef = useRef(null);
  const headingId = useId();
  const clamp = (iso) =>
    min && iso < min ? min : max && iso > max ? max : iso;

  const show = () => {
    const start = clamp(value || rangeStart || today || min || "2026-01-01");
    const { y, m } = parse(start);
    setView({ y, m });
    setActive(start);
    setOpen(true);
  };
  const close = (refocus) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };
  const pick = (iso) => {
    onChange(iso);
    close(true);
  };

  // Keep keyboard focus on the active day while the calendar is open.
  useEffect(() => {
    if (open && active)
      gridRef.current?.querySelector(`[data-iso="${active}"]`)?.focus();
  }, [open, active]);
  // Close when clicking or tapping anywhere else.
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const moveTo = (iso) => {
    const next = clamp(iso);
    const { y, m } = parse(next);
    setView({ y, m });
    setActive(next);
  };
  const onDayKey = (e, iso) => {
    const keys = {
      ArrowLeft: () => addDays(iso, -1),
      ArrowRight: () => addDays(iso, 1),
      ArrowUp: () => addDays(iso, -7),
      ArrowDown: () => addDays(iso, 7),
      PageUp: () => addMonths(iso, -1),
      PageDown: () => addMonths(iso, 1),
      Home: () => addDays(iso, -weekday(iso)),
      End: () => addDays(iso, 6 - weekday(iso)),
    };
    if (keys[e.key]) {
      e.preventDefault();
      moveTo(keys[e.key]());
    }
  };
  const shiftMonth = (n) =>
    setView(({ y, m }) => {
      const t = new Date(Date.UTC(y, m + n, 1));
      return { y: t.getUTCFullYear(), m: t.getUTCMonth() };
    });

  const first = toIso(view.y, view.m, 1);
  const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const cells = [
    ...Array.from({ length: weekday(first) }, () => null),
    ...Array.from({ length: days }, (_, i) => toIso(view.y, view.m, i + 1)),
  ];
  const minYear = min ? parse(min).y : view.y - 1;
  const maxYear = max ? parse(max).y : view.y + 3;
  const years = Array.from(
    { length: maxYear - minYear + 1 },
    (_, i) => minYear + i,
  );
  const monthKey = (y, m) => y * 12 + m;
  const minKey = min ? monthKey(parse(min).y, parse(min).m) : -Infinity;
  const maxKey = max ? monthKey(parse(max).y, parse(max).m) : Infinity;
  const viewKey = monthKey(view.y, view.m);
  const enabled = (iso) => !(min && iso < min) && !(max && iso > max);
  const inView = (iso) => iso && iso.startsWith(`${view.y}-${pad(view.m + 1)}`);
  const tabbable =
    inView(active) && enabled(active)
      ? active
      : cells.find((c) => c && enabled(c));

  return (
    <div
      className={`bk-date${open ? " is-open" : ""}`}
      ref={rootRef}
      onBlur={(e) => {
        // Close when focus moves to something outside this field and its calendar.
        if (open && e.relatedTarget && !rootRef.current?.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        id={id}
        name={name}
        className="bk-date__field"
        data-empty={!value || undefined}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${label}: ${value ? format(value, true) : "not chosen"}`}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? close(false) : show())}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            show();
          }
        }}
      >
        <span>{value ? format(value) : placeholder}</span>
        <CalendarDays size={18} strokeWidth={1.7} aria-hidden="true" />
      </button>

      {open ? (
        <div
          className={`bk-cal bk-cal--${align}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby={headingId}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              close(true);
            }
          }}
        >
          <div className="bk-cal__head">
            <button
              type="button"
              className="bk-cal__nav"
              aria-label="Previous month"
              disabled={viewKey <= minKey}
              onClick={() => shiftMonth(-1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <span id={headingId} className="bk-sr">
              {label}, {MONTHS[view.m]} {view.y}
            </span>
            <select
              aria-label="Month"
              value={view.m}
              onChange={(e) =>
                setView((v) => ({ ...v, m: Number(e.target.value) }))
              }
            >
              {MONTHS.map((mName, i) => (
                <option
                  key={mName}
                  value={i}
                  disabled={
                    monthKey(view.y, i) < minKey || monthKey(view.y, i) > maxKey
                  }
                >
                  {mName}
                </option>
              ))}
            </select>
            <select
              aria-label="Year"
              value={view.y}
              onChange={(e) => {
                const y = Number(e.target.value);
                setView((v) => {
                  const k = Math.min(
                    Math.max(monthKey(y, v.m), minKey),
                    maxKey,
                  );
                  return { y: Math.floor(k / 12), m: k % 12 };
                });
              }}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="bk-cal__nav"
              aria-label="Next month"
              disabled={viewKey >= maxKey}
              onClick={() => shiftMonth(1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="bk-cal__week" aria-hidden="true">
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div className="bk-cal__grid" ref={gridRef}>
            {cells.map((iso, i) =>
              iso ? (
                <button
                  key={iso}
                  type="button"
                  data-iso={iso}
                  tabIndex={iso === tabbable ? 0 : -1}
                  disabled={!enabled(iso)}
                  aria-pressed={iso === value}
                  aria-label={format(iso, true)}
                  className={
                    [
                      iso === value && "is-selected",
                      iso === today && "is-today",
                      (iso === rangeStart || iso === rangeEnd) &&
                        iso !== value &&
                        "is-edge",
                      rangeStart &&
                        rangeEnd &&
                        iso > rangeStart &&
                        iso < rangeEnd &&
                        "is-range",
                    ]
                      .filter(Boolean)
                      .join(" ") || undefined
                  }
                  onClick={() => pick(iso)}
                  onKeyDown={(e) => onDayKey(e, iso)}
                  onFocus={() => setActive(iso)}
                >
                  {parse(iso).d}
                </button>
              ) : (
                <span key={`blank-${i}`} aria-hidden="true" />
              ),
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
