import { useRef, type PointerEvent, type ReactNode } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Pulls its child slightly toward the cursor. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const move = (event: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse" || !window.matchMedia(MOTION_OK).matches) return;
    const rect = el.getBoundingClientRect();
    gsap.to(el, {
      x: (event.clientX - rect.left - rect.width / 2) * 0.22,
      y: (event.clientY - rect.top - rect.height / 2) * 0.3,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const leave = () => {
    if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
  };

  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      className={cn("inline-flex", className)}
    >
      {children}
    </span>
  );
}
