import type { PointerEvent, ReactNode } from "react";
import { gsap, MOTION_OK } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { spotlight } from "./spotlight";

/** Tilts its content in 3D toward the cursor and feeds the glass-card spotlight. */
export function Tilt({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string | undefined;
  max?: number;
}) {
  const move = (event: PointerEvent<HTMLDivElement>) => {
    spotlight(event);
    if (event.pointerType !== "mouse" || !window.matchMedia(MOTION_OK).matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    gsap.to(el, {
      rotationY: ((event.clientX - rect.left) / rect.width - 0.5) * max * 2,
      rotationX: -((event.clientY - rect.top) / rect.height - 0.5) * max * 1.6,
      transformPerspective: 1000,
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const leave = (event: PointerEvent<HTMLDivElement>) => {
    gsap.to(event.currentTarget, { rotationX: 0, rotationY: 0, duration: 0.9, ease: "power3.out" });
  };

  return (
    <div className={cn("transform-3d", className)} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}
