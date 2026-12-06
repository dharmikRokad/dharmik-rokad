"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { KIND_WORDS_SECTION, TESTIMONIALS } from "@/content/testimonials";
import { Reveal } from "@/components/motion/Reveal";
import { prefersReducedMotion } from "@/lib/gsap";

export function KindWords() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const hasCarousel = TESTIMONIALS.length >= 3;

  const stepSlide = (delta: number) => {
    if (TESTIMONIALS.length === 0) return;
    const next =
      (activeIndex + delta + TESTIMONIALS.length) % TESTIMONIALS.length;
    if (prefersReducedMotion()) {
      setActiveIndex(next);
      return;
    }
    setFading(true);
    setTimeout(() => {
      setActiveIndex(next);
      setFading(false);
    }, 150);
  };

  return (
    <section
      id="kind-words"
      data-stitch="kind-words"
      className="woven-section border-t border-dashed border-ink/35"
    >
      <div className="woven-container">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-label text-ink-soft">
              {KIND_WORDS_SECTION.eyebrow}
            </p>
            <h2 className="text-h2 mt-3 max-w-2xl text-ink">
              {KIND_WORDS_SECTION.heading}
            </h2>
          </div>

          {hasCarousel && (
            <div className="flex items-center gap-3">
              <span className="font-label text-ink-soft">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(TESTIMONIALS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous quote"
                onClick={() => stepSlide(-1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-ink bg-surface text-ink transition-colors duration-200 hover:bg-accent hover:text-[#1B2A4A] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                aria-label="Next quote"
                onClick={() => stepSlide(1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-ink bg-surface text-ink transition-colors duration-200 hover:bg-accent hover:text-[#1B2A4A] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </Reveal>

        <Reveal stagger className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {TESTIMONIALS.length > 0 && (
            <div className="lg:col-span-8">
              {hasCarousel ? (
                <blockquote
                  className={`h-full border border-ink bg-surface p-8 md:p-10 transition-all duration-200 ease-out ${
                    fading
                      ? "opacity-0 translate-y-1"
                      : "opacity-100 translate-y-0"
                  }`}
                >
                  <p className="font-display text-2xl text-ink md:text-3xl">
                    “{TESTIMONIALS[activeIndex].quote}”
                  </p>
                  <footer className="mt-6 border-t border-dashed border-ink/30 pt-4 font-label text-ink-soft">
                    {TESTIMONIALS[activeIndex].name} ·{" "}
                    {TESTIMONIALS[activeIndex].role},{" "}
                    {TESTIMONIALS[activeIndex].company}
                  </footer>
                </blockquote>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {TESTIMONIALS.map((t) => (
                    <blockquote
                      key={t.id}
                      className="border border-ink bg-surface p-8"
                    >
                      <p className="font-display text-xl text-ink">
                        “{t.quote}”
                      </p>
                      <footer className="mt-6 border-t border-dashed border-ink/30 pt-4 font-label text-ink-soft">
                        {t.name} · {t.role}, {t.company}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Always keep the "your name here" note card visible */}
          <div
            className={
              TESTIMONIALS.length > 0
                ? "lg:col-span-4"
                : "lg:col-span-8"
            }
          >
            <div className="flex h-full flex-col justify-between border border-dashed border-ink bg-bg p-8">
              <p className="font-display text-2xl text-ink">
                “{KIND_WORDS_SECTION.placeholder.quote}”
              </p>
              <Link
                href={KIND_WORDS_SECTION.placeholder.ctaHref}
                className="mt-6 inline-flex items-center gap-2 font-label text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-ink-soft"
              >
                {KIND_WORDS_SECTION.placeholder.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
