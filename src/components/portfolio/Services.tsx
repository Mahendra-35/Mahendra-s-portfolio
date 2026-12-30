import { ArrowUpRight, Cloud, LayoutDashboard, MonitorSmartphone, ServerCog } from "lucide-react";
import { services } from "@/lib/portfolio-data";
import { SectionHeading } from "./SectionHeading";
import { SectionLink } from "./SectionLink";
import { Tilt } from "./Tilt";

const icons = [MonitorSmartphone, ServerCog, Cloud, LayoutDashboard];

export function Services() {
  return (
    <section id="services" className="section shell">
      <SectionHeading
        index="03"
        label="Services"
        title="What I can help with"
        accent="help with"
        intro="Areas where I can contribute from day one, based on what I've built and practised."
      />
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = icons[index] ?? MonitorSmartphone;
          return (
            <li key={service.title} data-reveal>
              <Tilt max={4} className="glass-card group h-full p-7 md:p-9">
                <div className="flex items-start justify-between">
                  <span className="icon-tile">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-2xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{service.text}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <li key={tag} className="chip text-xs">
                      {tag}
                    </li>
                  ))}
                </ul>
              </Tilt>
            </li>
          );
        })}
      </ul>
      <p data-reveal className="mt-10 text-muted-foreground">
        Have something in mind?{" "}
        <SectionLink id="contact" className="inline-flex items-center gap-1 font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4">
          Let&rsquo;s talk <ArrowUpRight aria-hidden="true" className="size-4" />
        </SectionLink>
      </p>
    </section>
  );
}
