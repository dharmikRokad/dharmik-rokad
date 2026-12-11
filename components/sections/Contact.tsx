"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
} from "lucide-react";

function LinkedinOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubOutlineIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}
import { CONTACT_SECTION, FOOTER_CONTENT } from "@/content/contact";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { useOptionalPortfolioFlow } from "@/components/sections/PortfolioFlowContext";
import { contactSchema } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

type FieldName =
  | "name"
  | "email"
  | "projectType"
  | "budget"
  | "timeline"
  | "message";

export function Contact() {
  const flow = useOptionalPortfolioFlow();
  const [userProjectType, setUserProjectType] = useState<string | null>(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    budget: CONTACT_SECTION.budgetRanges[1] as string,
    timeline: CONTACT_SECTION.timelines[1] as string,
    message: "",
    companyWebsite: "", // Honeypot
  });

  const effectiveProjectType =
    userProjectType ??
    flow?.selectedProjectType ??
    (CONTACT_SECTION.projectTypes[0] as string);

  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const startedRef = useRef(false);
  const stitchLineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const win = window as unknown as {
      onTurnstileSuccess?: (token: string) => void;
    };
    win.onTurnstileSuccess = (token: string) => setTurnstileToken(token);
    return () => {
      delete win.onTurnstileSuccess;
    };
  }, []);

  // Animate final thread stitch on success (I-13)
  useEffect(() => {
    if (!submitted || prefersReducedMotion()) return;
    const line = stitchLineRef.current;
    if (!line) return;

    void (async () => {
      const { gsap } = await loadGsap();
      gsap.fromTo(
        line,
        { strokeDashoffset: 280 },
        { strokeDashoffset: 0, duration: 0.7, ease: "power2.out" }
      );
    })();
  }, [submitted]);

  const markFormStart = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("form_start");
    }
  };

  const clearFieldError = (field: FieldName) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (serverError) setServerError(null);
  };

  const validateField = (field: FieldName, val: string) => {
    const schema = contactSchema.shape[field];
    const res = schema.safeParse(val);
    setErrors((prev) => {
      const next = { ...prev };
      if (res.success) {
        delete next[field];
      } else {
        next[field] = res.error.issues[0]?.message ?? "Invalid value";
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const parsed = contactSchema.safeParse({
      ...values,
      projectType: effectiveProjectType,
      turnstileToken: turnstileToken || undefined,
    });

    if (!parsed.success) {
      const nextErrors: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      trackEvent("form_error", { stage: "client" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          projectType: effectiveProjectType,
          turnstileToken: turnstileToken || undefined,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        errors?: Partial<Record<FieldName, string>>;
      };

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error ?? "Something went wrong. Please try again.");
        trackEvent("form_error", { stage: "server", status: res.status });
        return;
      }

      setSubmitted(true);
      trackEvent("form_submit", { projectType: effectiveProjectType });
    } catch {
      setServerError("Network error. Please try again or email directly.");
      trackEvent("form_error", { stage: "network" });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const inputClass =
    "mt-2 w-full border border-band-ink/35 bg-band-surface px-4 py-3 text-band-ink placeholder:text-band-ink-soft/60 focus:border-accent focus:outline-none";

  return (
    <section
      id="contact"
      data-stitch="contact"
      className="bg-band-bg text-band-ink pt-20 pb-8 md:pt-28 md:pb-10"
    >
      <div className="woven-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 5 columns: Headline + Direct Contact Channels (only live here) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <Reveal>
              <p className="font-label text-band-ink-soft">
                {CONTACT_SECTION.eyebrow}
              </p>
              <h2 className="text-h2 mt-3 text-band-ink">
                {CONTACT_SECTION.heading}
              </h2>
              <p className="mt-5 max-w-md text-band-ink-soft">
                {CONTACT_SECTION.intro}
              </p>
            </Reveal>

            <div className="border-t border-dashed border-band-ink/25 pt-8">
              <p className="font-label text-band-ink-soft mb-4">
                Direct channels
              </p>
              <ul className="flex flex-wrap gap-3">
                {CONTACT_SECTION.directLinks.map((item) => {
                  const Icon =
                    item.id === "email"
                      ? Mail
                      : item.id === "whatsapp"
                        ? MessageCircle
                        : item.id === "linkedin"
                          ? LinkedinOutlineIcon
                          : GithubOutlineIcon;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        aria-label={item.label}
                        target={item.id === "email" ? undefined : "_blank"}
                        rel={
                          item.id === "email"
                            ? undefined
                            : "noopener noreferrer"
                        }
                        className="group inline-flex h-11 items-center gap-2.5 border border-band-ink/35 bg-band-surface px-4 font-label text-band-ink transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-[#1B2A4A]"
                      >
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100"
                          strokeWidth={1.5}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right 7 columns: Form or Stitch-Complete State */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-band-ink/35 bg-band-surface p-8 md:p-12"
              >
                <svg
                  viewBox="0 0 280 16"
                  className="h-4 w-full max-w-[280px] overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    ref={stitchLineRef}
                    x1="0"
                    y1="8"
                    x2="264"
                    y2="8"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeDasharray="280"
                    strokeDashoffset={prefersReducedMotion() ? "0" : "280"}
                  />
                  <circle
                    cx="272"
                    cy="8"
                    r="5"
                    fill="var(--accent)"
                    stroke="var(--band-ink)"
                    strokeWidth="1.5"
                  />
                </svg>

                <div className="mt-6 flex items-center gap-2 text-accent">
                  <Check className="h-5 w-5" strokeWidth={1.5} />
                  <span className="font-label">Delivered</span>
                </div>

                <h3 className="font-display mt-3 text-3xl text-band-ink">
                  {CONTACT_SECTION.successTitle}
                </h3>
                <p className="mt-3 text-band-ink-soft">
                  {CONTACT_SECTION.successBody}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-band-ink/25 bg-band-surface p-6 md:p-10 space-y-6"
              >
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.companyWebsite}
                    onChange={(e) =>
                      setValues((v) => ({
                        ...v,
                        companyWebsite: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-label text-band-ink-soft"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onFocus={markFormStart}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        clearFieldError("name");
                      }}
                      onBlur={(e) => validateField("name", e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className={inputClass}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-sm text-band-flag">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-label text-band-ink-soft"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={values.email}
                      onFocus={markFormStart}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        clearFieldError("email");
                      }}
                      onBlur={(e) => validateField("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className={inputClass}
                      placeholder="you@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-sm text-band-flag">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="font-label text-band-ink-soft"
                    >
                      Project type
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={effectiveProjectType}
                      onFocus={markFormStart}
                      onChange={(e) => setUserProjectType(e.target.value)}
                      className={inputClass}
                    >
                      {CONTACT_SECTION.projectTypes.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="font-label text-band-ink-soft"
                    >
                      Budget range
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={values.budget}
                      onFocus={markFormStart}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, budget: e.target.value }))
                      }
                      className={inputClass}
                    >
                      {CONTACT_SECTION.budgetRanges.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-timeline"
                      className="font-label text-band-ink-soft"
                    >
                      Timeline
                    </label>
                    <select
                      id="contact-timeline"
                      name="timeline"
                      value={values.timeline}
                      onFocus={markFormStart}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, timeline: e.target.value }))
                      }
                      className={inputClass}
                    >
                      {CONTACT_SECTION.timelines.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-label text-band-ink-soft"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onFocus={markFormStart}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      clearFieldError("message");
                    }}
                    onBlur={(e) => validateField("message", e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    className={inputClass}
                    placeholder="What are you building or hiring for?"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-sm text-band-flag">
                      {errors.message}
                    </p>
                  )}
                </div>

                {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && (
                  <div
                    className="cf-turnstile"
                    data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
                    data-callback="onTurnstileSuccess"
                  />
                )}

                {serverError && (
                  <p role="alert" className="text-sm text-band-flag">
                    {serverError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <Button type="submit" variant="band" disabled={submitting}>
                    {submitting ? "Sending…" : "Send note"}
                  </Button>
                  <span className="font-label text-band-ink-soft">
                    Reply within {CONTACT_SECTION.replySla}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-12 flex flex-col justify-between gap-4 border-t border-dashed border-band-ink/25 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-6 font-label text-band-ink-soft">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              Press
              <kbd className="border border-band-ink/40 px-1.5 py-0.5 text-[10px] text-band-ink">
                R
              </kbd>
              to hot reload
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-label text-band-ink hover:text-accent transition-colors cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="h-3 w-3 rounded-full border border-band-ink bg-accent"
            />
            {FOOTER_CONTENT.backToTopLabel}
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </footer>
      </div>
    </section>
  );
}
