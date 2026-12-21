"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  season: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  phone: "",
  interest: "Everest Base Camp Classic Trek",
  season: "March to May (Spring)",
  message: "",
};

export function ContactForm() {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [shakeKey, setShakeKey] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 10) {
      next.message =
        "Please share a few trip details (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    } else {
      setShakeKey((k) => k + 1);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl bg-emerald-50 p-8 text-center ring-1 ring-emerald-200"
      >
        {/* Animated SVG Success Tick */}
        <svg
          viewBox="0 0 64 64"
          className="mx-auto h-16 w-16 text-emerald-600"
          fill="none"
          aria-hidden="true"
        >
          <motion.circle
            cx="32"
            cy="32"
            r="28"
            stroke="currentColor"
            strokeWidth="3"
            initial={prefersReduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
          <motion.path
            d="M20 33 L28 41 L45 24"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={prefersReduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.35, delay: 0.3, ease: "easeOut" }}
          />
        </svg>

        <h3 className="mt-4 font-heading text-xl font-bold text-navy">
          Enquiry Received (Demo Preview)
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-navy/75">
          Thank you, <strong className="font-semibold">{form.name}</strong>.
          This is a frontend-only demo, so no email was sent to a server. Your
          validation and enquiry flow for{" "}
          <strong className="font-semibold">{form.interest}</strong> succeeded!
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setErrors({});
            setSubmitted(false);
          }}
          className="mt-6 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-sky active:scale-95"
        >
          Send Another Demo Enquiry
        </button>
      </div>
    );
  }

  return (
    <motion.form
      key={shakeKey}
      animate={
        !prefersReduced && shakeKey > 0
          ? { x: [0, -8, 8, -5, 5, 0] }
          : undefined
      }
      transition={{ duration: 0.35 }}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Floating Label: Name */}
        <div>
          <div className="relative">
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder=" "
              className="peer w-full rounded-xl border border-navy/15 bg-slate-50 px-4 pb-2.5 pt-6 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            />
            <label
              htmlFor="contact-name"
              className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold text-navy/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-sky"
            >
              Full Name *
            </label>
          </div>
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        {/* Floating Label: Email */}
        <div>
          <div className="relative">
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder=" "
              className="peer w-full rounded-xl border border-navy/15 bg-slate-50 px-4 pb-2.5 pt-6 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
            />
            <label
              htmlFor="contact-email"
              className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold text-navy/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-sky"
            >
              Email Address *
            </label>
          </div>
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Floating Label: Phone */}
        <div className="relative">
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder=" "
            className="peer w-full rounded-xl border border-navy/15 bg-slate-50 px-4 pb-2.5 pt-6 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
          />
          <label
            htmlFor="contact-phone"
            className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold text-navy/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-sky"
          >
            Phone / WhatsApp (Optional)
          </label>
        </div>

        <div>
          <label
            htmlFor="contact-season"
            className="block text-xs font-semibold text-navy/70"
          >
            Preferred Season
          </label>
          <select
            id="contact-season"
            value={form.season}
            onChange={(e) => setForm({ ...form, season: e.target.value })}
            className="mt-1 w-full rounded-xl border border-navy/15 bg-slate-50 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
          >
            <option value="March to May (Spring)">March to May (Spring)</option>
            <option value="September to November (Autumn)">
              September to November (Autumn)
            </option>
            <option value="Flexible / Other Dates">
              Flexible / Other Dates
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-interest"
          className="block text-xs font-semibold text-navy/70"
        >
          Trip or Activity Interest
        </label>
        <select
          id="contact-interest"
          value={form.interest}
          onChange={(e) => setForm({ ...form, interest: e.target.value })}
          className="mt-1 w-full rounded-xl border border-navy/15 bg-slate-50 px-4 py-3 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
        >
          <option value="Everest Base Camp Classic Trek">
            Everest Base Camp Classic Trek
          </option>
          <option value="Annapurna Base Camp Sanctuary">
            Annapurna Base Camp Sanctuary
          </option>
          <option value="Kathmandu, Pokhara & Chitwan Explorer">
            Kathmandu, Pokhara &amp; Chitwan Explorer
          </option>
          <option value="Upper Mustang Overland & Cultural Tour">
            Upper Mustang Overland &amp; Cultural Tour
          </option>
          <option value="Chitwan Wildlife & Lumbini Peace Trail">
            Chitwan Wildlife &amp; Lumbini Peace Trail
          </option>
          <option value="Rara Lake Alpine Wilderness">
            Rara Lake Alpine Wilderness
          </option>
          <option value="Heritage of Nepal Cultural Circuit">
            Heritage of Nepal Cultural Circuit
          </option>
        </select>
      </div>

      {/* Floating Label: Message */}
      <div>
        <div className="relative">
          <textarea
            id="contact-message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder=" "
            className="peer w-full rounded-xl border border-navy/15 bg-slate-50 px-4 pb-2.5 pt-6 text-sm text-navy focus:border-sky focus:bg-white focus:outline-none"
          />
          <label
            htmlFor="contact-message"
            className="pointer-events-none absolute left-4 top-2 text-[11px] font-semibold text-navy/60 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-sky"
          >
            Trip Details &amp; Questions *
          </label>
        </div>
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-sunset px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-sunset/90 active:scale-[0.97] sm:w-auto"
      >
        <Send className="h-4 w-4" />
        Send Enquiry
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </motion.form>
  );
}
