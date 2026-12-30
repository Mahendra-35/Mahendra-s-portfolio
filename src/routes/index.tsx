import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Achievements, Certifications } from "@/components/portfolio/Credentials";
import { Hero } from "@/components/portfolio/Hero";
import { Journey } from "@/components/portfolio/Journey";
import { Marquee } from "@/components/portfolio/Marquee";
import { Projects } from "@/components/portfolio/Projects";
import { ResumeCta } from "@/components/portfolio/ResumeCta";
import { Services } from "@/components/portfolio/Services";
import { Skills } from "@/components/portfolio/Skills";
import { useReveal } from "@/lib/motion";
import { profile } from "@/lib/portfolio-data";

const title = "Bommidi Mahendra Varma | Aspiring Software Engineer";
const description =
  "Portfolio of Bommidi Mahendra Varma, B.Tech CSE student from Narsapur: Python, Django, React, SQL and AWS projects, certifications and contact.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: "Aspiring Software Engineer",
          email: `mailto:${profile.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Narsapur", addressRegion: "Andhra Pradesh" },
          alumniOf: "Swarnandhra College of Engineering and Technology",
          sameAs: [profile.github, profile.linkedin],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);

  return (
    <div ref={ref} className="page-enter">
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Journey />
      <Certifications />
      <Achievements />
      <ResumeCta />
      <Contact />
    </div>
  );
}
