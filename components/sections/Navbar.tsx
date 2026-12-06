"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const lastYRef = useRef(0);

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
      <nav aria-label="Primary" className="woven-container">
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
      </nav>
    </header>
  );
}
