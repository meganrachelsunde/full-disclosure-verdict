"use client";

import { useState } from "react";

// One switch flips every row at once, so the contrast reads in a tap
// instead of a side-by-side read. Same rows for both practice areas.
const ROWS = [
  { label: "Output", typical: "A score", fdv: "Both entries, cited" },
  { label: "Conflicts", typical: "Quietly resolved", fdv: "Shown side by side" },
  { label: "Reasoning", typical: "Hidden", fdv: "Traceable to source" },
  { label: "Uncertainty", typical: "Absorbed", fdv: "Stated plainly" },
  { label: "Result", typical: "A verdict", fdv: "A record you can check" },
] as const;

type Side = "typical" | "fdv";

// `variant` is accepted for call-site compatibility; both practice
// areas share the same rows.
export function DifferentiationToggle(props: {
  variant?: "dental" | "litigation";
}) {
  void props;
  const [side, setSide] = useState<Side>("fdv");

  const option = (value: Side, label: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={side === value}
      onClick={() => setSide(value)}
      className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
        side === value
          ? value === "fdv"
            ? "bg-ivory text-obsidian"
            : "bg-white/15 text-ivory"
          : "text-smoke hover:text-ivory"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="mt-8">
      <div
        role="radiogroup"
        aria-label="Compare output"
        className="flex w-full max-w-md gap-1 rounded-lg border border-white/[0.1] bg-white/[0.03] p-1"
      >
        {option("typical", "Typical tools")}
        {option("fdv", "Full Disclosure")}
      </div>

      <dl className="mt-6 border-t border-white/[0.08]" aria-live="polite">
        {ROWS.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-b border-white/[0.08] py-4"
          >
            <dt className="font-mono text-[0.7rem] uppercase tracking-wider text-smoke">
              {row.label}
            </dt>
            <dd
              key={side}
              className={`compare-flip text-base ${
                side === "fdv" ? "text-ivory" : "text-smoke"
              }`}
            >
              {row[side]}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
