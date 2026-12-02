"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getWhatsAppUrl } from "@/lib/utils";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  validateContactInput,
} from "@/lib/validation";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import MotionIcon3D from "@/components/ui/MotionIcon3D";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const INITIAL_FORM = {
  name: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  budgetRange: BUDGET_RANGES[1],
  message: "",
  website: "", // honeypot
};

const INPUT_CLASS =
  "w-full min-h-[46px] rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#07090F]/80 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 transition-colors";

export default function Contact({ hideHeading = false }) {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setToast({
        tone: "success",
        text: `Copied ${PROFILE.email} to clipboard.`,
      });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setToast({
        tone: "error",
        text: `Could not copy automatically — email is ${PROFILE.email}`,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateContactInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setToast({
        tone: "error",
        text: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok || !result.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setStatus("idle");
        setToast({
          tone: "error",
          text:
            result.error ||
            "Could not send message right now. Please try WhatsApp or direct email.",
        });
        return;
      }

      setStatus("success");
      setForm(INITIAL_FORM);
      setToast({
        tone: "success",
        text:
          result.message ||
          "Inquiry sent! I will get back to you within 24 hours.",
      });
    } catch {
      setStatus("idle");
      setToast({
        tone: "error",
        text: "Network error while sending. Please try WhatsApp or direct email.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-indigo-50/50 py-12 dark:bg-[#0B101F]/85 md:bg-transparent md:dark:bg-transparent sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <SectionHeading
            eyebrow="Contact"
            title="Have a project in mind?"
            description="Share what you're building and your rough timeline. I respond to every serious inquiry within 24 hours."
          />
        )}

        <div className={hideHeading ? "grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12" : "mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12"}>
          {/* Contact Form */}
          <Reveal className="min-w-0 lg:col-span-7">
            <Card spotlight={false} className="p-4 sm:p-8">
              {status === "success" ? (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <MotionIcon3D size="lg" tone="emerald">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </MotionIcon3D>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    Message received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                    Thanks for reaching out. I&apos;ll review your brief and reply
                    at your email shortly. For faster discussion, feel free to
                    ping me on WhatsApp.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button
                      variant="secondary"
                      onClick={() => setStatus("idle")}
                    >
                      Send another message
                    </Button>
                    <Button href={getWhatsAppUrl()} external>
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Chat on WhatsApp
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field hidden from human users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange("website")}
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        value={form.name}
                        onChange={handleChange("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        className={INPUT_CLASS}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs text-rose-500"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="aarav@company.com"
                        value={form.email}
                        onChange={handleChange("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        className={INPUT_CLASS}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs text-rose-500"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Project type
                      </label>
                      <select
                        id="contact-type"
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange("projectType")}
                        aria-invalid={Boolean(errors.projectType)}
                        className={INPUT_CLASS}
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1.5 text-xs text-rose-500">
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Budget range
                      </label>
                      <select
                        id="contact-budget"
                        name="budgetRange"
                        value={form.budgetRange}
                        onChange={handleChange("budgetRange")}
                        aria-invalid={Boolean(errors.budgetRange)}
                        className={INPUT_CLASS}
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                      {errors.budgetRange && (
                        <p className="mt-1.5 text-xs text-rose-500">
                          {errors.budgetRange}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="What are you building, key features needed, and your target launch timeline?"
                      value={form.message}
                      onChange={handleChange("message")}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "contact-message-error" : undefined
                      }
                      className={`${INPUT_CLASS} min-h-[128px] resize-y py-3`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs text-rose-500"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "submitting"}
                    className="w-full"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Sending inquiry...
                      </>
                    ) : (
                      <>
                        Send inquiry
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </Card>
          </Reveal>

          {/* Direct Channels & Resume */}
          <Reveal delay={0.08} className="min-w-0 space-y-5 lg:col-span-5">
            <Card className="p-4 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                Direct channels
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Prefer a quick chat? Reach me directly on WhatsApp or email.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors hover:bg-emerald-500/15 sm:px-4 sm:text-sm"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <MotionIcon3D size="xs" tone="emerald">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    </MotionIcon3D>
                    <span className="truncate">WhatsApp ({PROFILE.phoneDisplay})</span>
                  </span>
                  <span className="shrink-0 text-[11px] sm:text-xs">Fastest reply →</span>
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-4 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-indigo-400/50"
                  >
                    <MotionIcon3D size="xs">
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    </MotionIcon3D>
                    Email directly
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] px-4 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-indigo-400/50"
                  >
                    {copied ? (
                      <>
                        <MotionIcon3D size="xs" tone="emerald">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </MotionIcon3D>
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <MotionIcon3D size="xs">
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        </MotionIcon3D>
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>

                <Button
                  href={PROFILE.resumeUrl}
                  download="Shubham_Singh_Resume.pdf"
                  variant="secondary"
                  className="w-full"
                >
                  <MotionIcon3D size="xs">
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  </MotionIcon3D>
                  Download Resume (PDF)
                </Button>
              </div>
            </Card>

            <Card className="p-4 sm:p-7">
              <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Profiles
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] px-4 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-indigo-400/50"
                >
                  <MotionIcon3D size="xs" floatDelay={0.2}>
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  </MotionIcon3D>
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] px-4 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-indigo-400/50"
                >
                  <MotionIcon3D size="xs" floatDelay={0.5}>
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  </MotionIcon3D>
                  LinkedIn
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Based in {PROFILE.location} (IST / UTC+5:30). Comfortable
                overlapping with US, UK, EU, and APAC schedules.
              </p>
            </Card>
          </Reveal>
        </div>
      </div>

      {/* Accessible toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={`fixed bottom-20 left-4 right-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-xl backdrop-blur-xl sm:bottom-6 sm:left-auto sm:right-6 ${
              toast.tone === "success"
                ? "border-emerald-500/35 bg-emerald-950/90 text-emerald-100"
                : "border-rose-500/35 bg-rose-950/90 text-rose-100"
            }`}
          >
            <span>{toast.text}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
