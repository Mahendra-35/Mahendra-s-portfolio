import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Github,
  Hash,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  SunMoon,
} from "lucide-react";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  FINE_POINTER,
  gsap,
  MOTION_OK,
  ScrollTrigger,
  scrollToSection,
  scrollToTop,
  setLenis,
} from "@/lib/motion";
import { profile, projects, sections } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { ResumeButton } from "./ResumeButton";
import { SectionLink } from "./SectionLink";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

function ThemeToggle() {
  return (
    <button type="button" onClick={toggleTheme} className="icon-link" aria-label="Toggle dark or light mode">
      <Sun aria-hidden="true" className="hidden size-5 dark:block" />
      <Moon aria-hidden="true" className="size-5 dark:hidden" />
    </button>
  );
}

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${profile.name}, home`}>
      <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-primary to-signal font-display text-[0.7rem] font-bold tracking-tight text-primary-foreground">
        MV
      </span>
      <span className="hidden whitespace-nowrap font-display font-bold sm:block">{profile.shortName}</span>
    </Link>
  );
}

/** The section currently crossing the middle of the viewport, on the home page. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      return undefined;
    }
    const targets = ["home", ...sections.map((s) => s.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "home" ? null : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const run = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  const goToSection = (id: string) =>
    run(() => {
      if (window.location.pathname === "/") window.setTimeout(() => scrollToSection(id), 150);
      else void navigate({ to: "/", hash: id });
    });

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Quick navigation</DialogTitle>
      <DialogDescription className="sr-only">Search sections, projects and actions</DialogDescription>
      <CommandInput placeholder="Jump to a section, project or action…" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Sections">
          {sections.map((s) => (
            <CommandItem key={s.id} value={s.label} onSelect={() => goToSection(s.id)}>
              <Hash aria-hidden="true" /> {s.label}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Projects">
          {projects.map((p) => (
            <CommandItem
              key={p.slug}
              value={p.title}
              onSelect={() => run(() => void navigate({ to: "/projects/$slug", params: { slug: p.slug } }))}
            >
              <FolderGit2 aria-hidden="true" /> {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem keywords={["resume", "cv"]} onSelect={() => run(() => void navigate({ to: "/resume" }))}>
            <FileText aria-hidden="true" /> Open résumé
          </CommandItem>
          <CommandItem
            onSelect={() =>
              run(() => {
                navigator.clipboard
                  .writeText(profile.email)
                  .then(() => toast.success("Email address copied"))
                  .catch(() => toast.error(`Couldn't copy. The address is ${profile.email}`));
              })
            }
          >
            <Copy aria-hidden="true" /> Copy email address
          </CommandItem>
          <CommandItem onSelect={() => run(() => window.open(profile.github, "_blank", "noopener"))}>
            <Github aria-hidden="true" /> Open GitHub
          </CommandItem>
          <CommandItem onSelect={() => run(() => window.open(profile.linkedin, "_blank", "noopener"))}>
            <Linkedin aria-hidden="true" /> Open LinkedIn
          </CommandItem>
          <CommandItem onSelect={() => run(toggleTheme)}>
            <SunMoon aria-hidden="true" /> Switch light / dark theme
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const isHome = useLocation({ select: (location) => location.pathname === "/" });
  const active = useActiveSection(isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 print:hidden">
      <div
        className={cn(
          "mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-3 rounded-full border pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-500",
          scrolled
            ? "border-border bg-background/70 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.6)] backdrop-blur-xl"
            : "border-transparent",
        )}
      >
        <Brand />
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {sections.map((s) => (
            <SectionLink
              key={s.id}
              id={s.id}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm transition-colors",
                active === s.id
                  ? "bg-primary/12 font-semibold text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              {s.label}
            </SectionLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden h-10 items-center gap-2 rounded-full border bg-card/40 px-3.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground md:inline-flex"
            aria-label="Open quick navigation"
          >
            <Search aria-hidden="true" className="size-4" />
            <kbd className="font-mono text-[0.7rem]">Ctrl K</kbd>
          </button>
          <ThemeToggle />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button type="button" className="icon-link lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-full flex-col overflow-y-auto sm:max-w-sm">
              <SheetTitle className="font-display text-sm uppercase tracking-widest text-muted-foreground">
                Menu
              </SheetTitle>
              <SheetDescription className="sr-only">Jump to a section</SheetDescription>
              <nav aria-label="Mobile" className="mt-2 flex flex-col">
                {sections.map((s, index) => (
                  <SectionLink
                    key={s.id}
                    id={s.id}
                    delay={350}
                    onNavigate={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 border-b py-4 font-display text-2xl font-bold"
                  >
                    <span className="font-mono text-xs font-normal text-primary">0{index + 1}</span>
                    {s.label}
                  </SectionLink>
                ))}
              </nav>
              <ResumeButton variant="glow" className="mt-8 w-full" onNavigate={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <CommandMenu open={paletteOpen} onOpenChange={setPaletteOpen} />
    </header>
  );
}

function ScrollTools() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
      setShowTop(window.scrollY > 700);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="print:hidden">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-primary to-signal"
        style={{ transform: `scaleX(${progress})` }}
      />
      {showTop ? (
        <button
          type="button"
          aria-label="Back to top"
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow transition-transform animate-in fade-in zoom-in hover:-translate-y-1"
        >
          <ArrowUp aria-hidden="true" className="size-5" />
        </button>
      ) : null}
    </div>
  );
}

/** Inertial wheel scrolling on mouse devices, kept in step with ScrollTrigger. */
function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches || !window.matchMedia(FINE_POINTER).matches) {
      return undefined;
    }
    let cleanup = () => {};
    let cancelled = false;

    void import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ lerp: 0.11 });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      setLenis(lenis);
      cleanup = () => {
        setLenis(null);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);
}

/** A soft light and a ring that trail the mouse; the ring grows over anything clickable. */
function Cursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow || !ring) return undefined;
    if (!window.matchMedia(MOTION_OK).matches || !window.matchMedia(FINE_POINTER).matches) {
      return undefined;
    }
    const root = document.documentElement;
    const ringX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3" });
    const glowX = gsap.quickTo(glow, "x", { duration: 0.9, ease: "power3" });
    const glowY = gsap.quickTo(glow, "y", { duration: 0.9, ease: "power3" });

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      root.classList.add("cursor-on");
      ringX(event.clientX);
      ringY(event.clientY);
      glowX(event.clientX);
      glowY(event.clientY);
      const target = event.target instanceof Element ? event.target.closest("a, button, [data-cursor]") : null;
      ring.classList.toggle("is-active", target !== null);
    };
    const leave = () => root.classList.remove("cursor-on");

    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("cursor-on");
    };
  }, []);

  return (
    <>
      <div ref={glowRef} aria-hidden="true" className="cursor-glow" />
      <div ref={ringRef} aria-hidden="true" className="cursor-ring" />
    </>
  );
}

function Footer() {
  const links = [
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <footer className="relative overflow-hidden border-t print:hidden">
      <div className="shell py-14 md:py-20">
        <p className="eyebrow">Open to entry-level opportunities</p>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-5 inline-flex max-w-full items-center gap-4 font-display text-[clamp(1.6rem,6.2vw,5rem)] font-extrabold leading-none tracking-tighter"
        >
          <span className="transition-colors group-hover:text-primary">Let&rsquo;s build together</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-[0.8em] shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </a>
        <div className="mt-12 grid gap-8 border-t pt-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {sections.map((s) => (
              <SectionLink key={s.id} id={s.id} className="transition-colors hover:text-foreground">
                {s.label}
              </SectionLink>
            ))}
            <Link to="/resume" className="transition-colors hover:text-foreground">
              Résumé
            </Link>
          </nav>
          <ul className="flex gap-1">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  className="icon-link border"
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
      </div>
    </footer>
  );
}

export function SiteChrome({ children }: { children: React.ReactNode }) {
  useSmoothScroll();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div aria-hidden="true" className="preloader">
        <div className="text-center">
          <p className="preloader-count text-gradient" />
          <div className="preloader-bar mx-auto" />
          <p className="eyebrow mt-5 text-muted-foreground">{profile.shortName} · Portfolio</p>
        </div>
      </div>
      <div aria-hidden="true" className="aurora" />
      <div aria-hidden="true" className="noise" />
      <Cursor />
      <ScrollTools />
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
