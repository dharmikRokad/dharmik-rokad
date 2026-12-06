"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_CONTENT } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { usePortfolioFlow } from "@/components/sections/PortfolioFlowContext";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/gsap";

const HERO_SCREENS = PROJECTS.slice(0, 4).map((p) => ({
  slug: p.slug,
  title: p.title,
  src: p.cover,
}));

export function Hero() {
  const { audience, setAudience } = usePortfolioFlow();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [wiping, setWiping] = useState(false);
  const [lineFade, setLineFade] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    if (prefersReducedMotion() || paused) return;
    timerRef.current = setInterval(() => {
      setWiping(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % HERO_SCREENS.length);
        setWiping(false);
      }, 180);
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused]);

  const handleAudienceChange = (mode: "project" | "hiring") => {
    if (mode === audience) return;
    if (!prefersReducedMotion()) {
      setLineFade(true);
      setTimeout(() => {
        setAudience(mode);
        setLineFade(false);
      }, 140);
    } else {
      setAudience(mode);
    }
  };

  const handleDotSelect = (idx: number) => {
    if (idx === activeIndex) return;
    if (!prefersReducedMotion()) {
      setWiping(true);
      setTimeout(() => {
        setActiveIndex(idx);
        setWiping(false);
      }, 160);
    } else {
      setActiveIndex(idx);
    }
  };

  const currentScreen = HERO_SCREENS[activeIndex];

  return (
    <section
      id="hero"
      data-stitch="hero"
      className="relative pt-24 pb-12 md:pt-28 md:pb-16"
    >
      <div className="woven-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left 7 columns: Type & Controls */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Chip>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent border border-ink"
                />
                {HERO_CONTENT.availability}
              </Chip>
            </div>

            <h1 className="text-display mt-5 text-ink">
              {HERO_CONTENT.tagline}
            </h1>

            {/* Audience Toggle (I-06) */}
            <div
              role="group"
              aria-label="Audience mode"
              className="mt-6 inline-flex border border-ink bg-surface p-1"
            >
              {HERO_CONTENT.toggles.map((toggle) => {
                const active = audience === toggle.id;
                return (
                  <button
                    key={toggle.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleAudienceChange(toggle.id)}
                    className={`px-4 py-2 font-label transition-colors duration-200 cursor-pointer ${
                      active
                        ? "bg-accent text-[#1B2A4A]"
                        : "bg-transparent text-ink hover:text-ink-soft"
                    }`}
                  >
                    {toggle.label}
                  </button>
                );
              })}
            </div>

            <p
              className={`mt-4 max-w-xl text-base md:text-lg text-ink-soft transition-opacity duration-200 ${
                lineFade ? "opacity-0" : "opacity-100"
              }`}
            >
              {HERO_CONTENT.supportingLines[audience]}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Button
                href="#work"
                onClick={() => trackEvent("cta_hero_work")}
              >
                {HERO_CONTENT.ctaLabel}
              </Button>

              <a
                href="#proof"
                aria-label="Scroll to key numbers"
                className="inline-flex items-center gap-2.5 text-ink-soft hover:text-ink transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="h-6 w-px border-l border-dashed border-ink/50"
                />
                <span className="font-label">{HERO_CONTENT.scrollCue}</span>
              </a>
            </div>
          </div>

          {/* Right 5 columns: PhoneFrame Carousel (I-05) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div
              className="w-full max-w-[260px] sm:max-w-[275px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <PhoneFrame label={`${currentScreen.title} app preview`}>
                <div
                  className={`relative h-full w-full transition-all duration-300 ${
                    wiping
                      ? "opacity-0 scale-[0.98]"
                      : "opacity-100 scale-100"
                  }`}
                >
                  <Image
                    src={currentScreen.src}
                    alt={`${currentScreen.title} mobile screen`}
                    width={360}
                    height={760}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Thread-stitch wipe indicator */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 border-t-2 border-dashed border-accent transition-opacity duration-150 ${
                    wiping ? "opacity-100" : "opacity-0"
                  }`}
                />
              </PhoneFrame>

              {/* Dot selector */}
              <div className="mt-4 flex items-center justify-between px-2">
                <span className="font-label text-ink-soft">
                  {currentScreen.title}
                </span>
                <div className="flex items-center gap-2" role="tablist" aria-label="App previews">
                  {HERO_SCREENS.map((screen, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={screen.slug}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Show ${screen.title} preview`}
                        onClick={() => handleDotSelect(idx)}
                        className={`h-2.5 w-2.5 rounded-full border border-ink transition-all duration-200 cursor-pointer ${
                          isCurrent ? "bg-accent scale-110" : "bg-bg"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
