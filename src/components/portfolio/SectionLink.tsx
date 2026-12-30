import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { scrollToSection } from "@/lib/motion";

/** Link to a home-page section: smooth-scrolls when already there, navigates otherwise. */
export function SectionLink({
  id,
  className,
  children,
  onNavigate,
  delay = 0,
}: {
  id: string;
  className?: string | undefined;
  children: ReactNode;
  onNavigate?: () => void;
  /** Wait before scrolling, e.g. while a menu closes. */
  delay?: number;
}) {
  return (
    <Link
      to="/"
      hash={id}
      className={className}
      activeOptions={{ includeHash: true }}
      onClick={(event) => {
        onNavigate?.();
        if (window.location.pathname !== "/") return;
        event.preventDefault();
        if (delay) window.setTimeout(() => scrollToSection(id), delay);
        else scrollToSection(id);
      }}
    >
      {children}
    </Link>
  );
}
