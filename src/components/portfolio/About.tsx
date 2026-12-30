import { Cloud, Code2, Database, Globe } from "lucide-react";
import { profile } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { spotlight } from "./spotlight";

const interests = [
  { icon: Code2, title: "Software engineering", text: "Python, object-oriented design and the software development life cycle." },
  { icon: Globe, title: "Web development", text: "Django back ends and responsive interfaces for the browser." },
  { icon: Database, title: "Databases", text: "SQL from joins and CTEs through to window functions." },
  { icon: Cloud, title: "Cloud & AI", text: "AWS fundamentals: IAM, EC2, S3, with an AI-focused internship." },
];

const facts = [
  ["Based in", profile.location],
  ["Degree", "B.Tech CSE"],
  ["CGPA", "7.51 / 10"],
  ["Looking for", "Entry-level IT role"],
] as const;

/** Profile written as a Python class: a decorative echo of the facts beside it. */
function CodeCard() {
  return (
    <div aria-hidden="true" data-parallax="24" className="glass-card overflow-hidden">
      <div className="flex items-center gap-2 border-b px-5 py-3.5">
        <span className="size-3 rounded-full bg-destructive/70" />
        <span className="size-3 rounded-full bg-signal/70" />
        <span className="size-3 rounded-full bg-primary/80" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">mahendra.py</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[0.8rem] leading-7 md:p-6 md:text-sm md:leading-7">
        <code>
          <span className="text-iris">class</span> <span className="text-primary">Mahendra</span>(
          <span className="text-signal">Engineer</span>):{"\n"}
          {"    "}location = <span className="text-primary">&quot;Narsapur, Andhra Pradesh&quot;</span>
          {"\n"}
          {"    "}degree = <span className="text-primary">&quot;B.Tech CSE&quot;</span>
          {"\n"}
          {"    "}graduating = <span className="text-signal">2027</span>
          {"\n"}
          {"    "}stack = [<span className="text-primary">&quot;Python&quot;</span>,{" "}
          <span className="text-primary">&quot;Django&quot;</span>,{" "}
          <span className="text-primary">&quot;SQL&quot;</span>,{" "}
          <span className="text-primary">&quot;AWS&quot;</span>]{"\n\n"}
          {"    "}
          <span className="text-iris">def</span> <span className="text-signal">goal</span>(self):{"\n"}
          {"        "}
          <span className="text-iris">return</span>{" "}
          <span className="text-primary">&quot;Learn, build, contribute&quot;</span>
        </code>
      </pre>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section shell">
      <SectionHeading index="01" label="About me" title="Curious, hardworking and ready to build" accent="ready to build" />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-6">
          <p data-reveal className="text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            I&rsquo;m a <strong className="text-gradient font-semibold">B.Tech Computer Science</strong>{" "}
            student at Swarnandhra College of Engineering and Technology, Narsapur, graduating in
            2027.
          </p>
          <p data-reveal className="text-lg leading-relaxed text-muted-foreground">
            My goal is an entry-level role where I can put my technical skills to work, learn new
            technologies and contribute to the organisation while building a successful career in IT.
          </p>
          <dl data-reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border text-sm">
            {facts.map(([term, value]) => (
              <div key={term} className="bg-card/90 p-4">
                <dt className="font-mono text-[0.68rem] uppercase tracking-widest text-muted-foreground">{term}</dt>
                <dd className="mt-1.5 font-medium text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-reveal>
          <CodeCard />
        </div>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {interests.map(({ icon: Icon, title, text }) => (
          <li key={title} data-reveal>
            <div className="glass-card h-full p-6" onPointerMove={spotlight}>
              <span className="icon-tile">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
