import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { gsap, MOTION_OK } from "@/lib/motion";
import { profile } from "@/lib/portfolio-data";
import { Tilt } from "./Tilt";

/**
 * Hero portrait as a 3D card. Each motion lives on its own layer so transforms never fight:
 * parallax > entrance > tilt. Shows a monogram until a photo is set.
 */
export function PortraitCard() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const enterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Drifts downward only, so it can never ride up over the text on small screens.
      gsap.to(parallaxRef.current, {
        y: () => (window.innerWidth >= 1024 ? 80 : 24),
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={parallaxRef} className="mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-[24rem]">
      <div ref={enterRef} data-intro data-hero-portrait>
        <Tilt className="group relative" max={9}>
          <div aria-hidden="true" className="portrait-glow" />
          <figure className="portrait-frame relative">
            <div className="relative aspect-4/5 overflow-hidden rounded-[calc(2rem-2px)] bg-card">
              {profile.portrait ? (
                <img
                  src={profile.portrait}
                  alt={`Portrait of ${profile.name}`}
                  width={1000}
                  height={1000}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full origin-top object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`Monogram of ${profile.name}`}
                  className="project-art h-full w-full"
                >
                  <span className="text-gradient font-display text-[6.5rem] font-bold leading-none tracking-tighter">
                    MV
                  </span>
                </div>
              )}
              <div aria-hidden="true" className="portrait-scan" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/80 to-transparent px-5 pb-5 pt-16">
                <p className="font-display text-lg font-bold">{profile.shortName}</p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.7rem] tracking-wide text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-3 text-primary" />
                  {profile.location}
                </p>
              </figcaption>
            </div>
          </figure>

          <span
            aria-hidden="true"
            className="float-chip -left-3 top-8 sm:-left-8"
            style={{ transform: "translateZ(60px)" }}
          >
            <span className="size-1.5 rounded-full bg-primary" /> Python · Django
          </span>
          <span
            aria-hidden="true"
            className="float-chip -right-3 top-[42%] sm:-right-9"
            style={{ transform: "translateZ(90px)", animationDelay: "-1.6s" }}
          >
            <span className="size-1.5 rounded-full bg-signal" /> AWS Cloud
          </span>
          <span
            aria-hidden="true"
            className="float-chip -left-2 bottom-28 sm:-left-10"
            style={{ transform: "translateZ(40px)", animationDelay: "-3.1s" }}
          >
            <span className="size-1.5 rounded-full bg-iris" /> B.Tech CSE · 2027
          </span>
        </Tilt>
      </div>
    </div>
  );
}
