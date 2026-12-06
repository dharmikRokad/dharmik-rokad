"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/content/projects";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Reveal } from "@/components/motion/Reveal";
import { trackEvent } from "@/lib/analytics";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

export function SelectedWork() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [floatingEnabled, setFloatingEnabled] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<((v: number) => void) | null>(null);
  const yToRef = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.innerWidth >= 1280;
    if (!fine || !wide) return;

    setFloatingEnabled(true);
    let cancelled = false;

    void (async () => {
      const { gsap } = await loadGsap();
      if (cancelled || !previewRef.current) return;
      xToRef.current = gsap.quickTo(previewRef.current, "x", {
        duration: 0.28,
        ease: "power3.out",
      });
      yToRef.current = gsap.quickTo(previewRef.current, "y", {
        duration: 0.28,
        ease: "power3.out",
      });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!floatingEnabled) return;
    xToRef.current?.(e.clientX + 28);
    yToRef.current?.(Math.max(88, Math.min(e.clientY - 180, window.innerHeight - 400)));
  };

  const activeProject: Project | undefined = PROJECTS.find(
    (p) => p.slug === hoveredSlug
  );

  return (
    <section
      id="work"
      data-stitch="work"
      onPointerMove={handlePointerMove}
      className="woven-section relative"
    >
      <div className="woven-container">
        <Reveal>
          <p className="font-label text-ink-soft">Selected work</p>
          <h2 className="text-h2 mt-3 max-w-2xl text-ink">
            Apps shipped to real users, measured after launch day.
          </h2>
        </Reveal>

        {/* Desktop numbered rows + Mobile/tablet cards */}
        <div className="mt-12 border-t border-dashed border-ink/35">
          {PROJECTS.map((project) => {
            const isDimmed =
              hoveredSlug !== null && hoveredSlug !== project.slug;
            const formattedIdx = String(project.index).padStart(2, "0");

            return (
              <div
                key={project.slug}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                className={`group border-b border-dashed border-ink/35 py-7 transition-opacity duration-200 ${
                  isDimmed ? "xl:opacity-40" : "opacity-100"
                }`}
              >
                <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:items-center">
                  {/* Index numeral */}
                  <div className="md:col-span-2">
                    <span className="font-display text-4xl text-ink md:text-5xl">
                      {formattedIdx}
                    </span>
                  </div>

                  {/* Title & Outcome */}
                  <div className="md:col-span-6">
                    <Link
                      href={`/work/${project.slug}`}
                      onClick={() =>
                        trackEvent("work_row_open", { slug: project.slug })
                      }
                      className="inline-flex items-center gap-2 font-display text-2xl text-ink group-hover:underline decoration-accent decoration-2 underline-offset-4 md:text-3xl"
                    >
                      {project.title}
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                    <p className="mt-2 text-ink-soft">{project.outcome}</p>
                  </div>

                  {/* Platform, Year, Store link */}
                  <div className="flex flex-wrap items-center gap-4 md:col-span-4 md:justify-end">
                    <span className="font-label text-ink-soft">
                      {project.platform}
                    </span>
                    <span className="font-label text-ink">
                      {project.year}
                    </span>
                    {project.storeUrl && (
                      <a
                        href={project.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border border-ink px-3 py-1 font-label text-ink hover:bg-accent hover:text-[#1B2A4A] transition-colors"
                      >
                        Store
                      </a>
                    )}
                  </div>
                </div>

                {/* Mobile / Tablet inline screenshot card (<1280px) */}
                <div className="mt-6 xl:hidden">
                  <Link
                    href={`/work/${project.slug}`}
                    onClick={() =>
                      trackEvent("work_row_open", { slug: project.slug })
                    }
                    className="block max-w-[220px]"
                  >
                    <PhoneFrame label={`${project.title} preview`}>
                      <Image
                        src={project.cover}
                        alt={`${project.title} app screen`}
                        width={360}
                        height={760}
                        className="h-full w-full object-cover"
                      />
                    </PhoneFrame>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop floating pointer-lag phone preview (I-09) */}
      {floatingEnabled && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 z-[850] hidden w-[210px] transition-opacity duration-200 xl:block ${
            activeProject ? "opacity-100" : "opacity-0"
          }`}
        >
          {activeProject && (
            <PhoneFrame>
              <Image
                src={activeProject.cover}
                alt=""
                width={360}
                height={760}
                className="h-full w-full object-cover"
              />
            </PhoneFrame>
          )}
        </div>
      )}
    </section>
  );
}
