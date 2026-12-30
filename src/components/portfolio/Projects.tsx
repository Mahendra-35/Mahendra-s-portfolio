import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github } from "lucide-react";
import { gsap, MOTION_OK, ScrollTrigger } from "@/lib/motion";
import { projectFilters, projects, type ProjectFilter } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { ProjectArt } from "./ProjectArt";
import { SectionHeading } from "./SectionHeading";
import { spotlight } from "./spotlight";

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const listRef = useRef<HTMLUListElement>(null);
  const changed = useRef(false);
  const visible = projects.filter((p) => filter === "All" || p.categories.includes(filter));

  useEffect(() => {
    if (!changed.current || !listRef.current) return;
    if (window.matchMedia(MOTION_OK).matches) {
      gsap.fromTo(
        listRef.current.querySelectorAll("article"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      );
    }
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <section id="projects" className="section shell">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading index="04" label="Projects" title="Things I've built" accent="built" />
        <div data-reveal role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2 lg:mb-16">
          {projectFilters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => {
                changed.current = true;
                setFilter(name);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === name
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <ul ref={listRef} className="space-y-6 lg:space-y-10">
        {visible.map((project, index) => (
          <li
            key={project.slug}
            data-reveal
            className="lg:sticky"
            style={{ top: `calc(6.5rem + ${index * 1.25}rem)` }}
          >
            <article
              data-cursor
              className="glass-card group grid overflow-hidden bg-card! lg:grid-cols-2"
              onPointerMove={spotlight}
            >
              <ProjectArt
                art={project.art}
                className={cn("h-60 md:h-72 lg:h-full lg:min-h-[26rem]", index % 2 === 1 && "lg:order-2")}
              />
              <div className="flex flex-col p-7 md:p-10">
                <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                  <span>
                    {String(projects.indexOf(project) + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span>{project.categories.join(" · ")}</span>
                </div>
                <h3 className="mt-6 text-3xl font-bold md:text-4xl">{project.title}</h3>
                <p className="serif-accent mt-2 text-xl text-primary">{project.subtitle}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip text-xs">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    className="inline-flex items-center gap-2 font-semibold after:absolute after:inset-0"
                  >
                    View case study
                    <span className="sr-only"> of {project.title}</span>
                    <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </Link>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-10 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/60 hover:bg-secondary"
                    aria-label={`${project.title} on GitHub`}
                  >
                    <Github aria-hidden="true" className="size-4" /> GitHub
                  </a>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
