"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/gsap";
import { StitchNode } from "@/components/ui/StitchNode";

type StitchMarker = {
  id: string;
  topPercent: number;
  reached: boolean;
};

const RAIL_TOP_PCT = 8;
const RAIL_BOTTOM_PCT = 92;

export function ThreadRail() {
  const pathname = usePathname();
  const railRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGLineElement>(null);
  const [markers, setMarkers] = useState<StitchMarker[]>([]);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    let rafId = 0;

    const updateRail = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section[data-stitch]")
      );
      if (sections.length === 0) {
        setMarkers([]);
        return;
      }

      const n = sections.length;
      const nodePcts = sections.map((_, i) =>
        n === 1
          ? 50
          : Math.round(
              (RAIL_TOP_PCT + (i / (n - 1)) * (RAIL_BOTTOM_PCT - RAIL_TOP_PCT)) *
                10
            ) / 10
      );

      if (isReduced) {
        if (pathRef.current) {
          pathRef.current.style.strokeDashoffset = "0";
        }
        setMarkers(
          sections.map((sec, i) => ({
            id: sec.dataset.stitch || sec.id || `stitch-${i}`,
            topPercent: nodePcts[i],
            reached: true,
          }))
        );
        return;
      }

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxRawScroll = Math.max(
        document.documentElement.scrollHeight - vh,
        1
      );

      // Detect pinned #work section so the rail pauses while scrolling horizontally
      const workEl = document.getElementById("work");
      const pinSpacer =
        workEl?.parentElement?.classList.contains("pin-spacer")
          ? workEl.parentElement
          : null;

      const pinStart = pinSpacer
        ? pinSpacer.getBoundingClientRect().top + scrollY
        : workEl
          ? workEl.getBoundingClientRect().top + scrollY
          : Infinity;

      const pinExtra =
        pinSpacer && workEl
          ? Math.max(0, pinSpacer.offsetHeight - workEl.offsetHeight)
          : 0;

      const toEffectiveY = (rawY: number) => {
        if (pinExtra <= 0 || rawY <= pinStart) return rawY;
        if (rawY <= pinStart + pinExtra) return pinStart;
        return rawY - pinExtra;
      };

      const currentEffY = toEffectiveY(scrollY);
      const maxEffY = Math.max(1, toEffectiveY(maxRawScroll));

      // Compute monotonic effective trigger Y for each section
      const triggerY = sections.map((sec, i) => {
        if (i === 0) return 0;
        if (i === n - 1) return maxEffY;
        if (sec.id === "work" && pinSpacer) {
          return Math.max(0, pinStart);
        }
        const absTop = sec.getBoundingClientRect().top + scrollY;
        return Math.max(0, toEffectiveY(absTop - vh * 0.55));
      });

      // Ensure strictly non-decreasing triggers
      for (let i = 1; i < triggerY.length; i++) {
        if (triggerY[i] < triggerY[i - 1]) {
          triggerY[i] = triggerY[i - 1] + 1;
        }
      }

      // Piecewise linear thread percentage matching the equally spaced nodes
      let threadPct = nodePcts[0];
      if (currentEffY >= triggerY[n - 1]) {
        threadPct = 100;
      } else {
        for (let i = 0; i < n - 1; i++) {
          const startY = triggerY[i];
          const endY = triggerY[i + 1];
          if (currentEffY >= startY && currentEffY <= endY) {
            const span = Math.max(1, endY - startY);
            const localT = (currentEffY - startY) / span;
            threadPct =
              nodePcts[i] + localT * (nodePcts[i + 1] - nodePcts[i]);
            break;
          }
        }
      }

      if (pathRef.current) {
        const offset = 1000 - (Math.min(100, Math.max(0, threadPct)) / 100) * 1000;
        pathRef.current.style.strokeDashoffset = offset.toFixed(1);
      }

      const nextMarkers: StitchMarker[] = sections.map((sec, i) => ({
        id: sec.dataset.stitch || sec.id || `stitch-${i}`,
        topPercent: nodePcts[i],
        reached: currentEffY >= triggerY[i] - 2,
      }));

      setMarkers((prev) => {
        if (
          prev.length === nextMarkers.length &&
          prev.every(
            (m, i) =>
              m.id === nextMarkers[i].id &&
              m.topPercent === nextMarkers[i].topPercent &&
              m.reached === nextMarkers[i].reached
          )
        ) {
          return prev;
        }
        return nextMarkers;
      });
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateRail);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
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

      {/* Continuous SVG thread */}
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
          strokeDashoffset="1000"
        />
      </svg>

      {/* Equally spaced shirt-button stitch nodes (hidden on mobile <768px) */}
      <div className="hidden md:block">
        {markers.map((marker) => (
          <div
            key={marker.id}
            style={{ top: `${marker.topPercent}%` }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <StitchNode reached={marker.reached} />
          </div>
        ))}
      </div>
    </div>
  );
}
