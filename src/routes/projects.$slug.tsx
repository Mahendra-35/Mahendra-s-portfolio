import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check, Github } from "lucide-react";
import { ProjectArt } from "@/components/portfolio/ProjectArt";
import { SectionLink } from "@/components/portfolio/SectionLink";
import { Tilt } from "@/components/portfolio/Tilt";
import { Button } from "@/components/ui/button";
import { gsap, MOTION_OK } from "@/lib/motion";
import { projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const index = projects.findIndex((p) => p.slug === params.slug);
    const project = projects[index];
    if (!project) throw notFound();
    const next = projects[(index + 1) % projects.length] ?? project;
    return { project, next, number: index + 1 };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.project.title} | Mahendra Varma`;
    const description = loaderData.project.summary;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  notFoundComponent: ProjectMissing,
  errorComponent: ProjectMissing,
  component: ProjectDetail,
});

function ProjectMissing() {
  return (
    <div className="shell py-48 text-center">
      <h1 className="text-4xl font-bold">That project doesn&rsquo;t exist</h1>
      <Button asChild variant="glow" size="pill" className="mt-8">
        <Link to="/" hash="projects">
          See all projects
        </Link>
      </Button>
    </div>
  );
}

function ProjectDetail() {
  const { project, next, number } = Route.useLoaderData();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      MOTION_OK,
      () => {
        gsap.from("[data-enter]", { opacity: 0, y: 34, duration: 0.9, stagger: 0.1, ease: "power3.out" });
      },
      ref,
    );
    return () => mm.revert();
  }, [project.slug]);

  const facts = [
    ["Project", `${String(number).padStart(2, "0")} of ${String(projects.length).padStart(2, "0")}`],
    ["Type", project.categories.join(", ")],
    ["Source", "Public on GitHub"],
  ] as const;

  return (
    <article key={project.slug} ref={ref} className="page-enter shell pb-24 pt-32 md:pt-40">
      <SectionLink
        id="projects"
        className="inline-flex items-center gap-2 rounded-full border bg-card/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/60 hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" /> All projects
      </SectionLink>

      <header className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:items-end">
        <div>
          <p data-enter className="eyebrow">
            Case study {String(number).padStart(2, "0")}
          </p>
          <h1 data-enter className="mt-4 text-[clamp(2rem,6.4vw,4.5rem)] font-bold leading-[1.02] tracking-tighter">
            {project.title}
          </h1>
          <p data-enter className="serif-accent mt-4 text-2xl text-primary md:text-3xl">
            {project.subtitle}
          </p>
        </div>
        <dl data-enter className="grid gap-px overflow-hidden rounded-2xl border bg-border text-sm">
          {facts.map(([term, value]) => (
            <div key={term} className="flex items-center justify-between gap-4 bg-card/90 px-4 py-3">
              <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-muted-foreground">{term}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div data-enter className="mt-12">
        <Tilt max={3} className="group overflow-hidden rounded-3xl border">
          <ProjectArt art={project.art} className="h-72 md:h-[28rem]" />
        </Tilt>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
        <div data-enter>
          <h2 className="text-3xl font-bold">Overview</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
          <h2 className="mt-12 text-3xl font-bold">What I did</h2>
          <ol className="mt-6 space-y-4">
            {project.highlights.map((point, index) => (
              <li key={point} className="glass-card flex gap-4 p-5 leading-relaxed">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/12 font-mono text-xs text-primary">
                  <Check aria-hidden="true" className="size-4" />
                  <span className="sr-only">Step {index + 1}</span>
                </span>
                {point}
              </li>
            ))}
          </ol>
        </div>
        <aside data-enter className="glass-card gradient-edge h-fit p-7 lg:sticky lg:top-28">
          <h2 className="text-xl font-bold">Technology stack</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          <Button asChild variant="glow" size="pill" className="mt-8 w-full">
            <a href={project.github} target="_blank" rel="noreferrer">
              <Github aria-hidden="true" /> View code on GitHub
            </a>
          </Button>
        </aside>
      </div>

      <Link
        to="/projects/$slug"
        params={{ slug: next.slug }}
        className="glass-card group mt-20 flex items-center justify-between gap-6 p-7 md:p-10"
      >
        <span className="min-w-0">
          <span className="eyebrow block">Next project</span>
          <span className="mt-2 block font-display text-2xl font-bold md:text-4xl">{next.title}</span>
        </span>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1.5">
          <ArrowRight aria-hidden="true" className="size-5" />
        </span>
      </Link>
    </article>
  );
}
