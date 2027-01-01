import React, { useEffect, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  AlertCircle,
  Check,
  Loader2,
  RotateCcw,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
} from "react-icons/fa";
import {
  trackContactSubmit,
  trackEmailClick,
  trackPhoneClick,
} from "../utilities/analytics";
import {
  ADDRESS,
  CONTACT_FORM_ENDPOINT,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_LINK,
  SOCIAL_LINKS,
} from "../utilities/contactInfo";
import AnimatedButton from "../components/ui/AnimatedButton";

const EMPTY_FORM = { name: "", email: "", whatsapp: "", message: "" };
const FIELD_ORDER = ["name", "email", "whatsapp", "message"];

const PHOTO_SRC = "/assets/contact/get-in-touch-bench-1080.webp";
const PHOTO_SRC_SET =
  "/assets/contact/get-in-touch-bench-480.webp 480w, " +
  "/assets/contact/get-in-touch-bench-800.webp 800w, " +
  "/assets/contact/get-in-touch-bench-1080.webp 1080w";

const SOCIALS = [
  {
    href: SOCIAL_LINKS.instagram,
    label: "Instagram (@zoraviajourneys.rw)",
    icon: <FaInstagram size={16} aria-hidden="true" />,
  },
  {
    href: SOCIAL_LINKS.tiktok,
    label: "TikTok (@zoravia_journeysrw)",
    icon: <FaTiktok size={15} aria-hidden="true" />,
  },
  {
    href: SOCIAL_LINKS.facebook,
    label: "Facebook",
    icon: <FaFacebookF size={15} aria-hidden="true" />,
  },
  {
    href: SOCIAL_LINKS.linkedin,
    label: "LinkedIn",
    icon: <FaLinkedinIn size={16} aria-hidden="true" />,
  },
];

/** Friendly checks for each field; returns { field: message } for anything that needs fixing. */
function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address, e.g. name@example.com.";
  if (values.whatsapp.trim()) {
    const digits = values.whatsapp.replace(/\D/g, "");
    if (
      !/^[+\d\s().-]+$/.test(values.whatsapp.trim()) ||
      digits.length < 7 ||
      digits.length > 15
    )
      errors.whatsapp =
        "Please enter a valid WhatsApp number, including the country code.";
  }
  if (values.message.trim().length < 10)
    errors.message = values.message.trim()
      ? "Please tell us a little more (at least 10 characters)."
      : "Please tell us a little about your trip.";
  return errors;
}

/**
 * What gets sent to Formspree. Name, email and message keep their original
 * keys; Formspree shows each key as a label in the email you receive.
 */
const buildPayload = (values, honeypot) => ({
  name: values.name.trim(),
  email: values.email.trim(),
  "WhatsApp number": values.whatsapp.trim() || "Not provided",
  message: values.message.trim(),
  _gotcha: honeypot,
});

export default function ContactPage() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [sentName, setSentName] = useState("");
  const honeypotRef = useRef(null);
  const formRef = useRef(null);
  const errorRef = useRef(null);

  // Move focus to the error box when sending fails, so screen readers announce it.
  useEffect(() => {
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  const update = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field has been visited, re-check it as the visitor types.
    if (touched[name])
      setErrors((prev) => ({ ...prev, [name]: validate(next)[name] }));
    if (status === "error") setStatus("idle");
  };

  const blur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }));
  };

  const send = async () => {
    setStatus("sending");
    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(
          buildPayload(values, honeypotRef.current?.value || ""),
        ),
      });
      if (!response.ok)
        throw new Error("Request failed with status " + response.status);
      trackContactSubmit();
      setSentName(values.name.trim().split(/\s+/)[0]);
      setValues(EMPTY_FORM);
      setErrors({});
      setTouched({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validate(values);
    setErrors(found);
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])));
    const first = FIELD_ORDER.find((f) => found[f]);
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    send();
  };

  const startOver = () => {
    setStatus("idle");
    requestAnimationFrame(() =>
      formRef.current?.querySelector('[name="name"]')?.focus(),
    );
  };

  const fieldProps = (name, label) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: update,
    onBlur: blur,
    placeholder: label,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <div className="overflow-x-hidden bg-[#021732] text-white selection:bg-[#D4A574]/30 selection:text-white">
      <section className="px-4 pt-14 pb-16 sm:px-6 md:pt-16 md:pb-16">
        <div className="mx-auto max-w-[1152px]">
          <header className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <h1 className="font-display text-4xl font-normal leading-tight text-white sm:text-5xl">
              Let's Plan Your Rwanda Journey
            </h1>
            <p className="zt-desc mx-auto mt-4 max-w-[760px] text-white/80 !text-center">
              Whether you're dreaming of a wildlife safari, a gorilla trekking adventure, a cultural escape or a tailor-made holiday, our team in Rwanda is here to help bring your journey to life. Get in touch and let's start planning an experience shaped around you.
            </p>
          </header>

          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="grid overflow-hidden border border-white/10 bg-[#031d3d] lg:grid-cols-[1.1fr_0.95fr] lg:gap-10 lg:pr-10"
          >
            <div className="bg-[#021732]">
              <img
                src={PHOTO_SRC}
                srcSet={PHOTO_SRC_SET}
                sizes="(min-width: 1024px) 43vw, 100vw"
                width={1080}
                height={720}
                decoding="async"
                alt="A wooden bench beside green plants on a forest path in Rwanda"
                className="block aspect-[4/5] w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col bg-[#031d3d] px-5 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
              <div className="mb-8 border-b border-white/10 pb-6">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div>
                    <h2 className="font-display text-3xl font-normal text-white">
                      Direct Details
                    </h2>
                    <p className="mt-1 text-sm tracking-[0.12em] text-white/60">
                      Connect with Zoravia.
                    </p>
                  </div>
                  <ul
                    className="flex items-center gap-2"
                    aria-label="Social media"
                  >
                    {SOCIALS.map(({ href, label, icon }) => (
                      <li key={href}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Zoravia Terra Journeys on ${label}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#D4A574] hover:text-[#D4A574] focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none"
                        >
                          {icon}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="w-full">
                <AnimatePresence mode="wait" initial={false}>
                  {status === "success" ? (
                    <SuccessPanel
                      key="success"
                      name={sentName}
                      onReset={startOver}
                    />
                  ) : (
                    <Motion.form
                      key="form"
                      ref={formRef}
                      onSubmit={submit}
                      noValidate
                      aria-label="Contact form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Spam trap for bots: hidden from people and screen readers. */}
                      <div
                        className="absolute -left-[9999px] h-px w-px overflow-hidden"
                        aria-hidden="true"
                      >
                        <label htmlFor="contact-gotcha">
                          Leave this field empty
                        </label>
                        <input
                          ref={honeypotRef}
                          id="contact-gotcha"
                          type="text"
                          name="_gotcha"
                          tabIndex={-1}
                          autoComplete="off"
                        />
                      </div>

                      <div className="space-y-4">
                        <Field
                          id="contact-name"
                          label="Full Name *"
                          error={errors.name}
                        >
                          <input
                            type="text"
                            autoComplete="name"
                            required
                            aria-required="true"
                            className={FIELD}
                            {...fieldProps("name", "Identity")}
                          />
                        </Field>
                        <Field
                          id="contact-email"
                          label="Email *"
                          error={errors.email}
                        >
                          <input
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            required
                            aria-required="true"
                            className={FIELD}
                            {...fieldProps("email", "Connection")}
                          />
                        </Field>
                        <Field
                          id="contact-whatsapp"
                          label="Phone Number"
                          error={errors.whatsapp}
                        >
                          <input
                            type="tel"
                            autoComplete="tel"
                            className={FIELD}
                            {...fieldProps("whatsapp", "Reach")}
                          />
                        </Field>
                        <Field
                          id="contact-message"
                          label="Your Message *"
                          error={errors.message}
                        >
                          <textarea
                            rows={5}
                            required
                            aria-required="true"
                            className={`${FIELD} h-[120px] resize-y py-3.5`}
                            {...fieldProps(
                              "message",
                              "Share your travel intentions...",
                            )}
                          />
                        </Field>
                      </div>

                      <AnimatePresence>
                        {status === "error" ? (
                          <Motion.div
                            ref={errorRef}
                            tabIndex={-1}
                            role="alert"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-5 border border-[#f0b9a6]/40 bg-[#f0b9a6]/[0.08] p-4 outline-none"
                          >
                            <p className="flex items-start gap-2 text-sm text-white">
                              <AlertCircle
                                size={17}
                                className="mt-0.5 shrink-0 text-[#f0b9a6]"
                                aria-hidden="true"
                              />
                              Oops, we couldn&rsquo;t send your message. Your
                              details are still here: please try again, or email us directly.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-3 pl-6">
                              <button
                                type="button"
                                onClick={send}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#D4A574] uppercase hover:underline focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none"
                              >
                                <RotateCcw size={13} aria-hidden="true" /> Try
                                again
                              </button>
                            </div>
                          </Motion.div>
                        ) : null}
                      </AnimatePresence>

                      <AnimatedButton
                        type="submit"
                        disabled={status === "sending"}
                        showArrow={status !== "sending"}
                        // Keep focus in the field on mouse down. Otherwise its blur check can
                        // show an error that pushes this button down before the click lands.
                        onMouseDown={(e) => e.preventDefault()}
                        className="mt-3.5 flex h-11 w-full gap-2.5 text-[12px] font-bold tracking-[0.2em] uppercase disabled:opacity-70"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2
                              size={16}
                              className="animate-spin"
                              aria-hidden="true"
                            />
                            Sending…
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </AnimatedButton>

                      <p className="mt-4 text-center text-[12px] font-semibold tracking-[0.16em] text-[#D4A574] uppercase">
                        Typical response time: Under 2 Hours
                      </p>
                      <p className="sr-only" aria-live="polite">
                        {status === "sending" ? "Sending your message…" : ""}
                      </p>
                    </Motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Motion.div>
          <address className="mt-8 flex flex-wrap justify-center gap-x-2 gap-y-1 text-center text-xs leading-relaxed not-italic text-white/65 sm:text-sm">
            <a
              href={PHONE_LINK}
              onClick={() => trackPhoneClick()}
              className="transition-colors hover:text-[#D4A574] focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none"
            >
              {PHONE_DISPLAY}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${EMAIL}`}
              onClick={() => trackEmailClick()}
              className="break-all transition-colors hover:text-[#D4A574] focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:outline-none"
            >
              {EMAIL}
            </a>
            <span aria-hidden="true">·</span>
            <span>{ADDRESS}</span>
          </address>
        </div>
      </section>
    </div>
  );
}

/* ───────────── Pieces ───────────── */

// Reference-style field: pale solid fill and a visible label above it.
const FIELD =
  "block h-[46px] w-full rounded-none border-0 bg-[#f3f0ea] px-3.5 text-[15px] text-[#021732] shadow-[inset_0_-2px_0_transparent] transition-shadow duration-300 outline-none placeholder:text-[12px] placeholder:tracking-[0.16em] placeholder:text-[#021732]/70 focus:shadow-[inset_0_-2px_0_#D4A574] focus-visible:ring-2 focus-visible:ring-[#D4A574] focus-visible:ring-offset-2 focus-visible:ring-offset-[#031d3d] aria-[invalid=true]:shadow-[inset_0_-2px_0_#e07a5f]";

function Field({ id, label, error, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[13px] font-semibold tracking-[0.12em] text-white/85 uppercase"
      >
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error ? (
          <Motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1.5 flex items-start gap-1.5 text-[13px] text-[#f0b9a6]"
          >
            <AlertCircle
              size={14}
              className="mt-[3px] shrink-0"
              aria-hidden="true"
            />
            {error}
          </Motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function SuccessPanel({ name, onReset }) {
  const panelRef = useRef(null);
  // The panel appears after the form fades out, so focus it once it is on screen.
  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  return (
    <Motion.div
      ref={panelRef}
      tabIndex={-1}
      role="status"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#f3f0ea] px-6 py-9 text-center text-[#021732] outline-none sm:px-10"
    >
      <Motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: 0.15,
          type: "spring",
          stiffness: 260,
          damping: 18,
        }}
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4A574] text-[#021732]"
        aria-hidden="true"
      >
        <Check size={22} strokeWidth={2.5} />
      </Motion.span>
      <h2 className="font-display mt-5 text-[1.9rem] leading-tight font-light">
        Thank you{name ? `, ${name}` : ""}!
      </h2>
      <p className="zt-desc zt-desc--ink mx-auto mt-3 max-w-md">
        Your message is on its way to our team in Kigali. We&rsquo;ll reply to
        the email address you gave us.
      </p>
      <p className="mt-4 text-[12px] font-semibold tracking-[0.16em] text-[#8a6236] uppercase">
        Typical response time: Under 2 Hours
      </p>
      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold tracking-[0.12em] text-[#021732] uppercase underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#021732] focus-visible:outline-none"
        >
          Send another message
        </button>
      </div>
    </Motion.div>
  );
}
