import { BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { Tilt } from "./Tilt";

export function Certifications() {
  return (
    <section id="certifications" className="section shell">
      <SectionHeading
        index="06"
        label="Certifications"
        title="Verified by industry platforms"
        accent="Verified"
      />
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <li key={cert.title} data-reveal>
            <Tilt className="glass-card gradient-edge h-full p-8 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <p className="text-gradient min-w-0 break-words font-display text-2xl font-extrabold md:text-3xl">{cert.issuer}</p>
                <BadgeCheck aria-hidden="true" className="size-9 shrink-0 text-primary" />
              </div>
              <h3 className="mt-10 text-2xl font-bold leading-snug">{cert.title}</h3>
              <p className="mt-2 text-muted-foreground">{cert.detail}</p>
              <div className="mt-8 flex items-center justify-between border-t pt-5 font-mono text-xs text-muted-foreground">
                <span>Credential 0{index + 1}</span>
                {cert.date ? <span className="text-primary">{cert.date}</span> : <span>Certified</span>}
              </div>
            </Tilt>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="shell pb-20 md:pb-32">
      <SectionHeading index="07" label="Achievements" title="Highlights so far" accent="Highlights" />
      <ul className="grid gap-px overflow-hidden rounded-3xl border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item) => {
          const numeric = Number(item.value);
          const countable = Number.isFinite(numeric);
          return (
            <li key={item.title} className="bg-card/95">
              <div data-reveal className="p-7 md:p-8">
                <p className="text-gradient font-display text-6xl font-extrabold tabular-nums">
                  {countable ? (
                    <span data-count={item.value} data-decimals={item.value.includes(".") ? 2 : 0}>
                      {item.value}
                    </span>
                  ) : (
                    item.value
                  )}
                </p>
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
