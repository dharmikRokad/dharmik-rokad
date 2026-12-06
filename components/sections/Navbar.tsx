"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_CTA, NAV_LINKS, SITE_META } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const lastYRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 120 && y > lastYRef.current && !mobileOpen) {
        setHidden(true);
      } else if (y < lastYRef.current) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // Observe sections on homepage for active marigold stitch underline
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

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
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  // Focus trap & Escape handling for mobile menu
  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(
          drawer.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    focusables[0]?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleContactJump = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent("cta_nav_talk");
    setMobileOpen(false);
    if (!isHome) return;
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      e.preventDefault();
      contactEl.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const firstInput = contactEl.querySelector<HTMLInputElement>(
          'input[name="name"]'
        );
        firstInput?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[900] h-[72px] woven-shell transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-bg/95 backdrop-blur-none border-b border-dashed border-ink/35"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="woven-container flex h-full items-center justify-between gap-6"
        >
          <Link
            href="/"
            className="font-display text-lg tracking-tight text-ink hover:opacity-80 transition-opacity"
          >
            {SITE_META.name}
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = isHome && activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="relative py-2 font-label text-ink transition-colors hover:text-ink-soft"
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] border-b-2 border-dashed border-accent transition-opacity duration-200 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Button
              href={NAV_CTA.href}
              onClick={handleContactJump}
              className="hidden md:inline-flex"
            >
              {NAV_CTA.label}
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-ink bg-bg text-ink md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[950] flex flex-col justify-between bg-bg p-6 pt-20 md:hidden"
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="absolute right-6 top-4 inline-flex h-11 w-11 items-center justify-center border border-ink text-ink"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((item) => (
              <li key={item.sectionId}>
                <Link
                  href={item.href}
                  onClick={handleNavClick}
                  className="font-display text-4xl text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="border-t border-dashed border-ink/35 pt-6">
            <Button
              href={NAV_CTA.href}
              onClick={handleContactJump}
              className="w-full"
            >
              {NAV_CTA.label}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
