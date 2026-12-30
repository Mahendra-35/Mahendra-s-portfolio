import { cn } from "@/lib/utils";

/** Splits text into masked words so useReveal can slide them up. */
export function SplitWords({ text, accent }: { text: string; accent?: string | undefined }) {
  const accents = new Set((accent ?? "").split(" ").filter(Boolean));
  return (
    <>
      {text.split(" ").map((word, index) => (
        <span key={index}>
          <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
            <span
              data-word
              className={cn("inline-block", accents.has(word) && "serif-accent text-gradient pr-[0.08em]")}
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  accent,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  /** Words of the title set in the italic serif. */
  accent?: string;
  intro?: string;
}) {
  return (
    <header className="mb-12 max-w-3xl md:mb-16">
      <p data-reveal className="eyebrow mb-5 flex items-center gap-3">
        <span className="text-muted-foreground">{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-primary/60" />
        {label}
      </p>
      <h2 data-split className="text-4xl font-bold leading-[1.05] md:text-6xl">
        <SplitWords text={title} accent={accent} />
      </h2>
      {intro ? (
        <p data-reveal className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {intro}
        </p>
      ) : null}
    </header>
  );
}
