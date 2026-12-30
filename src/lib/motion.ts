import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

let lenis: Lenis | null = null;
export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Scrolls to a section on the current page and records it in the address bar. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -88, duration: 1.2 });
  else el.scrollIntoView({ behavior: window.matchMedia(MOTION_OK).matches ? "smooth" : "auto" });
  window.history.replaceState(window.history.state, "", `#${id}`);
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: 1.2 });
  else window.scrollTo({ top: 0, behavior: window.matchMedia(MOTION_OK).matches ? "smooth" : "auto" });
}

/**
 * Scroll-triggered animation inside `ref`:
 *  - [data-reveal]   fade and rise, staggered
 *  - [data-split]    heading words slide up
 *  - [data-parallax] gentle vertical drift (value = pixels)
 *  - [data-count]    number counts up to its value (data-decimals sets precision)
 */
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      gsap.set(items, { opacity: 0, y: 40 });
      ScrollTrigger.batch(items, {
        start: "top 92%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.09,
            ease: "power3.out",
            overwrite: true,
          }),
      });

      gsap.utils.toArray<HTMLElement>("[data-split]", root).forEach((heading) => {
        gsap.from(heading.querySelectorAll("[data-word]"), {
          yPercent: 115,
          duration: 1,
          stagger: 0.06,
          ease: "power4.out",
          scrollTrigger: { trigger: heading, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]", root).forEach((el) => {
        const distance = Number(el.dataset["parallax"] ?? 40);
        gsap.fromTo(
          el,
          { y: distance },
          {
            y: -distance,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count]", root).forEach((el) => {
        const target = Number(el.dataset["count"]);
        if (!Number.isFinite(target)) return;
        const decimals = Number(el.dataset["decimals"] ?? 0);
        const state = { value: 0 };
        gsap.to(state, {
          value: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = state.value.toFixed(decimals);
          },
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    });

    return () => mm.revert();
  }, [ref]);
}
