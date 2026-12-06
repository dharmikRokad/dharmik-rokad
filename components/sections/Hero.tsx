"use client";

import { useEffect, useRef } from "react";
import { HERO_SPEC } from "@/content/hero";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { StickerRing } from "@/components/motion/StickerRing";
import { trackEvent } from "@/lib/analytics";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

export function Hero() {
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const container = detailsRef.current;
    if (!container) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadGsap();
      if (cancelled || !container.isConnected) return;

      const items = Array.from(container.children);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.06,
          }
        );
      }, container);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const handleTalkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent("cta_hero_talk");
    const contactEl = document.getElementById("contact");
    if (!contactEl) return;
    e.preventDefault();
    contactEl.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    setTimeout(() => {
      const firstInput = contactEl.querySelector<HTMLInputElement>(
        'input[name="name"]'
      );
      firstInput?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <section
      id="hero"
      data-stitch="hero"
      className="relative flex min-h-[100svh] items-center pt-24 pb-12 lg:pt-20 lg:pb-12"
    >
      <div className="woven-container w-full">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Sticker ring: on top on mobile, columns 8-12 on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <StickerRing />
          </div>

          {/* Hero details: columns 1-7 on desktop */}
          <div
            ref={detailsRef}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div>
              <Chip>
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full border border-ink bg-accent"
                />
                {HERO_SPEC.availability}
              </Chip>
            </div>

            <h1 className="text-display mt-5 text-ink">{HERO_SPEC.name}</h1>

            <p className="font-display mt-3 text-2xl text-ink sm:text-3xl">
              {HERO_SPEC.tagline}
            </p>

            <p className="mt-4 max-w-xl text-base text-ink-soft md:text-lg">
              {HERO_SPEC.supportingLine}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button href="#contact" onClick={handleTalkClick}>
                {HERO_SPEC.primaryCta}
              </Button>
              <Button
                href="#work"
                variant="secondary"
                onClick={() => trackEvent("cta_hero_work")}
              >
                {HERO_SPEC.secondaryCta}
              </Button>
            </div>

            {/* Scroll cue */}
            <div className="mt-8">
              <a
                href="#proof"
                aria-label="Scroll to key numbers"
                className="inline-flex items-center gap-2.5 text-ink-soft transition-colors hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className="h-6 w-px border-l border-dashed border-ink/50"
                />
                <span className="font-label">{HERO_SPEC.scrollCue}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
