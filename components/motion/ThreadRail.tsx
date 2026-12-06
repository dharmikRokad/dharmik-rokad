"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

type StitchMarker = {
  id: string;
  topPercent: number;
  reached: boolean;
};

export function ThreadRail() {
  const pathname = usePathname();
  const railRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGLineElement>(null);
  const [markers, setMarkers] = useState<StitchMarker[]>([]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);

    let cancelled = false;
    let cleanupGsap: (() => void) | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const setup = async () => {
      const railEl = railRef.current;
      if (!railEl) return;

      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[data-stitch]")
      );

      const computeMarkers = () => {
        const docHeight = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        const totalHeight = Math.max(document.documentElement.scrollHeight, 1);

        const nextMarkers: StitchMarker[] = sections.map((sec, idx) => {
          const rect = sec.getBoundingClientRect();
          const absTop = rect.top + window.scrollY;
          const pct = Math.min(Math.max((absTop / totalHeight) * 100, 2), 97);
          return {
            id: sec.dataset.stitch || sec.id || `stitch-${idx}`,
            topPercent: pct,
            reached: isReduced
              ? true
              : absTop <= window.scrollY + window.innerHeight * 0.6 ||
                docHeight <= 1,
          };
        });
        setMarkers(nextMarkers);
      };

      computeMarkers();

      if (isReduced) {
        if (pathRef.current) {
          pathRef.current.style.strokeDashoffset = "0";
        }
        return;
      }

      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled || !railEl.isConnected) return;

      const ctx = gsap.context(() => {
        if (pathRef.current) {
          gsap.fromTo(
            pathRef.current,
            { strokeDashoffset: 1000 },
            {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3,
              },
            }
          );
        }

        sections.forEach((sec, idx) => {
          const id = sec.dataset.stitch || sec.id || `stitch-${idx}`;
          ScrollTrigger.create({
            trigger: sec,
            start: "top 60%",
            onEnter: () => {
              setMarkers((prev) =>
                prev.map((m) => (m.id === id ? { ...m, reached: true } : m))
              );
            },
            onLeaveBack: () => {
              setMarkers((prev) =>
                prev.map((m) => (m.id === id ? { ...m, reached: false } : m))
              );
            },
          });
        });
      }, railEl);

      cleanupGsap = () => ctx.revert();

      resizeObserver = new ResizeObserver(() => {
        computeMarkers();
        ScrollTrigger.refresh();
      });
      resizeObserver.observe(document.body);

      // Recompute when sections reorder (e.g. Audience toggle)
      mutationObserver = new MutationObserver(() => {
        computeMarkers();
        ScrollTrigger.refresh();
      });
      const mainEl = document.querySelector("main");
      if (mainEl) {
        mutationObserver.observe(mainEl, { childList: true });
      }
    };

    const rafId = requestAnimationFrame(() => {
      void setup();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanupGsap?.();
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
    };
  }, [pathname]);

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-0 z-[800] w-[12px] md:w-[64px]"
    >
      {/* Subtle guide track */}
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l border-dashed border-ink/20" />

      {/* Continuous scrubbed SVG thread */}
      <svg
        viewBox="0 0 4 1000"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-1/2 h-full w-1 -translate-x-1/2 overflow-visible"
        fill="none"
      >
        <line
          ref={pathRef}
          x1="2"
          y1="0"
          x2="2"
          y2="1000"
          stroke="var(--ink)"
          strokeWidth="1.75"
          strokeDasharray="1000"
          strokeDashoffset={reduced ? "0" : "1000"}
        />
      </svg>

      {/* Stitch nodes (hidden on mobile <768px) */}
      <div className="hidden md:block">
        {markers.map((marker) => (
          <span
            key={marker.id}
            style={{ top: `${marker.topPercent}%` }}
            className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-ink transition-all duration-300 ${
              marker.reached
                ? "is-reached bg-accent scale-110"
                : "bg-bg scale-100"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
