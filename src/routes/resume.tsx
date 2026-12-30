import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  certifications,
  education,
  internship,
  profile,
  projects,
  skillGroups,
} from "@/lib/portfolio-data";

const title = "Résumé | Bommidi Mahendra Varma";
const description =
  "Résumé of Bommidi Mahendra Varma: B.Tech CSE student with Python, Django, SQL and AWS skills, three projects, an AWS with AI internship and two certifications.";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 break-inside-avoid">
      <h2 className="border-b pb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
        {heading}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function ResumePage() {
  return (
    <div className="page-enter shell max-w-4xl pb-24 pt-32 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border bg-card/50 px-4 py-2 text-sm text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/60 hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to portfolio
        </Link>
        <div className="flex flex-wrap gap-2">
          {profile.resume ? (
            <Button asChild variant="glass" size="pill-sm">
              <a href={profile.resume} download={profile.resumeFileName}>
                <Download aria-hidden="true" /> Download PDF
              </a>
            </Button>
          ) : null}
          <Button variant="glow" size="pill-sm" onClick={() => window.print()}>
            <Printer aria-hidden="true" /> Print or save as PDF
          </Button>
        </div>
      </div>

      <article className="paper rounded-3xl border bg-card p-7 text-foreground shadow-2xl md:p-12 print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-lg text-muted-foreground">{profile.headline}</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li>{profile.location}</li>
            <li>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.github} className="underline underline-offset-2">
                github.com/Mahendra-35
              </a>
            </li>
            <li>
              <a href={profile.linkedin} className="underline underline-offset-2">
                LinkedIn
              </a>
            </li>
          </ul>
        </header>

        <Block heading="Objective">
          <p className="leading-relaxed">
            To obtain an entry-level role where I can put my technical skills to work, learn new
            technologies and contribute to the organisation while building a successful career in IT.
          </p>
        </Block>

        <Block heading="Education">
          <ul className="space-y-4">
            {education.map((item) => (
              <li key={item.school} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <h3 className="font-sans text-base font-bold tracking-normal">{item.degree}</h3>
                  <p className="text-muted-foreground">{item.school}</p>
                </div>
                <p className="text-sm sm:text-right">
                  {item.period}
                  <br />
                  <span className="font-semibold">{item.result}</span>
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block heading="Technical skills">
          <dl className="grid gap-x-8 gap-y-2 sm:grid-cols-[13rem_1fr]">
            {skillGroups.map((group) => (
              <div key={group.title} className="contents">
                <dt className="font-semibold">{group.title}</dt>
                <dd className="text-muted-foreground">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block heading="Projects">
          <ul className="space-y-5">
            {projects.map((project) => (
              <li key={project.slug}>
                <h3 className="font-sans text-base font-bold tracking-normal">
                  {project.title}{" "}
                  <span className="font-normal text-muted-foreground">| {project.stack.join(", ")}</span>
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed">
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a href={project.github} className="mt-1 inline-block text-sm underline underline-offset-2">
                  {project.github.replace("https://", "")}
                </a>
              </li>
            ))}
          </ul>
        </Block>

        <Block heading="Internship">
          <h3 className="font-sans text-base font-bold tracking-normal">
            {internship.title}{" "}
            <span className="font-normal text-muted-foreground">
              | {internship.company} ({internship.mode})
            </span>
          </h3>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 leading-relaxed">
            {internship.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Block>

        <Block heading="Certifications">
          <ul className="list-disc space-y-1 pl-5 leading-relaxed">
            {certifications.map((cert) => (
              <li key={cert.title}>
                <span className="font-semibold">{cert.issuer}</span> {cert.title} ({cert.detail})
                {cert.date ? `, ${cert.date}` : ""}
              </li>
            ))}
          </ul>
        </Block>
      </article>
    </div>
  );
}
