import Link from "next/link";
import {
  FileStack,
  GitCommitVertical,
  SearchX,
  ShieldAlert,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EvidencePlanes } from "@/components/evidence-planes";
import { PayButton } from "@/components/pay-button";
import { HeroBookVideo } from "@/components/hero-book-video";
import { Reveal } from "@/components/reveal";
import { ScrollScreening } from "@/components/scroll-screening";
import { DemonstrationExplorer } from "@/components/demonstration-explorer";
import { DifferentiationToggle } from "@/components/differentiation-toggle";
import { IntakeForm } from "@/components/intake-form";
import { PracticeAreaTabs } from "@/components/practice-area-tabs";
import { LitigationExamination } from "@/components/litigation-examination";

export type PracticeAreaVariant = "dental" | "litigation";

const discernmentPoints = [
  "Evidence stays separate from assertion.",
  "Inference stays separate from fact.",
  "Contradictions are preserved, not resolved.",
  "Missing evidence is never counted as proof.",
  "Uncertainty stays visible until a qualified human resolves it.",
  "Both sides’ findings get the same scrutiny.",
];

const capabilities = [
  {
    icon: FileStack,
    title: "Inventory",
    description: "Every document, counted and indexed.",
  },
  {
    icon: GitCommitVertical,
    title: "Chronology",
    description: "Events in order, each tied to its page.",
  },
  {
    icon: SearchX,
    title: "Gaps",
    description: "What should be there and isn’t, flagged.",
  },
  {
    icon: ShieldAlert,
    title: "Contradictions",
    description: "Conflicts shown side by side, not settled.",
  },
  {
    icon: Users,
    title: "Handoff",
    description: "Cited and ready for counsel or an expert.",
  },
];

const accountabilityTags = [
  {
    label: "Source",
    description:
      "Every finding cites its document and page.",
  },
  {
    label: "Chronology",
    description:
      "Findings stay in sequence, never reordered to fit a story.",
  },
  {
    label: "Reasoning path",
    description:
      "The steps from document to finding stay visible.",
  },
  {
    label: "Confidence level",
    description:
      "Each finding is marked supported, contradicted, incomplete, or unresolved.",
  },
  {
    label: "Unresolved conflicts",
    description:
      "Conflicting sources stay side by side, unsettled.",
  },
];

// Credentials held by Megan Sunde, grouped by what each one qualifies.
// Every entry is a credential actually issued and on file — no titles are
// implied, inferred, or rounded up.
const credentials = [
  {
    field: "Legal research",
    items: [
      "Jury Research Analyst Certification",
      "Juror and open-source research methodology",
    ],
  },
  {
    field: "Clinical record",
    items: [
      "Minnesota Licensed Dental Assistant",
      "DANB — Radiation Health and Safety",
      "DANB — Infection Control",
      "15+ years clinical practice",
    ],
  },
  {
    field: "Method",
    items: [
      "AI Fluency: Framework & Foundations — Anthropic",
      "Delegation · Description · Discernment · Diligence",
    ],
  },
];

const content: Record<
  PracticeAreaVariant,
  {
    heroSubline: string;
    nextStepParagraph: string;
    getStartedStep3: string;
    caseTypePlaceholder: string;
    identifyingDetailsWarning: string;
    outOfScope: string[];
    demoBadge: string;
    demoDisclaimer: string;
  }
> = {
  dental: {
    heroSubline:
      "Dental and medical records, screened by a dental professional with 15+ years in practice.",
    nextStepParagraph:
      "We don’t replace an expert witness. We give you a source-linked read so you can decide whether to retain one, and can introduce a vetted dental expert if the record calls for it.",
    getStartedStep3:
      "Your results, plus a dental expert introduction if needed.",
    caseTypePlaceholder: "e.g., dental malpractice",
    identifyingDetailsWarning:
      "No patient names or other identifying details, please — do not enter real records here or in the email this opens.",
    outOfScope: ["Provide legal advice", "Diagnose patients"],
    demoBadge: "Fictional demonstration — no patient information",
    demoDisclaimer:
      "Every name, date, and entry below is fabricated for illustration only. No real patient, provider, or case information appears anywhere in this demonstration.",
  },
  litigation: {
    heroSubline:
      "For plaintiff and defense counsel — any case type, any party.",
    nextStepParagraph:
      "We don’t replace an expert witness. We give you a source-linked read so you can decide whether to retain one, and can introduce a vetted expert if the record calls for it.",
    getStartedStep3:
      "Your results, plus an expert introduction if needed.",
    caseTypePlaceholder: "e.g., personal injury, medical malpractice, contract dispute",
    identifyingDetailsWarning:
      "No client, party, or other identifying details, please — do not enter real records here or in the email this opens.",
    outOfScope: [
      "Provide legal advice",
      "Provide diagnostic or clinical opinions",
    ],
    demoBadge: "Fictional demonstration — no real party information",
    demoDisclaimer:
      "Every name, date, and entry below is fabricated for illustration only. No real party, provider, or case information appears anywhere in this demonstration.",
  },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
      {children}
    </p>
  );
}

export function LandingPage({ variant }: { variant: PracticeAreaVariant }) {
  const copy = content[variant];

  // Card payment is offered only once a live Stripe key is present. A test
  // key would send a real client to a Checkout page that rejects their card,
  // so until then the pricing card routes to intake instead. Swapping the
  // key in the environment turns the pay button back on by itself.
  const paymentsLive =
    process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_") ?? false;

  return (
    <div className="relative isolate flex flex-1 flex-col">
      <HeroBookVideo />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <header className="glass-chrome sticky top-0 z-40 border-b border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-display text-sm tracking-tight text-ivory sm:text-base">
            Full Disclosure Verdict
          </span>
          <div className="flex items-center gap-6">
            <nav
              aria-label="Primary"
              className="hidden gap-8 text-sm text-smoke sm:flex"
            >
              <a href="#process" className="transition-colors hover:text-ivory">
                Process
              </a>
              <a
                href="#accountability"
                className="transition-colors hover:text-ivory"
              >
                Accountability
              </a>
              <a
                href="#capabilities"
                className="transition-colors hover:text-ivory"
              >
                Capabilities
              </a>
              <a
                href="#demonstration"
                className="transition-colors hover:text-ivory"
              >
                Demonstration
              </a>
              <Link
                href="/case-study"
                className="transition-colors hover:text-ivory"
              >
                Case Study
              </Link>
              <a
                href="#pricing"
                className="transition-colors hover:text-ivory"
              >
                Pricing
              </a>
              <a
                href="#credentials"
                className="transition-colors hover:text-ivory"
              >
                Credentials
              </a>
              <a href="#scope" className="transition-colors hover:text-ivory">
                Scope
              </a>
            </nav>
            <a
              href="#get-started"
              className="rounded-md bg-ivory px-4 py-1.5 text-xs font-medium text-obsidian transition-colors hover:bg-ivory/90"
            >
              Get started
            </a>
          </div>
        </div>
        <div className="border-t border-white/[0.06] bg-obsidian/40">
          <div className="mx-auto flex max-w-6xl px-6 py-2.5">
            <PracticeAreaTabs active={variant} />
          </div>
        </div>
      </header>

      <main id="main-content" className="flex flex-col">
        {/* Hero */}
        <section id="hero" className="relative flex min-h-[78svh] items-center border-b border-white/[0.06]">
          <div className="hero-text-scrim pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
            <div className="max-w-2xl">
              <Eyebrow>Litigation record review</Eyebrow>
              <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-tight text-ivory sm:text-6xl">
                Independent record review for counsel.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/80">
                Source-linked chronologies, documented contradictions, and
                identified gaps, prepared before expert retention.
              </p>
              <p className="mt-4 max-w-xl text-sm text-smoke">
                {copy.heroSubline}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#get-started"
                  className="inline-flex items-center justify-center rounded-md bg-ivory px-5 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-ivory/90"
                >
                  Request a screening
                </a>
                <a
                  href="#scope"
                  className="inline-flex items-center justify-center rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-white/[0.06]"
                >
                  View scope
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="after-hero flex flex-col">

        {/* Process + Accountability — one continuous filmed backdrop,
            no divider between them so the footage reads as a single
            band behind both. */}
        <div className="relative overflow-hidden border-b border-white/[0.06]">

          {/* Process */}
          <section id="process">
            <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>The record</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                The absence of gaps is not the presence of proof.
              </h2>
              <p className="mt-4 text-smoke">
                A full file isn&apos;t a read one. We show what it supports, where it conflicts, and what&apos;s still open.
              </p>
            </Reveal>
            </div>
          </section>

          {/* Accountability */}
          <section id="accountability">
            <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Accountability</Eyebrow>
              <h2 className="mt-4 font-display text-2xl leading-snug tracking-tight text-ivory sm:text-3xl">
                Most tools organize the record. We test the conclusion
                against it.
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-8 text-smoke">
                <p>
                  Each finding is checked against its source, the timeline, what contradicts it, and what&apos;s missing.
                </p>
                
              </div>
              <Accordion multiple className="mt-8 border-t border-white/[0.08]">
                {accountabilityTags.map((tag) => (
                  <AccordionItem
                    key={tag.label}
                    value={tag.label}
                    className="border-white/[0.08]"
                  >
                    <AccordionTrigger className="font-mono text-xs uppercase tracking-wider text-smoke hover:text-ivory">
                      {tag.label}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-6 text-smoke">
                      {tag.description}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
            </div>
          </section>
        </div>

        {/* Differentiation */}
        <section className="border-b border-white/[0.06] bg-charcoal/18">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              {variant === "litigation" ? (
                <LitigationExamination />
              ) : (
                <>
                  <Eyebrow>The difference</Eyebrow>
                  <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                    Legal tools work from the record. We work on it.
                  </h2>
                  <div className="mt-6 space-y-4 text-lg leading-8 text-smoke">
                    <p>
                      Research, drafting, and strategy all assume the record is sound. We test that assumption.
                    </p>
                    
                  </div>
                  <DifferentiationToggle />
                </>
              )}
            </Reveal>
          </div>
        </section>

        {/* Neutrality */}
        <section className="border-b border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Same discipline</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                Evidence owes nothing to the side that offers it.
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-8 text-smoke">
                <p>
                  Plaintiff or defense, the read is the same.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Discernment */}
        <section className="border-b border-white/[0.06] bg-charcoal/18">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Discernment</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                A finding is only as strong as its path back to the source.
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {discernmentPoints.map((point) => (
                <Reveal key={point}>
                  <li className="flex gap-4 border-b border-white/[0.08] pb-5 text-base leading-7 text-ivory">
                    <span
                      className="mt-1 text-gold"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="border-b border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>What it organizes</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                The record does not testify until it is examined.
              </h2>
              <p className="mt-4 text-smoke">
                Every item traces back to a source document.
              </p>
            </Reveal>
            <ScrollScreening
              steps={capabilities.map(({ icon: Icon, title, description }) => ({
                icon: (
                  <Icon
                    className="size-6 text-gold"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                ),
                title,
                description,
              }))}
            />
          </div>
        </section>

        {/* Fictional demonstration */}
        <section
          id="demonstration"
          className="border-b border-white/[0.06] bg-charcoal/18"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Badge
                variant="outline"
                className="mb-4 border-gold/40 text-gold"
              >
                {copy.demoBadge}
              </Badge>
              <h2 className="font-display text-3xl tracking-tight text-ivory">
                Illustrative demonstration
              </h2>
              <p className="mt-4 text-smoke">{copy.demoDisclaimer}</p>
            </Reveal>

            <Reveal className="mt-14">
              <div className="glass-panel p-6 sm:p-8">
                <EvidencePlanes variant={variant} />
              </div>
            </Reveal>

            <div className="my-14 border-t border-white/[0.06]" aria-hidden="true" />

            <Reveal>
              <h3 className="font-display text-xl tracking-tight text-ivory">
                Chronology table
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-smoke">
                The same record as a filterable, source-linked timeline.
              </p>
              <div className="mt-6">
                <DemonstrationExplorer variant={variant} />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-b border-white/[0.06] bg-charcoal/18">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Pricing</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                Priced below the decision it informs.
              </h2>
              <p className="mt-4 text-smoke">
                One screening costs a fraction of an expert retainer.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <Reveal>
                <div className="glass-panel h-full p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-smoke">
                    Screening
                  </p>
                  <p className="mt-3 font-display text-3xl text-ivory">
                    $499
                    <span className="ml-1 text-sm font-sans text-smoke">
                      / case
                    </span>
                  </p>
                  <p className="mt-4 text-sm leading-6 text-smoke">
                    Inventory, timeline, gaps, contradictions, and source tracing. One case, one pass.
                  </p>
                  {paymentsLive ? (
                    <PayButton className="mt-6" label="Pay the screening fee" />
                  ) : (
                    <a
                      href="#get-started"
                      className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-ivory px-5 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-ivory/90 sm:w-fit"
                    >
                      Request screening
                    </a>
                  )}
                </div>
              </Reveal>
              <Reveal>
                <div className="glass-panel h-full p-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-smoke">
                    Firm / Volume
                  </p>
                  <p className="mt-3 font-display text-3xl text-ivory">
                    Custom
                  </p>
                  <p className="mt-4 text-sm leading-6 text-smoke">
                    For firms with regular cases. Contact us for a volume rate.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Next step: expert witness referral */}
        <section className="border-b border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Next step</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                We do not supply the opinion. We supply the expert.
              </h2>
              <p className="mt-4 text-smoke">{copy.nextStepParagraph}</p>
            </Reveal>
          </div>
        </section>

        {/* Get started */}
        <section id="get-started" className="border-b border-white/[0.06] bg-charcoal/18">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Get started</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                Submit a case for screening.
              </h2>
              <p className="mt-4 text-smoke">
                A few details to begin. No documents are uploaded here.
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <ol className="grid gap-6 sm:grid-cols-3">
                {[
                  {
                    number: "01",
                    title: "Submit",
                    description:
                      "A few case details. No records yet.",
                  },
                  {
                    number: "02",
                    title: "Screening",
                    description: "Reviewed within one business day.",
                  },
                  {
                    number: "03",
                    title: "Response",
                    description: copy.getStartedStep3,
                  },
                ].map((step) => (
                  <li key={step.number} className="glass-flat p-5">
                    <span className="font-mono text-xs text-smoke">
                      {step.number}
                    </span>
                    <p className="mt-2 font-display text-base text-ivory">
                      {step.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-smoke">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-10">
              <IntakeForm
                caseTypePlaceholder={copy.caseTypePlaceholder}
                identifyingDetailsWarning={copy.identifyingDetailsWarning}
                variant={variant}
              />
            </Reveal>
          </div>
        </section>

        {/* Credentials */}
        <section id="credentials" className="border-b border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <Reveal className="max-w-2xl">
              <Eyebrow>Who does the work</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                Megan Sunde
              </h2>
              <p className="mt-4 text-smoke">
                One person, not a queue. 15+ years reading clinical records, trained in juror and open-source research.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {credentials.map((group) => (
                <Reveal key={group.field}>
                  <div className="glass-panel h-full p-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-gold">
                      {group.field}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-6 text-smoke"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-xs leading-6 text-smoke">
              Credentials describe the training behind the screening work.
              They are not a license to practice law or to render dental,
              medical, or standard-of-care opinions, and Full Disclosure
              Verdict does not offer any. Certificate names appear as issued;
              listing them implies no endorsement or affiliation by the
              issuing organizations.
            </p>
          </div>
        </section>

        {/* Scope */}
        <section id="scope" className="border-b border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <div className="max-w-2xl">
              <Eyebrow>Scope</Eyebrow>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
                This work ends where licensed opinion begins.
              </h2>
              <p className="mt-4 text-smoke">
                Full Disclosure Verdict identifies what the record supports,
                where it conflicts, what is absent, and what remains
                unresolved. It does not determine standard of care, causation,
                damages, or case merit.
              </p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-2 gap-y-1.5 text-xs text-smoke">
              {copy.outOfScope.map((item, i) => (
                <li key={item} className="flex items-center gap-2">
                  <span>{item}</span>
                  {i !== copy.outOfScope.length - 1 && (
                    <span aria-hidden="true" className="text-smoke/40">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
        </div>
      </main>

      <footer className="glass-chrome border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <p className="font-display text-sm text-ivory">
            Full Disclosure Verdict
          </p>
          <p className="mt-1.5 text-xs leading-6 text-smoke">
            Megan Sunde · Jury Research Analyst Certification ·
            Minnesota Licensed Dental Assistant · 15+ Years Clinical Practice ·
            DANB Radiation Health and Safety · DANB Infection Control · AI
            Fluency: Framework &amp; Foundations, Anthropic
          </p>
          <p className="mt-3 max-w-2xl text-xs leading-6 text-smoke">
            Full Disclosure Verdict organizes records for pre-expert review.
            It does not provide legal advice, diagnose patients, or
            determine standard of care, causation, damages, or case merit.
            No document-upload functionality is active in this build.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-smoke">
            <Link
              href="#credentials"
              className="underline underline-offset-4 hover:text-ivory"
            >
              Credentials
            </Link>
            <Link
              href="#scope"
              className="underline underline-offset-4 hover:text-ivory"
            >
              Full scope statement
            </Link>
            <Link
              href="/case-study"
              className="underline underline-offset-4 hover:text-ivory"
            >
              Case study
            </Link>
            <Link
              href="/terms"
              className="underline underline-offset-4 hover:text-ivory"
            >
              Terms and refund policy
            </Link>
            <a
              href="mailto:megannicolesunde@gmail.com"
              className="underline underline-offset-4 hover:text-ivory"
            >
              megannicolesunde@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
