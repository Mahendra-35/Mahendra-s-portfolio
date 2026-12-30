import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";
import { Magnetic } from "./Magnetic";
import { ResumeButton } from "./ResumeButton";
import { SplitWords } from "./SectionHeading";

export function ResumeCta() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="shell pb-20 md:pb-32">
      <div data-reveal>
        <div className="glass-card gradient-edge relative overflow-hidden px-7 py-12 md:px-14 md:py-16">
          <div
            aria-hidden="true"
            data-parallax="30"
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Résumé</p>
              <h2 id="resume-title" data-split className="text-4xl font-bold leading-[1.05] md:text-6xl">
                <SplitWords text="The whole story on one page" accent="one page" />
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Education, skills, projects, internship and certifications in a single document.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <ResumeButton variant="glow" />
              </Magnetic>
              {profile.resume ? (
                <Magnetic>
                  <Button asChild variant="glass" size="pill">
                    <Link to="/resume">
                      Read online <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                </Magnetic>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
