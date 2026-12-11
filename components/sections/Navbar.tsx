"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { NAV_LINKS } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [isDark, setIsDark] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
    };
    const rafId = requestAnimationFrame(syncTheme);

    const onThemeChange = (e: Event) => {
      const next = (e as CustomEvent<{ theme?: string }>).detail?.theme;
      if (next) setIsDark(next === "dark");
      else syncTheme();
    };

    window.addEventListener("woven:theme-changed", onThemeChange);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("woven:theme-changed", onThemeChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 80);
      if (y > 140 && y > lastYRef.current) {
        setHidden(true);
      } else if (y < lastYRef.current) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_LINKS.map((l) =>
      document.getElementById(l.sectionId)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (!isHome) return;
    const target = document.getElementById(sectionId);
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const handleThemeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent("woven:hot-reload", {
        detail: {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        },
      })
    );
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[900] woven-shell transition-all duration-300 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-bg/92 py-4 border-b border-dashed border-ink/35"
          : "bg-transparent pt-8 pb-4 border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="woven-container flex items-center justify-between gap-4"
      >
        <ul className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {NAV_LINKS.map((item) => {
            const isActive = isHome && activeSection === item.sectionId;
            return (
              <li key={item.sectionId} className="shrink-0">
                <Link
                  href={item.href}
                  onClick={(e) => handleClick(e, item.sectionId)}
                  className={`relative inline-block pb-1.5 font-mono text-[14px] lowercase tracking-normal transition-colors duration-200 ${
                    isActive
                      ? "text-ink"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left border-b-2 border-dashed border-accent transition-transform duration-200 ease-out ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Theme toggle icon button with hover "Hot Reload [R]" tooltip */}
        <div className="group relative shrink-0">
          <button
            type="button"
            onClick={handleThemeToggle}
            aria-label="Toggle theme (Hot Reload R)"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/35 bg-surface/70 text-ink transition-colors duration-200 hover:border-ink hover:bg-accent hover:text-[#1B2A4A] cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Moon className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>

          <div
            role="tooltip"
            className="pointer-events-none absolute right-0 top-full mt-2 hidden whitespace-nowrap border border-ink bg-surface px-2.5 py-1 font-label text-ink group-hover:flex group-focus-within:flex items-center gap-1.5"
          >
            <span>Hot Reload</span>
            <kbd className="border border-ink/40 bg-bg px-1 py-0.5 text-[10px]">
              R
            </kbd>
          </div>
        </div>
      </nav>
    </header>
  );
}
