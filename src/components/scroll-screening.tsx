"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

// Scroll-driven walk through the five capabilities. On wide screens a
// sticky "case file" panel sits beside the step text and changes as each
// step crosses the middle of the viewport. On small screens it falls back
// to a plain stacked list. Every entry in the panel is fictional and
// generic — no real party, patient, or case information.

export type ScreeningStep = {
  icon: ReactNode;
  title: string;
  description: string;
};

// Fictional documents. `order` is chronological position; the inventory
// view shows them in received order (array order), the later views in
// chronological order.
const docs = [
  { label: "Progress note", date: "06/2023", pages: 4, order: 2, cite: "p. 3" },
  { label: "Intake form", date: "01/2023", pages: 2, order: 0, cite: "p. 1" },
  { label: "Imaging report", date: "09/2023", pages: 6, order: 3, cite: "p. 2" },
  { label: "Referral letter", date: "02/2023", pages: 1, order: 1, cite: "p. 1" },
  { label: "Follow-up note", date: "09/2023", pages: 3, order: 4, cite: "p. 2" },
];

const ROW = 52; // px per row in the panel
const GAP_AFTER = 1; // gap opens after chronological position 1
const CONFLICT = new Set([3, 4]); // chronological positions that conflict

export function ScrollScreening({ steps }: { steps: ScreeningStep[] }) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = Number((entry.target as HTMLElement).dataset.step);
            setActive(i);
          }
        }
      },
      // A thin band across the middle of the viewport decides the step.
      { rootMargin: "-45% 0px -45% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      {/* Step text */}
      <div>
        {steps.map(({ icon, title, description }, i) => (
          <div
            key={title}
            data-step={i}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className={`screening-step flex min-h-0 flex-col justify-center border-l-2 py-6 pl-6 lg:min-h-[60vh] lg:py-0 ${
              active === i ? "border-gold" : "border-white/[0.08]"
            }`}
            data-active={active === i}
          >
            <span className="font-mono text-xs uppercase tracking-wider text-smoke">
              {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
            </span>
            <span className="mt-4 block">{icon}</span>
            <h3 className="mt-4 font-display text-2xl text-ivory">{title}</h3>
            <p className="mt-3 max-w-md text-base leading-7 text-smoke">
              {description}
            </p>
          </div>
        ))}
      </div>

      {/* Sticky case-file panel (wide screens only) */}
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-[15vh]">
          <CaseFilePanel step={active} total={steps.length} />
        </div>
      </div>
    </div>
  );
}

function CaseFilePanel({ step, total }: { step: number; total: number }) {
  const chronological = step >= 1;
  const showGap = step >= 2;
  const showConflict = step >= 3;
  const showCites = step >= 4;

  // Vertical slot for each document in the current view.
  const slot = (receivedIndex: number) => {
    const d = docs[receivedIndex];
    const pos = chronological ? d.order : receivedIndex;
    const extra = showGap && chronological && pos > GAP_AFTER ? ROW : 0;
    return pos * ROW + extra;
  };

  const height = docs.length * ROW + (showGap ? ROW : 0);

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-smoke">
        <span>Fictional case file</span>
        <span>
          {["Received", "In order", "Gaps", "Conflicts", "Cited"][step]}
        </span>
      </div>

      {/* Progress rail */}
      <div className="mt-4 flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`screening-transition h-0.5 flex-1 rounded-full ${
              i <= step ? "bg-gold" : "bg-white/10"
            }`}
          />
        ))}
      </div>

      <div
        className="screening-transition relative mt-6"
        style={{ height }}
      >
        {/* Timeline spine */}
        <span
          className={`screening-transition absolute bottom-3 left-[7px] top-3 w-px bg-gold/40 ${
            chronological ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Gap marker */}
        <div
          className={`screening-transition absolute left-6 right-0 flex items-center rounded-md border border-dashed border-gold/50 px-4 text-xs text-gold ${
            showGap ? "opacity-100" : "opacity-0"
          }`}
          style={{ top: (GAP_AFTER + 1) * ROW + 6, height: ROW - 12 }}
        >
          No record found · 03/2023 – 05/2023
        </div>

        {docs.map((d, i) => {
          const conflict = showConflict && CONFLICT.has(d.order);
          return (
            <div
              key={d.label}
              className="screening-transition absolute left-0 right-0 flex items-center gap-4"
              style={{
                transform: `translateY(${slot(i)}px)`,
                height: ROW - 12,
              }}
            >
              <span
                className={`screening-transition size-[15px] shrink-0 rounded-full border ${
                  chronological
                    ? conflict
                      ? "border-gold bg-gold"
                      : "border-gold bg-obsidian"
                    : "border-white/20 bg-transparent"
                }`}
              />
              <div
                className={`screening-transition flex h-full flex-1 items-center justify-between rounded-md border px-4 text-sm ${
                  conflict
                    ? "border-gold/70 bg-gold/[0.08]"
                    : "border-white/[0.08] bg-white/[0.02]"
                }`}
              >
                <span className="text-ivory">{d.label}</span>
                <span className="flex items-center gap-3 font-mono text-xs text-smoke">
                  {conflict && <span className="text-gold">conflict</span>}
                  <span>{chronological ? d.date : `${d.pages} pp`}</span>
                  <span
                    className={`screening-transition rounded border border-gold/50 px-1.5 py-0.5 text-gold ${
                      showCites ? "opacity-100" : "w-0 overflow-hidden border-0 px-0 opacity-0"
                    }`}
                  >
                    {d.cite}
                  </span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 font-mono text-[11px] text-smoke">
        {
          [
            "5 documents · 16 pages, in the order received",
            "Rebuilt in date order",
            "A three-month break, flagged for follow-up",
            "Two entries disagree. Both stay on the record.",
            "Every entry tied to its page, ready for review",
          ][step]
        }
      </p>
    </div>
  );
}
