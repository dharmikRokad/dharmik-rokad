"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { PROCESS_SECTION } from "@/content/site";
import { StitchNode } from "@/components/ui/StitchNode";
import { Reveal } from "@/components/motion/Reveal";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

export function Process() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [revealedCount, setRevealedCount] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const rafId = requestAnimationFrame(() =>
        setRevealedCount(PROCESS_SECTION.steps.length)
      );
      return () => cancelAnimationFrame(rafId);
    }

    const el = sectionRef.current;
    if (!el) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled || !el.isConnected) return;

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 75%",
          once: true,
          onEnter: () => {
            PROCESS_SECTION.steps.forEach((_, idx) => {
              setTimeout(() => {
                if (!cancelled) {
                  setRevealedCount((prev) => Math.max(prev, idx + 1));
                }
              }, idx * 140);
            });
          },
        });
      }, el);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-i-work"
      data-stitch="how-i-work"
      className="woven-section border-t border-dashed border-ink/35"
    >
      <div className="woven-container">
        <Reveal>
          <p className="font-label text-ink-soft">{PROCESS_SECTION.eyebrow}</p>
          <h2 className="text-h2 mt-3 max-w-2xl text-ink">
            {PROCESS_SECTION.heading}
          </h2>
        </Reveal>

        {/* Horizontal seam connecting 4 stitch nodes on desktop */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-[11px] border-t border-dashed border-ink/40"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_SECTION.steps.map((step, idx) => {
              const isRevealed = idx < revealedCount;
              const isOpen = openId === step.id;

              return (
                <div
                  key={step.id}
                  className={`relative flex flex-col transition-all duration-500 ease-out ${
                    isRevealed
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                >
                  {/* Stitch node on the horizontal seam */}
                  <div className="mb-5 flex items-center gap-3">
                    <StitchNode reached={isRevealed} />
                    <span className="font-label text-ink-soft">
                      0{step.index}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col border border-ink bg-surface p-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`process-detail-${step.id}`}
                      onClick={() =>
                        setOpenId((prev) => (prev === step.id ? null : step.id))
                      }
                      className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <h3 className="font-display text-2xl text-ink">
                        {step.title}
                      </h3>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink transition-transform duration-200 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>

                    <p className="mt-3 text-sm text-ink-soft leading-relaxed">
                      {step.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <p className="border-t border-dashed border-ink/30 pt-3 font-label text-ink leading-relaxed">
                        {step.deliverable}
                      </p>
                    </div>

                    <div
                      id={`process-detail-${step.id}`}
                      className="grid transition-[grid-template-rows,opacity] duration-[250ms] ease-out"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="mt-3 border-t border-dashed border-ink/25 pt-3 text-sm text-ink-soft">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
