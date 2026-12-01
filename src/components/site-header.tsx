"use client";

import { useEffect, useState } from "react";
import { site } from "../../content/site";
import { Magnet } from "@/components/magnet";
import { PaletteButton } from "@/components/command-palette";

const nav = [
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#work", id: "work", label: "Projects" },
  { href: "#resume", id: "resume", label: "Resume" },
  { href: "#github", id: "github", label: "GitHub" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = nav.map((item) => item.id);
    let frame = 0;

    const update = () => {
      frame = 0;
      const marker = 88;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) current = id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  return (
    <header className="header-in sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-8">
        <a href="#top" className="group flex min-h-12 min-w-12 items-center gap-2.5">
          <span aria-hidden="true" className="brackets grid size-8 place-items-center font-serif text-lg text-accent [--l:6px]">
            A
          </span>
          <span className="sr-only font-serif text-lg text-foreground sm:not-sr-only">{site.name}</span>
        </a>
        <nav aria-label="Primary" className="flex items-center">
          <ul className="hidden items-center lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active === item.id ? "true" : undefined}
                  className="nav-link inline-flex min-h-12 items-center px-2.5 text-[13px] tracking-wide text-muted transition-colors duration-150 hover:text-foreground"
                >
                  <span className="nav-mark" aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#work"
            aria-current={active === "work" ? "true" : undefined}
            className="nav-link inline-flex min-h-12 items-center px-2.5 text-sm text-muted transition-colors duration-150 hover:text-foreground lg:hidden"
          >
            <span className="nav-mark" aria-hidden="true" />
            Projects
          </a>
          <Magnet strength={0.18} className="ml-1">
            <a href={site.resumes.ai} target="_blank" rel="noopener" className="btn-primary group px-3.5">
              Resume
              <span aria-hidden="true" className="btn-arrow is-down">
                ↓
              </span>
            </a>
          </Magnet>
          <PaletteButton className="ml-1 inline-flex min-h-12 min-w-12 items-center justify-center gap-1.5 rounded-full border border-line px-3 font-mono text-xs text-muted transition-colors duration-150 hover:text-foreground">
            <span className="hidden sm:inline">⌘K</span>
            <span className="sm:hidden">Menu</span>
          </PaletteButton>
        </nav>
      </div>
    </header>
  );
}
