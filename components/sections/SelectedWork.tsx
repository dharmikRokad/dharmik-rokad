"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/content/projects";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Chip } from "@/components/ui/Chip";
import { trackEvent } from "@/lib/analytics";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

const MAX_FEATURED = 5;

function getPlatformLinks(project: Project) {
  return project.platformLinks ?? [];
}

function ProjectScreenCarousel({
  screens,
  title,
}: {
  screens: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const hasMultiple = screens.length > 1;

  useEffect(() => {
    if (!hasMultiple || paused || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % screens.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [hasMultiple, paused, screens.length]);

  return (
    <div
      className="flex items-center gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="w-[195px] sm:w-[225px] lg:w-[250px] shrink-0">
        <PhoneFrame label={`${title} screens`}>
          <div className="relative h-full w-full overflow-hidden">
            <div
              className="flex h-full w-full flex-col transition-transform duration-500 ease-out"
              style={{ transform: `translateY(-${index * 100}%)` }}
            >
              {screens.map((src, i) => (
                <div key={src} className="h-full w-full shrink-0">
                  <Image
                    src={src}
                    alt={`${title} screen ${i + 1}`}
                    width={360}
                    height={760}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </PhoneFrame>
      </div>

      {hasMultiple && (
        <div
          className="flex flex-col gap-2"
          role="tablist"
          aria-label={`${title} screen selector`}
        >
          {screens.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${title} screen ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`w-2 rounded-full border border-ink transition-all duration-200 cursor-pointer ${
                i === index ? "h-5 bg-accent" : "h-2 bg-bg hover:bg-surface"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const featured = PROJECTS.slice(0, MAX_FEATURED);
  const hasMore = PROJECTS.length > MAX_FEATURED;
  const totalSlides = featured.length + (hasMore ? 1 : 0);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || totalSlides <= 1) return;
    const sectionEl = sectionRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !viewportEl || !trackEl) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadGsap();
      if (cancelled || !sectionEl.isConnected) return;

      const getDistance = () =>
        Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

      const ctx = gsap.context(() => {
        gsap.to(trackEl, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: () => `+=${Math.max(getDistance(), 400)}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                totalSlides - 1,
                Math.floor(self.progress * totalSlides)
              );
              setActiveSlide(idx);
            },
          },
        });
      }, sectionEl);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [totalSlides]);

  return (
    <section
      ref={sectionRef}
      id="work"
      data-stitch="work"
      className="relative overflow-hidden border-t border-dashed border-ink/35 bg-bg"
    >
      <div
        ref={viewportRef}
        className="flex min-h-[100svh] w-full flex-col justify-center py-16 md:py-20"
      >
        {/* Top bar: section eyebrow + slide counter */}
        <div className="woven-container mb-8 flex items-center justify-between gap-4">
          <p className="font-label text-ink-soft">Selected work</p>
          <div className="flex items-center gap-3">
            <span className="font-label text-ink">
              {String(activeSlide + 1).padStart(2, "0")} /{" "}
              {String(totalSlides).padStart(2, "0")}
            </span>
            <div
              aria-hidden="true"
              className="hidden h-1 w-24 overflow-hidden bg-surface sm:block"
            >
              <div
                className="h-full bg-accent transition-all duration-200"
                style={{
                  width: `${((activeSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex flex-nowrap items-center will-change-transform motion-reduce:overflow-x-auto motion-reduce:snap-x motion-reduce:snap-mandatory"
        >
          {featured.map((project) => {
            const formattedIdx = String(project.index).padStart(2, "0");
            const links = getPlatformLinks(project);

            return (
              <article
                key={project.slug}
                className="w-full shrink-0 motion-reduce:snap-start"
              >
                <div className="woven-container">
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Left: App Screenshots (vertical carousel when multiple) */}
                    <div className="flex items-center justify-center lg:col-span-5 lg:justify-start">
                      <ProjectScreenCarousel
                        screens={
                          project.screens.length > 0
                            ? project.screens
                            : [project.cover]
                        }
                        title={project.title}
                      />
                    </div>

                    {/* Right: Name, Description, Platforms (with links), Technologies */}
                    <div className="lg:col-span-7">
                      <div className="flex items-center gap-4">
                        <span className="font-display text-4xl text-ink md:text-5xl">
                          {formattedIdx}
                        </span>
                        <span className="h-px w-8 border-t border-dashed border-ink/40" />
                        <span className="font-label text-ink-soft">
                          {project.year}
                        </span>
                      </div>

                      {project.hasCaseStudy ? (
                        <h3 className="mt-4">
                          <Link
                            href={`/work/${project.slug}`}
                            onClick={() =>
                              trackEvent("work_row_open", { slug: project.slug })
                            }
                            className="group inline-flex items-center gap-3 font-display text-3xl text-ink hover:underline decoration-accent decoration-2 underline-offset-4 sm:text-4xl lg:text-5xl"
                          >
                            {project.title}
                            <ArrowUpRight
                              className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.5}
                            />
                          </Link>
                        </h3>
                      ) : (
                        <h3 className="font-display mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl">
                          {project.title}
                        </h3> 
                      )}

                      <p className="mt-4 max-w-xl text-base text-ink-soft md:text-lg">
                        {project.outcome}
                      </p>

                      {/* Platforms with embedded store/web links */}
                      <div className="mt-7">
                        <p className="font-label text-ink-soft mb-3">
                          Platforms
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {links?.map((item) =>
                            item.url ? (
                              <a
                                key={item.label}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-ink bg-surface px-4 py-2 font-label text-ink transition-colors duration-200 hover:bg-accent hover:text-[#1B2A4A]"
                              >
                                <span>{item.label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  strokeWidth={1.5}
                                />
                              </a>
                            ) : (
                              <span
                                key={item.label}
                                className="inline-flex items-center border border-ink/40 bg-transparent px-4 py-2 font-label text-ink-soft"
                              >
                                {item.label}
                              </span>
                            )
                          )}
                        </div>
                      </div>

                      {/* Technologies used */}
                      <div className="mt-6">
                        <p className="font-label text-ink-soft mb-3">
                          Technologies
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <Chip key={t}>{t}</Chip>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Conditional "Show more" slide when PROJECTS.length > 5 */}
          {hasMore && (
            <div className="w-[75%] sm:w-[30%] min-w-[280px] shrink-0 self-stretch motion-reduce:snap-start">
              <Link
                href="/work"
                className="group flex h-full min-h-[380px] flex-col justify-between border-l-2 border-ink bg-accent p-8 text-[#1B2A4A] transition-colors duration-200 hover:bg-ink hover:text-bg"
              >
                <div>
                  <p className="font-label opacity-80">
                    +{PROJECTS.length - MAX_FEATURED} more builds
                  </p>
                  <h3 className="font-display mt-4 text-3xl leading-tight">
                    Show more projects
                  </h3>
                  <p className="mt-4 text-sm opacity-85">
                    Open the full archive of shipped apps and platforms.
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-2 font-label underline decoration-2 underline-offset-4">
                  <span>View archive</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
