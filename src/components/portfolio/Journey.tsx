import { useEffect, useRef } from "react";
import { BriefcaseBusiness, Check, GraduationCap } from "lucide-react";
import { gsap, MOTION_OK } from "@/lib/motion";
import { education, internship } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { spotlight } from "./spotlight";

export function Journey() {
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: lineRef.current, start: "top 80%", end: "bottom 60%", scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="experience" className="section shell">
      <SectionHeading
        index="05"
        label="Experience & education"
        title="My journey so far"
        accent="journey"
      />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <p className="eyebrow mb-5 flex items-center gap-2">
            <BriefcaseBusiness aria-hidden="true" className="size-4" /> Professional experience
          </p>
          <article className="glass-card gradient-edge p-7 md:p-9" onPointerMove={spotlight}>
            <p className="chip inline-block font-mono text-xs">Internship · {internship.mode}</p>
            <h3 className="mt-5 text-3xl font-bold">{internship.title}</h3>
            <p className="serif-accent mt-1 text-xl text-primary">{internship.company}</p>
            <ul className="mt-7 space-y-4">
              {internship.points.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
                  {point}
                </li>
              ))}
            </ul>
            <ul className="mt-7 flex flex-wrap gap-2 border-t pt-6">
              {["IAM", "EC2", "S3", "VPC", "AI fundamentals"].map((tag) => (
                <li key={tag} className="chip text-xs">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div id="education" data-anchor>
          <p data-reveal className="eyebrow mb-5 flex items-center gap-2">
            <GraduationCap aria-hidden="true" className="size-4" /> Education
          </p>
          <div className="relative">
            <span
              ref={lineRef}
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-px bg-linear-to-b from-primary to-signal"
            />
            <ol className="space-y-6">
              {education.map((item) => (
                <li key={item.school} className="relative pl-10">
                  <span aria-hidden="true" className="timeline-dot" />
                  <div data-reveal>
                    <div className="glass-card p-6 md:p-7" onPointerMove={spotlight}>
                      <p className="font-mono text-xs text-primary">{item.period}</p>
                      <h3 className="mt-2 text-xl font-bold md:text-2xl">{item.degree}</h3>
                      <p className="mt-1 text-muted-foreground">{item.school}</p>
                      <p className="chip mt-4 inline-block">{item.result}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
