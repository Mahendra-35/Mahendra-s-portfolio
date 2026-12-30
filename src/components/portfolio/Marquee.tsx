import { Asterisk } from "lucide-react";
import { skillGroups } from "@/lib/portfolio-data";

const items = skillGroups
  .filter((group) => group.title !== "Soft Skills")
  .flatMap((group) => group.skills.map((skill) => skill.replace(" (Basic)", "")));

/** Decorative ticker of the technical skills; the Skills section lists them for real. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="marquee border-y bg-card/30 py-5 backdrop-blur-sm">
      {[0, 1].map((copy) => (
        <ul key={copy} className="marquee-track">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-10 whitespace-nowrap font-display text-xl font-semibold text-muted-foreground md:text-2xl">
              {item}
              <Asterisk className="size-5 text-primary" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
