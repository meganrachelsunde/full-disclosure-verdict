"use client";

import { useState } from "react";
import type { PracticeAreaVariant } from "@/components/landing-page";

const CONTACT_EMAIL = "megannicolesunde@gmail.com";

type Fields = {
  name: string;
  firm: string;
  email: string;
  phone: string;
  caseType: string;
  description: string;
};

const INITIAL: Fields = {
  name: "",
  firm: "",
  email: "",
  phone: "",
  caseType: "",
  description: "",
};

function buildMailto(fields: Fields, variant: PracticeAreaVariant) {
  const subject = `Case screening request (${variant}) — ${fields.firm || fields.name}`;
  const body = [
    `Name: ${fields.name}`,
    fields.firm ? `Firm: ${fields.firm}` : null,
    `Email: ${fields.email}`,
    fields.phone ? `Phone: ${fields.phone}` : null,
    fields.caseType ? `Case type: ${fields.caseType}` : null,
    "",
    "Description:",
    fields.description || "(none provided)",
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function inputClasses() {
  return "w-full rounded-md border border-white/15 bg-obsidian/40 px-3 py-2.5 text-sm text-ivory placeholder:text-smoke/60 transition-colors focus:border-gold/50 focus:outline-none";
}

type Status = "idle" | "sending" | "sent" | "fallback";
type Step = 0 | 1;

const RAIL = ["Contact", "Case", "Screening"] as const;

export function IntakeForm({
  variant,
  caseTypePlaceholder,
  identifyingDetailsWarning,
  responseNote,
}: {
  variant: PracticeAreaVariant;
  caseTypePlaceholder: string;
  identifyingDetailsWarning: string;
  responseNote: string;
}) {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [step, setStep] = useState<Step>(0);
  const [touched, setTouched] = useState(false);
  // Hidden from people; bots that fill every field fill this one too.
  const [trap, setTrap] = useState("");

  const done = status === "sent" || status === "fallback";
  const railIndex = done ? 2 : step;
  const contactValid =
    fields.name.trim() !== "" && /\S+@\S+\.\S+/.test(fields.email);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  function next() {
    setTouched(true);
    if (contactValid) setStep(1);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 0) {
      next();
      return;
    }
    // One send per filled-in form: a second click after "Sent" does nothing.
    if (status === "sending" || status === "sent") return;
    if (!contactValid) {
      setStep(0);
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, variant, website: trap }),
      });
      if (!res.ok) throw new Error("send failed");
      setFields(INITIAL);
      setStatus("sent");
    } catch {
      window.location.href = buildMailto(fields, variant);
      setStatus("fallback");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel relative overflow-hidden p-5 sm:p-7">
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="intake-website">Leave this field empty</label>
        <input
          id="intake-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      {/* Progress rail: replaces the three stacked step cards */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Progress">
        {RAIL.map((label, i) => {
          const state = i < railIndex ? "past" : i === railIndex ? "now" : "next";
          return (
            <li key={label} aria-current={state === "now" ? "step" : undefined}>
              <button
                type="button"
                disabled={done || i === 2 || (i === 1 && !contactValid)}
                onClick={() => (i === 1 ? next() : setStep(0))}
                className="group block w-full text-left disabled:cursor-default"
              >
                <span
                  className={`block h-[2px] rounded-full transition-colors duration-500 ${
                    state === "next" ? "bg-white/10" : "bg-gold/80"
                  }`}
                />
                <span className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-[10px] text-smoke">0{i + 1}</span>
                  <span
                    className={`text-xs tracking-wide transition-colors ${
                      state === "now" ? "text-ivory" : "text-smoke"
                    }`}
                  >
                    {label}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-6">
        {done ? (
          <div key="done" className="intake-pane py-2">
            <p className="font-display text-xl text-ivory">
              {status === "sent" ? "Received." : "Opening your email."}
            </p>
            <p className="mt-2 text-sm leading-6 text-smoke" aria-live="polite">
              {status === "sent"
                ? `Reviewed within one business day. ${responseNote}`
                : `Your email client should open with these details. If nothing opens, send them to ${CONTACT_EMAIL}.`}
            </p>
          </div>
        ) : step === 0 ? (
          <div key="contact" className="intake-pane grid grid-cols-2 gap-x-3 gap-y-4">
            <Field id="intake-name" label="Name" className="col-span-2 sm:col-span-1"
              invalid={touched && fields.name.trim() === ""}>
              <input id="intake-name" type="text" autoComplete="name" value={fields.name}
                onChange={(e) => update("name", e.target.value)} className={inputClasses()} />
            </Field>
            <Field id="intake-email" label="Email" className="col-span-2 sm:col-span-1"
              invalid={touched && !/\S+@\S+\.\S+/.test(fields.email)}>
              <input id="intake-email" type="email" autoComplete="email" inputMode="email"
                value={fields.email} onChange={(e) => update("email", e.target.value)}
                className={inputClasses()} />
            </Field>
            <Field id="intake-firm" label="Firm" optional>
              <input id="intake-firm" type="text" autoComplete="organization" value={fields.firm}
                onChange={(e) => update("firm", e.target.value)} className={inputClasses()} />
            </Field>
            <Field id="intake-phone" label="Phone" optional>
              <input id="intake-phone" type="tel" autoComplete="tel" value={fields.phone}
                onChange={(e) => update("phone", e.target.value)} className={inputClasses()} />
            </Field>
          </div>
        ) : (
          <div key="case" className="intake-pane grid gap-y-4">
            <Field id="intake-case-type" label="Case type" optional>
              <input id="intake-case-type" type="text" placeholder={caseTypePlaceholder}
                value={fields.caseType} onChange={(e) => update("caseType", e.target.value)}
                className={inputClasses()} />
            </Field>
            <Field id="intake-description" label="Brief description" optional>
              <textarea id="intake-description" rows={3} value={fields.description}
                onChange={(e) => update("description", e.target.value)}
                className={`resize-none ${inputClasses()}`} />
              <p className="mt-1.5 text-[11px] leading-5 text-smoke">{identifyingDetailsWarning}</p>
            </Field>
          </div>
        )}
      </div>

      {!done && (
        <div className="mt-6 flex items-center gap-3">
          {step === 1 && (
            <button type="button" onClick={() => setStep(0)}
              className="rounded-md border border-white/15 px-4 py-2.5 text-sm text-smoke transition-colors hover:text-ivory">
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex flex-1 items-center justify-center rounded-md bg-ivory px-5 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-ivory/90 disabled:opacity-60 sm:flex-none"
          >
            {step === 0 ? "Continue" : status === "sending" ? "Sending…" : "Send screening request"}
          </button>
          <p className="hidden text-xs text-smoke sm:block">Nothing is uploaded.</p>
        </div>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  optional,
  invalid,
  className = "",
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  invalid?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`${className} ${invalid ? "[&_input]:border-gold/60" : ""}`}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-xs font-medium text-ivory">
        {label}
        {optional && <span className="text-[10px] font-normal text-smoke">optional</span>}
      </label>
      {children}
    </div>
  );
}
