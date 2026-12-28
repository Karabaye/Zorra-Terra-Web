import React, {
  useEffect,
  useId,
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
import { trackBookingSubmit } from "../utilities/analytics";
import "../components/booking/Booking.css";

/*
  Book Now (/booking): a three-step request form that preserves the existing Formspree
  endpoint, field names, honeypot, and date validation.
*/

const FORM_ENDPOINT = "https://formspree.io/f/xbdzkrwn";
// The site's button sizing (as on the other pages); colours come from AnimatedButton.
const BTN = "gap-2 rounded-lg px-8 py-3.5 text-[15px] font-bold tracking-wide";
const SEND_TIMEOUT_MS = 20000;

const STEPS = [
  { label: "Guest" },
  { label: "Trip" },
  { label: "Finish" },
];
const STEP_DETAILS = [
  { title: "Guest Information", subtitle: "Primary Traveler Details" },
  { title: "Adventure Details", subtitle: "Journey Preferences" },
  { title: "Final Details", subtitle: "Review & Preferences" },
];
const LAST = STEPS.length - 1;

const TITLES = ["Mr", "Mrs", "Miss", "Ms", "Other"];
const CONTACTS = ["Email", "Phone", "WhatsApp"];

// Today and the latest bookable date, filled in by the browser (prerendered HTML has neither).
const iso = (d) => d.toISOString().slice(0, 10);
const todayIso = () => iso(new Date());
const noSubscribe = () => () => {};
const addYears = (value, n) => {
  const [y, m, d] = value.split("-");
  return `${Number(y) + n}-${m}-${d}`;
};
// "2027-03-10" → "10 March 2027"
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
  activities: "",
  arrivalDate: "",
  departureDate: "",
  adults: "1",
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
    if (!v.activities.trim())
      e.activities = "Please tell us which activities interest you.";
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
    activities: picked ?? "",
  }));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [countryActive, setCountryActive] = useState(-1);
  const formRef = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);
  const alertRef = useRef(null);
  const honeypot = useRef(null);
  const sending = useRef(false);
  const moved = useRef(false);
  const id = useId();
  const sent = status === "sent";

  // A trip chosen on another page after this one was already open
  useEffect(() => {
    if (picked)
      setValues((v) =>
        v.activities === picked ? v : { ...v, activities: picked },
      );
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
  const filteredCountries = COUNTRIES.filter((country) =>
    country.toLowerCase().includes(countrySearch.trim().toLowerCase()),
  );
  const chooseCountry = (country) => {
    set("nationality", country);
    setCountrySearch("");
    setCountryOpen(false);
    setCountryActive(-1);
  };
  const handleCountryKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCountryOpen(true);
      setCountryActive((index) =>
        Math.min(index + 1, filteredCountries.length - 1),
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCountryActive((index) =>
        index < 0
          ? filteredCountries.length - 1
          : Math.max(index - 1, 0),
      );
    } else if (e.key === "Enter" && countryOpen && filteredCountries.length) {
      e.preventDefault();
      chooseCountry(
        filteredCountries[countryActive] || filteredCountries[0],
      );
    } else if (e.key === "Escape") {
      setCountryOpen(false);
      setCountrySearch("");
    }
  };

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
    const activities = v.activities.trim();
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
          activities,
          arrivalDate: v.arrivalDate,
          departureDate: v.departureDate,
          adults: Number(v.adults),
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
        packageType: activities,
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

  return (
    <section className="bk-page" aria-labelledby={`${id}-heading`}>
      <div className="bk-container">
        <p className="bk-eyebrow">Begin Your Journey</p>
        <h1 id={`${id}-heading`} className="bk-title">
          Book Your Journey
        </h1>
        <p className="bk-intro">
          Tell us about your dream trip, and we'll craft a personalized
          itinerary just for you.
        </p>

        <Progress step={sent ? STEPS.length : step} />

        <div className="bk-panel" ref={cardRef}>
          {sent ? (
            <div className="bk-sent" role="status">
              <span className="bk-sent__icon" aria-hidden="true">
                <Check size={26} strokeWidth={2.5} />
              </span>
              <h2 ref={headingRef} tabIndex={-1}>
                Submission Successful.
              </h2>
              <p>
                Thank you, {values.name.trim()}! Your journey request has
                been sent to our inbox.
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
                  {STEP_DETAILS[step].title}
                </h2>
                <p>{STEP_DETAILS[step].subtitle}</p>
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
                        label="Full Name"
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
                      <div
                        className="bk-country"
                        onBlur={(e) => {
                          if (!e.currentTarget.contains(e.relatedTarget)) {
                            setCountryOpen(false);
                            setCountrySearch("");
                            setCountryActive(-1);
                          }
                        }}
                      >
                        <input
                          id={`${id}-nationality`}
                          name="nationality"
                          type="text"
                          role="combobox"
                          value={
                            countryOpen ? countrySearch : values.nationality
                          }
                          placeholder="Search or select your country"
                          autoComplete="country-name"
                          aria-autocomplete="list"
                          aria-expanded={countryOpen}
                          aria-controls={`${id}-country-options`}
                          aria-activedescendant={
                            countryActive >= 0
                              ? `${id}-country-option-${countryActive}`
                              : undefined
                          }
                          aria-invalid={
                            errors.nationality ? true : undefined
                          }
                          aria-describedby={
                            errors.nationality
                              ? `${id}-nationality-err`
                              : undefined
                          }
                          required
                          onFocus={() => {
                            setCountrySearch("");
                            setCountryActive(-1);
                            setCountryOpen(true);
                          }}
                          onChange={(e) => {
                            setCountrySearch(e.target.value);
                            setCountryActive(-1);
                            setCountryOpen(true);
                            set("nationality", "");
                          }}
                          onKeyDown={handleCountryKeyDown}
                        />
                        {countryOpen ? (
                          <div
                            id={`${id}-country-options`}
                            className="bk-country__options"
                            role="listbox"
                            aria-label="Countries"
                          >
                            {filteredCountries.length ? (
                              filteredCountries.map((country, index) => (
                                <button
                                  key={country}
                                  type="button"
                                  id={`${id}-country-option-${index}`}
                                  role="option"
                                  aria-selected={index === countryActive}
                                  tabIndex={-1}
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => chooseCountry(country)}
                                >
                                  {country}
                                </button>
                              ))
                            ) : (
                              <p className="bk-country__empty" role="status">
                                No countries found matching your search
                              </p>
                            )}
                          </div>
                        ) : null}
                      </div>
                    </Field>
                  </div>
                ) : null}

                {step === 1 ? (
                  <div className="bk-fields">
                    <Field
                      id={id}
                      name="activities"
                      label="Activities You're Interested In"
                      required
                      error={errors.activities}
                    >
                      <textarea
                        {...field("activities")}
                        maxLength={1500}
                        placeholder="e.g. Gorilla Trekking, Safari, City Tours..."
                        rows={3}
                      />
                    </Field>

                    <div className="bk-pair">
                      <Field
                        id={id}
                        name="arrivalDate"
                        label="Arrival Date"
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
                        label="Departure Date"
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
                        label="Number of Adults"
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
                    </div>

                    <Choice
                      id={id}
                      name="similarExperience"
                      label="Prior Similar Travels?"
                      options={["No", "Yes"]}
                      value={values.similarExperience}
                      onChange={set}
                    />
                    {values.similarExperience === "Yes" ? (
                      <Field
                        id={id}
                        name="experienceDetails"
                        label="Short Experience Details"
                        optional
                      >
                        <input
                          {...field("experienceDetails")}
                          maxLength={200}
                          placeholder="e.g. Previous Safaris in Kenya..."
                        />
                      </Field>
                    ) : null}
                  </div>
                ) : null}

                {step === 2 ? (
                  <div className="bk-fields">
                    <Choice
                      id={id}
                      name="preferredContact"
                      label="Preferred Contact Method"
                      required
                      options={CONTACTS}
                      value={values.preferredContact}
                      onChange={set}
                    />
                    <Field
                      id={id}
                      name="specialRequests"
                      label="Special Requests"
                      optional
                      top
                    >
                      <textarea
                        {...field("specialRequests")}
                        rows={4}
                        maxLength={1500}
                        placeholder="Dietary needs, preferences, or questions..."
                      />
                    </Field>
                    <Summary values={values} onEdit={goTo} />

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
                      : "Submit Request"}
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

/** A single field with its label above the control. */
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
      {caption}
      {children}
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
  return (
    <section className="bk-summary" aria-label="Journey Summary">
      <div className="bk-summary__head">
        <h3>Journey Summary</h3>
      </div>
      <dl>
        <div>
          <dt>Lead Guest</dt>
          <dd>
            <span>{`${v.title} ${v.name.trim()}`}</span>
            <button type="button" onClick={() => onEdit(0)}>
              Edit<span className="bk-sr"> guest details</span>
            </button>
          </dd>
        </div>
        <div>
          <dt>Group Size</dt>
          <dd>
            <span>{plural(v.adults, "adult", "adults")}</span>
            <button type="button" onClick={() => onEdit(1)}>
              Edit<span className="bk-sr"> group size</span>
            </button>
          </dd>
        </div>
        <div>
          <dt>Selected Experiences</dt>
          <dd>
            <span>{v.activities.trim() || "—"}</span>
            <button type="button" onClick={() => onEdit(1)}>
              Edit<span className="bk-sr"> selected experiences</span>
            </button>
          </dd>
        </div>
      </dl>
    </section>
  );
}
