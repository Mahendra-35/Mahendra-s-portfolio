import { useEffect, useRef } from "react";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { gsap, MOTION_OK } from "@/lib/motion";
import { certifications, education, profile, projects } from "@/lib/portfolio-data";
import { HeroCanvas } from "./HeroCanvas";
import { Magnetic } from "./Magnetic";
import { PortraitCard } from "./PortraitCard";
import { ResumeButton } from "./ResumeButton";
import { SectionLink } from "./SectionLink";

const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Projects built" },
  { value: String(certifications.length).padStart(2, "0"), label: "Certifications" },
  { value: "7.51", label: "B.Tech CGPA" },
  { value: education[0]?.period.slice(-4) ?? "2027", label: "Graduating" },
];

/** The loading curtain plays once per visit; later mounts start straight away. */
let firstMount = true;

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      MOTION_OK,
      () => {
        const curtain = firstMount && document.documentElement.classList.contains("intro");
        firstMount = false;
        const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: curtain ? 1.35 : 0.1 });
        tl.fromTo("[data-line]", { yPercent: 112 }, { yPercent: 0, duration: 1.2, stagger: 0.12 }, 0)
          .fromTo(
            "[data-hero-item]",
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 },
            0.25,
          )
          .fromTo(
            "[data-hero-portrait]",
            { opacity: 0, scale: 0.88, y: 30, rotationY: -18, transformPerspective: 1000 },
            { opacity: 1, scale: 1, y: 0, rotationY: 0, duration: 1.5, ease: "expo.out" },
            0.2,
          );
      },
      ref,
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="home" ref={ref} className="relative overflow-x-clip">
      <HeroCanvas />
      <div className="shell relative grid items-center gap-14 pb-16 pt-32 lg:min-h-[min(100svh,58rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-12 lg:pb-10 lg:pt-28">
        <div className="min-w-0">
          <p
            data-intro
            data-hero-item
            className="mb-7 inline-flex items-center gap-3 rounded-full border bg-card/50 px-4 py-2 font-mono text-xs tracking-wide backdrop-blur-md"
          >
            <span aria-hidden="true" className="status-dot" />
            Open to entry-level opportunities
          </p>
          <h1 className="text-[clamp(1.8rem,7.6vw,4.25rem)] font-bold leading-[0.98] tracking-tighter lg:text-[clamp(2.6rem,4.6vw,4.4rem)]">
            <span className="block overflow-hidden pb-1">
              <span data-line className="block">
                Bommidi
              </span>
            </span>{" "}
            <span className="block overflow-hidden pb-3">
              <span data-line className="text-gradient block whitespace-nowrap">
                Mahendra Varma
              </span>
            </span>
          </h1>
          <p data-intro data-hero-item className="serif-accent mt-2 text-2xl md:text-4xl">
            B.Tech CSE student &amp; aspiring software engineer
          </p>
          <p
            data-intro
            data-hero-item
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            I&rsquo;m a Computer Science student who builds web applications with Python, Django and
            React, and is growing into the cloud with AWS. I&rsquo;m looking for a place to apply
            these skills, keep learning and contribute to a team.
          </p>

          <div data-intro data-hero-item className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="pill" variant="glow">
                <SectionLink id="projects">
                  View my projects <ArrowRight aria-hidden="true" />
                </SectionLink>
              </Button>
            </Magnetic>
            <Magnetic>
              <ResumeButton />
            </Magnetic>
            <ul className="flex items-center gap-1 sm:ml-2">
              <li>
                <a className="icon-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                  <Github className="size-5" />
                </a>
              </li>
              <li>
                <a className="icon-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                  <Linkedin className="size-5" />
                </a>
              </li>
              <li>
                <a className="icon-link" href={`mailto:${profile.email}`} aria-label="Send me an email">
                  <Mail className="size-5" />
                </a>
              </li>
            </ul>
          </div>

          <dl
            data-intro
            data-hero-item
            className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t pt-6 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 font-mono text-[0.68rem] uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl font-bold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <PortraitCard />
      </div>
      <p aria-hidden="true" className="scroll-cue eyebrow hidden pb-6 text-center text-muted-foreground lg:block">
        Scroll
      </p>
    </section>
  );
}
