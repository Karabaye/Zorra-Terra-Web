import React, {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Link, useLocation } from "react-router-dom";
import { AlertCircle, Check, Minus, Plus } from "lucide-react";
import AnimatedButton from "../components/ui/AnimatedButton";
import TermsModal from "../components/TermsModal";
import DatePicker from "../components/booking/DatePicker";
import { COUNTRIES } from "../utilities/countries";
import { TOURS } from "../utilities/tours";
import { ALL_GROUP_EXPERIENCES } from "../utilities/groupTrips";
import { trackBookingSubmit } from "../utilities/analytics";
import "../components/booking/Booking.css";

/*
  Book Now (/booking): the live site's three-step form (Guest → Trip → Finish) on one navy card.
  Posts to the same Formspree form as the live site, keeping its field names (title, name, email,
  phone, nationality, activities, arrivalDate, departureDate, adults, similarExperience,
  experienceDetails, specialRequests, preferredContact) and adding trip, children and budget.
  A trip chosen elsewhere on the site (state.packageName) is preselected.
*/

const FORM_ENDPOINT = "https://formspree.io/f/xbdzkrwn";
// The site's button sizing (as on the other pages); colours come from AnimatedButton.
const BTN = "gap-2 rounded-lg px-8 py-3.5 text-[15px] font-bold tracking-wide";
// The form's sans face (Inter, the site's --sans-font), loaded on this page only.
const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap";
const SEND_TIMEOUT_MS = 20000;

const STEPS = [
  { label: "Guest Information" },
  { label: "Trip Details" },
  { label: "Finish" },
];
const LAST = STEPS.length - 1;

const TITLES = ["Mr", "Mrs", "Miss", "Ms", "Other"];
const CONTACTS = ["Email", "Phone", "WhatsApp"];
const OTHER = "Other";
const INTERESTS = [
  "Gorilla Trekking",
  "Chimpanzee Tracking",
  "Safari",
  "Hiking",
  "City Tours",
  "Culture",
  "Honeymoon",
  OTHER,
];
const BUDGETS = [
  "Under $1,000 per person",
  "$1,000 – $2,500 per person",
  "$2,500 – $5,000 per person",
  "Over $5,000 per person",
  "Not sure yet",
];
const TRIP_GROUPS = [
  { label: "Tours", options: TOURS.map((t) => t.title) },
  { label: "Group trips", options: ALL_GROUP_EXPERIENCES.map((e) => e.title) },
  { label: "Honeymoon & Family", options: ["Honeymoon", "Family trip"] },
];
const ALL_TRIPS = new Set(TRIP_GROUPS.flatMap((g) => g.options));

// Today and the latest bookable date, filled in by the browser (prerendered HTML has neither).
const iso = (d) => d.toISOString().slice(0, 10);
const todayIso = () => iso(new Date());
const noSubscribe = () => () => {};
const addYears = (value, n) => {
  const [y, m, d] = value.split("-");
  return `${Number(y) + n}-${m}-${d}`;
};
// "2027-03-10" → "10 March 2027"
const nice = (value) => {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
const nightsBetween = (a, b) =>
  a && b ? Math.round((Date.parse(b) - Date.parse(a)) / 86400000) : 0;
const plural = (n, one, many) => `${n} ${Number(n) === 1 ? one : many}`;

const NAME_RE = /^[\p{L}\p{M}]+(?:[ '’.-]+[\p{L}\p{M}]+)*\.?$/u;
const EMAIL_RE =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;
const PHONE_RE = /^\+?[\d\s().-]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const EMPTY = {
  title: "",
  name: "",
  email: "",
  phone: "",
  nationality: "",
  trip: "",
  interests: [],
  otherActivity: "",
  arrivalDate: "",
  departureDate: "",
  adults: "2",
  children: "0",
  budget: "",
  similarExperience: "No",
  experienceDetails: "",
  specialRequests: "",
  preferredContact: "Email",
};

// Each step's errors, in the order its fields appear (the first one gets focus).
function validateStep(step, v, today) {
  const e = {};
  if (step === 0) {
    if (!v.title) e.title = "Please select a title.";
    const name = v.name.trim();
    if (!name) e.name = "Please enter your full name.";
    else if (name.length < 2 || !NAME_RE.test(name))
      e.name =
        "Please use letters only (spaces, hyphens and apostrophes are fine).";
    const email = v.email.trim();
    if (!email) e.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email) || email.includes(".."))
      e.email = "Please enter a valid email address, e.g. name@example.com.";
    const phone = v.phone.trim();
    const digits = phone.replace(/\D/g, "");
    if (!phone) e.phone = "Please enter your phone or WhatsApp number.";
    else if (!PHONE_RE.test(phone) || digits.length < 7 || digits.length > 15)
      e.phone = "Please enter a valid number, e.g. +250 783 482 368.";
    if (!v.nationality) e.nationality = "Please select your nationality.";
  }
  if (step === 1) {
    if (!v.interests.length)
      e.interests = "Please select at least one interest.";
    else if (v.interests.includes(OTHER) && !v.otherActivity.trim())
      e.otherActivity = "Please tell us which activity you have in mind.";
    const latest = today && addYears(today, 3);
    if (!v.arrivalDate) e.arrivalDate = "Please choose your arrival date.";
    else if (!DATE_RE.test(v.arrivalDate))
      e.arrivalDate = "Please choose a valid date.";
    else if (today && v.arrivalDate < today)
      e.arrivalDate = "Arrival date cannot be in the past.";
    else if (latest && v.arrivalDate > latest)
      e.arrivalDate = "Please choose a date within the next 3 years.";
    if (!v.departureDate)
      e.departureDate = "Please choose your departure date.";
    else if (!DATE_RE.test(v.departureDate))
      e.departureDate = "Please choose a valid date.";
    else if (v.arrivalDate && v.departureDate < v.arrivalDate)
      e.departureDate = "Departure date cannot be before arrival date.";
    else if (v.arrivalDate && v.departureDate > addYears(v.arrivalDate, 1))
      e.departureDate = "Please choose a departure within a year of arrival.";
    const adults = Number(v.adults);
    if (v.adults === "" || !Number.isInteger(adults) || adults < 1)
      e.adults = "Please enter at least 1 adult.";
    else if (adults > 50)
      e.adults = "For more than 50 adults, please contact us.";
    const children = Number(v.children || 0);
    if (children > 20)
      e.children = "For more than 20 children, please contact us.";
  }
  return e;
}

export default function Booking() {
  const location = useLocation();
  const picked = location.state?.packageName;
  const today = useSyncExternalStore(noSubscribe, todayIso, () => undefined);
  const latest = today && addYears(today, 3);
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    trip: picked ?? "",
  }));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const formRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const alertRef = useRef(null);
  const honeypot = useRef(null);
  const sending = useRef(false);
  const moved = useRef(false);
  const id = useId();
  const sent = status === "sent";

  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);
  // A trip chosen on another page after this one was already open
  useEffect(() => {
    if (picked)
      setValues((v) => (v.trip === picked ? v : { ...v, trip: picked }));
  }, [picked]);
  useEffect(() => {
    if (status === "error") alertRef.current?.focus();
  }, [status]);
  // After Continue / Back / sending: bring the card into view and focus the new heading.
  useEffect(() => {
    if (!moved.current) return;
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 0)
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, sent]);

  const tripGroups = useMemo(
    () =>
      values.trip && !ALL_TRIPS.has(values.trip)
        ? [{ label: "Your choice", options: [values.trip] }, ...TRIP_GROUPS]
        : TRIP_GROUPS,
    [values.trip],
  );

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
    if (status === "error") setStatus("idle");
  };
  const onChange = (e) => set(e.target.name, e.target.value);
  const field = (name) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined,
  });
  const toggleInterest = (name) =>
    set(
      "interests",
      values.interests.includes(name)
        ? values.interests.filter((i) => i !== name)
        : [...values.interests, name],
    );

  const goTo = (n) => {
    moved.current = true;
    setErrors({});
    setStep(n);
  };
  const showErrors = (found) => {
    setErrors(found);
    const first = Object.keys(found)[0];
    requestAnimationFrame(() =>
      formRef.current?.querySelector(`[name="${first}"]`)?.focus(),
    );
  };
  const next = () => {
    const found = validateStep(step, values, today);
    if (Object.keys(found).length) return showErrors(found);
    goTo(Math.min(step + 1, LAST));
  };

  const submit = async (e) => {
    e.preventDefault();
    // Enter in an earlier step means "Continue", never "send".
    if (step < LAST) return next();
    if (sending.current) return;
    for (const s of [0, 1]) {
      const found = validateStep(s, values, today);
      if (Object.keys(found).length) {
        goTo(s);
        return showErrors(found);
      }
    }
    sending.current = true;
    setStatus("sending");
    const v = values;
    const activities = [
      ...v.interests.filter((i) => i !== OTHER),
      ...(v.interests.includes(OTHER) ? [v.otherActivity.trim()] : []),
    ].join(", ");
    const timer = new AbortController();
    const timeout = setTimeout(() => timer.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        signal: timer.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Booking request from ${v.title} ${v.name.trim()}`,
          title: v.title,
          name: v.name.trim(),
          email: v.email.trim(),
          phone: v.phone.trim(),
          nationality: v.nationality,
          trip: v.trip || "Not sure yet",
          activities,
          arrivalDate: v.arrivalDate,
          departureDate: v.departureDate,
          adults: Number(v.adults),
          children: Number(v.children || 0),
          budget: v.budget || "Not given",
          similarExperience: v.similarExperience,
          experienceDetails:
            v.similarExperience === "Yes" ? v.experienceDetails.trim() : "",
          specialRequests: v.specialRequests.trim(),
          preferredContact: v.preferredContact,
          _gotcha: honeypot.current?.value || "",
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      trackBookingSubmit({
        packageType: v.trip || activities,
        dates: `${v.arrivalDate} to ${v.departureDate}`,
      });
      moved.current = true;
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  };

  const current = STEPS[step];

  return (
    <section className="bk-page" aria-labelledby={`${id}-heading`}>
      <div className="bk-container">
        <h1 id={`${id}-heading`} className="bk-title">
          Book Your Journey
        </h1>

        <Progress step={sent ? STEPS.length : step} />

        <div className="bk-panel" ref={cardRef}>
          {sent ? (
            <div className="bk-sent" role="status">
              <span className="bk-sent__icon" aria-hidden="true">
                <Check size={26} strokeWidth={2.5} />
              </span>
              <h2 ref={headingRef} tabIndex={-1}>
                Thank you, {values.name.trim().split(/\s+/)[0]}!
              </h2>
              <p>
                Your booking request has been sent. We’ll contact you by{" "}
                {values.preferredContact === "WhatsApp"
                  ? "WhatsApp"
                  : values.preferredContact.toLowerCase()}
                .
              </p>
              <AnimatedButton to="/" className={`bk-btn ${BTN}`}>
                Back to Home
              </AnimatedButton>
            </div>
          ) : (
            <form
              ref={formRef}
              className="bk-form"
              onSubmit={submit}
              noValidate
            >
              <div className="bk-hp" aria-hidden="true">
                <label htmlFor={`${id}-gotcha`}>Leave this field empty</label>
                <input
                  id={`${id}-gotcha`}
                  ref={honeypot}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <header className="bk-step-head">
                <h2 ref={headingRef} tabIndex={-1}>
                  <span className="bk-sr">
                    Step {step + 1} of {STEPS.length}:{" "}
                  </span>
                  {current.label}
                </h2>
              </header>

              <div className="bk-step" key={step}>
                {step === 0 ? (
                  <div className="bk-fields">
                    <div className="bk-pair bk-pair--title">
                      <Field
                        id={id}
                        name="title"
                        label="Title"
                        required
                        error={errors.title}
                      >
                        <select
                          {...field("title")}
                          data-empty={!values.title || undefined}
                          autoComplete="honorific-prefix"
                        >
                          <option value="" disabled hidden>
                            Select
                          </option>
                          {TITLES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                      <Field
                        id={id}
                        name="name"
                        label="Full name"
                        required
                        error={errors.name}
                      >
                        <input
                          {...field("name")}
                          maxLength={100}
                          autoComplete="name"
                          autoCapitalize="words"
                          spellCheck={false}
                        />
                      </Field>
                    </div>
                    <div className="bk-pair">
                      <Field
                        id={id}
                        name="email"
                        label="Email"
                        required
                        error={errors.email}
                      >
                        <input
                          {...field("email")}
                          type="email"
                          maxLength={120}
                          autoComplete="email"
                          inputMode="email"
                          autoCapitalize="off"
                          spellCheck={false}
                        />
                      </Field>
                      <Field
                        id={id}
                        name="phone"
                        label="Phone / WhatsApp"
                        required
                        error={errors.phone}
                      >
                        <input
                          {...field("phone")}
                          type="tel"
                          maxLength={30}
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="+250 783 482 368"
                        />
                      </Field>
                    </div>
                    <Field
                      id={id}
                      name="nationality"
                      label="Nationality"
                      required
                      error={errors.nationality}
                    >
                      <select
                        {...field("nationality")}
                        data-empty={!values.nationality || undefined}
                        autoComplete="country-name"
                      >
                        <option value="" disabled hidden>
                          Select your country
                        </option>
                        {COUNTRIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="bk-fields">
                    <Field id={id} name="trip" label="Preferred trip" optional>
                      <select {...field("trip")}>
                        <option value="">Not sure yet</option>
                        {tripGroups.map((g) => (
                          <optgroup key={g.label} label={g.label}>
                            {g.options.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </Field>

                    <fieldset
                      className="bk-field bk-choice"
                      aria-describedby={
                        errors.interests ? `${id}-interests-err` : undefined
                      }
                    >
                      <legend>
                        Interests
                        <Req />
                        <span className="bk-opt"> (select all that apply)</span>
                      </legend>
                      <div className="bk-checks">
                        {INTERESTS.map((name) => (
                          <label key={name} className="bk-check">
                            <input
                              type="checkbox"
                              name="interests"
                              value={name}
                              checked={values.interests.includes(name)}
                              onChange={() => toggleInterest(name)}
                              aria-invalid={errors.interests ? true : undefined}
                            />
                            <span className="bk-check__box" aria-hidden="true">
                              <Check size={13} strokeWidth={3} />
                            </span>
                            <span>{name}</span>
                          </label>
                        ))}
                      </div>
                      <ErrorText
                        id={id}
                        name="interests"
                        error={errors.interests}
                      />
                    </fieldset>

                    {values.interests.includes(OTHER) ? (
                      <Field
                        id={id}
                        name="otherActivity"
                        label="Other activity"
                        required
                        error={errors.otherActivity}
                      >
                        <input
                          {...field("otherActivity")}
                          maxLength={200}
                          placeholder="e.g. Bird watching"
                        />
                      </Field>
                    ) : null}

                    <div className="bk-pair">
                      <Field
                        id={id}
                        name="arrivalDate"
                        label="Arrival date"
                        required
                        error={errors.arrivalDate}
                      >
                        <DatePicker
                          id={`${id}-arrivalDate`}
                          name="arrivalDate"
                          label="Arrival date"
                          value={values.arrivalDate}
                          min={today}
                          rangeEnd={values.departureDate}
                          max={latest}
                          today={today}
                          onChange={(iso) => set("arrivalDate", iso)}
                          invalid={!!errors.arrivalDate}
                          describedBy={
                            errors.arrivalDate
                              ? `${id}-arrivalDate-err`
                              : undefined
                          }
                        />
                      </Field>
                      <Field
                        id={id}
                        name="departureDate"
                        label="Departure date"
                        required
                        error={errors.departureDate}
                      >
                        <DatePicker
                          id={`${id}-departureDate`}
                          name="departureDate"
                          label="Departure date"
                          value={values.departureDate}
                          min={values.arrivalDate || today}
                          rangeStart={values.arrivalDate}
                          align="end"
                          max={latest}
                          today={today}
                          onChange={(iso) => set("departureDate", iso)}
                          invalid={!!errors.departureDate}
                          describedBy={
                            errors.departureDate
                              ? `${id}-departureDate-err`
                              : undefined
                          }
                        />
                      </Field>
                    </div>

                    <div className="bk-pair">
                      <Field
                        id={id}
                        name="adults"
                        label="Adults"
                        required
                        error={errors.adults}
                      >
                        <Counter
                          {...field("adults")}
                          min={1}
                          max={50}
                          unit="adult"
                          onSet={(n) => set("adults", n)}
                        />
                      </Field>
                      <Field
                        id={id}
                        name="children"
                        label="Children"
                        optional
                        error={errors.children}
                      >
                        <Counter
                          {...field("children")}
                          min={0}
                          max={20}
                          unit="child"
                          onSet={(n) => set("children", n)}
                        />
                      </Field>
                    </div>

                    <Field id={id} name="budget" label="Budget range" optional>
                      <select
                        {...field("budget")}
                        data-empty={!values.budget || undefined}
                      >
                        <option value="" disabled hidden>
                          Select a range
                        </option>
                        {BUDGETS.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </Field>

                    <Choice
                      id={id}
                      name="similarExperience"
                      label="Have you taken a similar trip before?"
                      options={["No", "Yes"]}
                      value={values.similarExperience}
                      onChange={set}
                    />
                    {values.similarExperience === "Yes" ? (
                      <Field
                        id={id}
                        name="experienceDetails"
                        label="Where and when?"
                        optional
                      >
                        <input
                          {...field("experienceDetails")}
                          maxLength={200}
                          placeholder="e.g. Safari in Kenya, 2023"
                        />
                      </Field>
                    ) : null}
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="bk-fields">
                    <Summary values={values} onEdit={goTo} />
                    <Choice
                      id={id}
                      name="preferredContact"
                      label="Preferred contact method"
                      required
                      options={CONTACTS}
                      value={values.preferredContact}
                      onChange={set}
                    />
                    <Field
                      id={id}
                      name="specialRequests"
                      label="Special requests"
                      optional
                      top
                    >
                      <textarea
                        {...field("specialRequests")}
                        rows={4}
                        maxLength={1500}
                        placeholder="Dietary needs, accessibility, celebrations…"
                      />
                    </Field>

                    {status === "error" ? (
                      <p
                        ref={alertRef}
                        tabIndex={-1}
                        className="bk-alert"
                        role="alert"
                      >
                        <AlertCircle size={18} aria-hidden="true" />
                        <span>
                          We couldn’t send your request. Your details are saved:
                          please try again, or message us on WhatsApp.
                        </span>
                      </p>
                    ) : null}

                    <p className="bk-consent">
                      By submitting, you agree to our{" "}
                      <button
                        type="button"
                        className="bk-consent__link"
                        aria-haspopup="dialog"
                        onClick={() => setTermsOpen(true)}
                      >
                        Terms &amp; Conditions
                      </button>{" "}
                      and <Link to="/privacy-policy">Privacy Policy</Link>.
                    </p>
                    {termsAgreed ? (
                      <p className="bk-consent bk-consent--agreed">
                        <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                        Terms &amp; Conditions accepted.
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <div className="bk-nav">
                {step > 0 ? (
                  <AnimatedButton
                    variant="outline"
                    showArrow={false}
                    className={`bk-back border ${BTN}`}
                    onClick={() => goTo(step - 1)}
                    disabled={status === "sending"}
                  >
                    Back
                  </AnimatedButton>
                ) : null}
                <AnimatedButton
                  type="submit"
                  className={`bk-btn bk-next ${BTN}`}
                  disabled={status === "sending"}
                  aria-disabled={status === "sending" ? "true" : undefined}
                >
                  {step < LAST
                    ? "Continue"
                    : status === "sending"
                      ? "Sending…"
                      : "Submit Booking"}
                </AnimatedButton>
              </div>
            </form>
          )}
        </div>
      </div>

      <TermsModal
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
        onAgree={() => {
          setTermsAgreed(true);
          setTermsOpen(false);
        }}
      />
    </section>
  );
}

function Progress({ step }) {
  return (
    <ol className="bk-progress" aria-label="Booking steps">
      {STEPS.map((s, i) => {
        const state = i < step ? "done" : i === step ? "current" : "next";
        return (
          <li
            key={s.label}
            className={`bk-progress__item is-${state}`}
            aria-current={i === step ? "step" : undefined}
          >
            <span className="bk-progress__dot" aria-hidden="true">
              {i + 1}
            </span>
            <span className="bk-progress__label">
              {s.label}
              {i < step ? <span className="bk-sr"> (completed)</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function Req() {
  return (
    <>
      <span className="bk-req" aria-hidden="true">
        {" "}
        *
      </span>
      <span className="bk-sr"> (required)</span>
    </>
  );
}

function ErrorText({ id, name, error }) {
  return error ? (
    <p id={`${id}-${name}-err`} className="bk-error">
      <AlertCircle size={15} aria-hidden="true" />
      {error}
    </p>
  ) : null;
}

/** A single field. Its label sits under the box; with `top` it is a bold heading above it. */
function Field({ id, name, label, required, optional, top, error, children }) {
  const caption = (
    <label htmlFor={`${id}-${name}`}>
      {label}
      {required ? <Req /> : null}
      {optional ? <span className="bk-opt"> (optional)</span> : null}
    </label>
  );
  return (
    <div className={`bk-field${top ? " bk-field--top" : ""}`}>
      {top ? caption : null}
      {children}
      {top ? null : caption}
      <ErrorText id={id} name={name} error={error} />
    </div>
  );
}

/** A whole-number box with − and + buttons; typing keeps digits only. */
function Counter({ min, max, unit, onSet, value, onChange, ...input }) {
  const n = Number(value || 0);
  const units = unit === "child" ? "children" : `${unit}s`;
  return (
    <div className="bk-stepper">
      <button
        type="button"
        aria-label={`Fewer ${units}`}
        disabled={n <= min}
        onClick={() => onSet(String(Math.max(min, n - 1)))}
      >
        <Minus size={16} aria-hidden="true" />
      </button>
      <input
        {...input}
        value={value}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        maxLength={2}
        autoComplete="off"
        onChange={(e) =>
          onChange({
            target: {
              name: input.name,
              value: e.target.value.replace(/\D/g, "").slice(0, 2),
            },
          })
        }
      />
      <button
        type="button"
        aria-label={`More ${units}`}
        disabled={n >= max}
        onClick={() => onSet(String(Math.min(max, n + 1)))}
      >
        <Plus size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

/** A short set of options as radio buttons in a row. */
function Choice({ id, name, label, required, options, value, onChange }) {
  return (
    <fieldset className="bk-field bk-choice">
      <legend>
        {label}
        {required ? <Req /> : null}
      </legend>
      <div className="bk-radios">
        {options.map((o) => (
          <label key={o} className="bk-radio">
            <input
              type="radio"
              name={name}
              id={`${id}-${name}-${o}`}
              value={o}
              checked={value === o}
              onChange={() => onChange(name, o)}
            />
            <span className="bk-radio__dot" aria-hidden="true" />
            <span>{o}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Summary({ values: v, onEdit }) {
  const nights = nightsBetween(v.arrivalDate, v.departureDate);
  const interests = [
    ...v.interests.filter((i) => i !== OTHER),
    ...(v.interests.includes(OTHER) ? [v.otherActivity.trim()] : []),
  ].join(", ");
  const groups = [
    {
      step: 0,
      heading: "Guest",
      items: [
        ["Name", `${v.title} ${v.name.trim()}`],
        ["Email", v.email.trim()],
        ["Phone / WhatsApp", v.phone.trim()],
        ["Nationality", v.nationality],
      ],
    },
    {
      step: 1,
      heading: "Trip",
      items: [
        ["Preferred trip", v.trip || "Not sure yet"],
        ["Interests", interests],
        [
          "Dates",
          `${nice(v.arrivalDate)} – ${nice(v.departureDate)}${nights > 0 ? ` (${plural(nights, "night", "nights")})` : ""}`,
        ],
        [
          "Travellers",
          [
            plural(v.adults, "adult", "adults"),
            Number(v.children) > 0
              ? plural(v.children, "child", "children")
              : "",
          ]
            .filter(Boolean)
            .join(", "),
        ],
        ["Budget", v.budget || "Not given"],
        [
          "Similar trip before",
          v.similarExperience === "Yes" && v.experienceDetails.trim()
            ? `Yes: ${v.experienceDetails.trim()}`
            : v.similarExperience,
        ],
      ],
    },
  ];
  return (
    <section className="bk-summary" aria-label="Your booking">
      {groups.map((g) => (
        <div key={g.heading} className="bk-summary__group">
          <div className="bk-summary__head">
            <h3>{g.heading}</h3>
            <button type="button" onClick={() => onEdit(g.step)}>
              Edit
              <span className="bk-sr"> {g.heading.toLowerCase()} details</span>
            </button>
          </div>
          <dl>
            {g.items.map(([k, val]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{val || "—"}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </section>
  );
}
