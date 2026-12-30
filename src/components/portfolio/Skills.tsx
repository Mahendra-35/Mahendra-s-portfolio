import { useState, type KeyboardEvent } from "react";
import { Braces, Cloud, Database, Globe, Lightbulb, Users, Wrench } from "lucide-react";
import { skillGroups } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { spotlight } from "./spotlight";

const icons = [Braces, Lightbulb, Globe, Database, Cloud, Wrench, Users];
const total = skillGroups.reduce((sum, group) => sum + group.skills.length, 0);

export function Skills() {
  const [active, setActive] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + skillGroups.length) % skillGroups.length;
    setActive(next);
    document.getElementById(`skill-tab-${next}`)?.focus();
  };

  return (
    <section id="skills" className="section shell">
      <SectionHeading
        index="02"
        label="Skills & technologies"
        title="The toolkit I work with"
        accent="toolkit"
        intro="Languages, concepts and tools I've studied and used in my projects. Pick a category to explore it."
      />
      <div data-reveal className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[19rem_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label="Skill categories"
          onKeyDown={onKeyDown}
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? Braces;
            const selected = index === active;
            return (
              <button
                key={group.title}
                id={`skill-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`skill-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "group flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all duration-300",
                  selected
                    ? "border-primary/60 bg-primary/10 text-foreground shadow-glow"
                    : "border-transparent text-muted-foreground hover:border-border hover:bg-card/60 hover:text-foreground",
                )}
              >
                <Icon aria-hidden="true" className={cn("size-4 shrink-0", selected && "text-primary")} />
                <span className="whitespace-nowrap lg:flex-1">{group.title}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {String(group.skills.length).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <div className="glass-card relative min-h-[22rem] overflow-hidden p-7 md:p-10" onPointerMove={spotlight}>
          {skillGroups.map((group, index) => {
            const Icon = icons[index] ?? Braces;
            return (
              <div
                key={group.title}
                id={`skill-panel-${index}`}
                role="tabpanel"
                aria-labelledby={`skill-tab-${index}`}
                hidden={index !== active}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-4 -top-10 font-display text-[11rem] font-extrabold leading-none text-foreground/5"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-4">
                  <span className="icon-tile">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold md:text-3xl">{group.title}</h3>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {group.skills.length} of {total} skills
                    </p>
                  </div>
                </div>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {group.skills.map((skill, i) => {
                    const basic = skill.endsWith(" (Basic)");
                    return (
                      <li
                        key={skill}
                        style={{ animationDelay: `${i * 60}ms` }}
                        className="skill-pill flex items-center justify-between gap-3 rounded-xl border bg-background/40 px-4 py-3.5 transition-colors hover:border-primary/50"
                      >
                        <span className="flex min-w-0 items-center gap-3 font-medium">
                          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-linear-to-r from-primary to-signal" />
                          {skill.replace(" (Basic)", "")}
                        </span>
                        {basic ? (
                          <span className="shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
                            Basic
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
