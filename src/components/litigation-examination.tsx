import { DifferentiationToggle } from "@/components/differentiation-toggle";

export function LitigationExamination() {
  return (
    <>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">
        The difference
      </p>
      <h2 className="mt-4 font-display text-3xl tracking-tight text-ivory">
        We don&apos;t just read the record. We test what it can hold up.
      </h2>
      <p className="mt-6 text-lg leading-8 text-smoke">
        A summary tells you what&apos;s in the file. We look at the weight on it.
      </p>

      <DifferentiationToggle variant="litigation" />

      

      <p className="mt-10 text-lg leading-8 text-smoke">
        We show where the record supports a conclusion and where that support runs out.
      </p>

      <p className="mt-6 border-l-2 border-gold/60 pl-6 font-display text-2xl leading-snug text-ivory">
        A conclusion can&apos;t claim more than the record establishes.
      </p>
    </>
  );
}
