"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_META } from "@/content/site";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

export function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const nodeRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const id = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(id);
    }

    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadGsap();
      const overlay = overlayRef.current;
      if (cancelled || !overlay || !overlay.isConnected) return;

      const counter = { val: 0 };

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            if (!cancelled) setVisible(false);
          },
        });

        // 2.0s compulsory count-up (0% -> 100%) synced with thread draw
        tl.to(
          counter,
          {
            val: 100,
            duration: 2.0,
            ease: "power2.inOut",
            onUpdate: () => {
              if (!cancelled) setProgress(Math.round(counter.val));
            },
          },
          0
        );

        if (lineRef.current) {
          tl.fromTo(
            lineRef.current,
            { strokeDashoffset: 360 },
            { strokeDashoffset: 0, duration: 1.9, ease: "power2.inOut" },
            0
          );
        }

        if (nodeRef.current) {
          tl.fromTo(
            nodeRef.current,
            { scale: 0, transformOrigin: "center" },
            { scale: 1, duration: 0.3, ease: "back.out(2)" },
            1.75
          );
        }

        // Brief pause at 100%, then cinematic upward curtain wipe
        tl.to(
          overlay,
          {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.75,
            ease: "power4.inOut",
          },
          2.08
        );
      }, overlay);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[1200] flex flex-col justify-between bg-bg p-6 md:p-12"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between font-label text-ink-soft">
        <span>{SITE_META.name}</span>
        <span>Flutter Developer</span>
      </div>

      {/* Center woven thread */}
      <div className="mx-auto w-full max-w-[360px]">
        <svg
          viewBox="0 0 360 16"
          className="h-4 w-full overflow-visible"
          fill="none"
        >
          <line
            x1="0"
            y1="8"
            x2="352"
            y2="8"
            stroke="var(--ink)"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <line
            ref={lineRef}
            x1="0"
            y1="8"
            x2="352"
            y2="8"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeDasharray="360"
            strokeDashoffset="360"
          />
          <circle
            ref={nodeRef}
            cx="354"
            cy="8"
            r="5"
            fill="var(--accent)"
            stroke="var(--ink)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Bottom: large 0->100% display counter (left) & status (right) */}
      <div className="flex items-end justify-between">
        <div className="font-display text-6xl leading-none tracking-tight text-ink tabular-nums sm:text-8xl">
          {progress}
          <span className="text-3xl text-accent sm:text-5xl">%</span>
        </div>
        <p className="font-label text-ink-soft">
          {progress >= 100 ? "Ready ✓" : SITE_META.loaderText}
        </p>
      </div>
    </div>
  );
}
