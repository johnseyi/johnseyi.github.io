import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import { useActiveSection } from "../hooks/useActiveSection";
import Icon from "./Icon";
import { CvButton } from "./Shared";

const sectionIds = navLinks.map((l) => l.href.slice(1));

/** The icon follows the `dark` class set before first paint, so it is right before React starts. */
function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);

  const toggle = () => {
    const next = document.documentElement.classList.toggle("dark");
    setDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Storage is unavailable. The theme still applies to this visit.
    }
  };

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-label="Dark theme" aria-pressed={dark}>
      <Icon name="moon" className="dark:hidden" />
      <Icon name="sun" className="hidden dark:block" />
    </button>
  );
}

export default function Header() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    const onOutside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex min-h-11 flex-col justify-center leading-tight">
          <span className="font-semibold tracking-tight whitespace-nowrap">{profile.name}</span>
          <span className="hidden text-[0.8125rem] text-muted xs:block">Full-Stack Developer</span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navLinks.map((l) => {
              const current = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={current ? "location" : undefined}
                    className={`relative flex min-h-11 items-center px-3.5 text-[0.9375rem] transition-colors hover:text-ink ${
                      current ? "text-ink after:absolute after:inset-x-3.5 after:bottom-1.5 after:h-0.5 after:bg-accent" : "text-muted"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <CvButton className="btn btn-secondary mr-1 max-sm:hidden" />
          <CvButton className="btn btn-secondary mr-1 px-3 sm:hidden" label="CV" />
          <ThemeToggle />
          <button
            ref={toggle}
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-bg shadow-lift lg:hidden"
      >
        <ul className="shell py-3">
          {navLinks.map((l) => (
            <li key={l.href} className="border-b border-line">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active === l.href.slice(1) ? "location" : undefined}
                className="flex min-h-13 items-center text-lg font-medium aria-[current=location]:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="shell grid gap-3 pt-3 pb-6 xs:grid-cols-2">
          <CvButton className="btn btn-primary" />
          <a href={`mailto:${profile.email}`} className="btn btn-secondary">
            <Icon name="mail" />
            Email me
          </a>
        </div>
      </nav>
    </header>
  );
}
