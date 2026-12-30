import { ShieldCheck } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

/** Abstract illustrations for each project (decorative, not screenshots). */
export function ProjectArt({ art, className }: { art: Project["art"]; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("project-art", className)}>
      {art === "booking" ? (
        <div className="art-panel w-[68%]">
          <div className="mb-3 flex items-center justify-between">
            <span className="h-2 w-16 rounded-full bg-foreground/50" />
            <span className="h-2 w-8 rounded-full bg-primary" />
          </div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "aspect-square rounded-[4px] bg-foreground/10",
                  [9, 17].includes(i) && "bg-primary",
                  i === 18 && "bg-signal",
                )}
              />
            ))}
          </div>
        </div>
      ) : null}

      {art === "shield" ? (
        <div className="relative grid place-items-center">
          <span className="absolute size-44 rounded-full border border-primary/20" />
          <span className="absolute size-32 rounded-full border border-primary/35" />
          <span className="art-panel grid size-20 place-items-center rounded-full">
            <ShieldCheck className="size-9 text-primary" />
          </span>
          <span className="art-panel absolute -left-24 -top-8 h-9 w-24 p-3">
            <span className="block h-full rounded-full bg-foreground/20" />
          </span>
          <span className="art-panel absolute -right-24 bottom-[-1.5rem] h-9 w-24 p-3">
            <span className="block h-full rounded-full bg-signal/60" />
          </span>
        </div>
      ) : null}

      {art === "dashboard" ? (
        <div className="art-panel w-[72%]">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="rounded-md bg-foreground/10 p-2">
                <span className="block h-1.5 w-2/3 rounded-full bg-foreground/40" />
                <span className="mt-2 block h-2 w-1/2 rounded-full bg-primary" />
              </span>
            ))}
          </div>
          <div className="flex h-20 items-end gap-2">
            {[38, 55, 46, 70, 58, 82, 66, 94].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t-sm bg-linear-to-t from-signal/50 to-primary"
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
