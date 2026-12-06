"use client";

import { useEffect, useRef, useState } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="treeitem"], input, select, textarea, label';

export function NeedleCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.innerWidth >= 1280;
    if (!fine || !wide) return;

    setEnabled(true);
    document.body.classList.add("has-needle-cursor");

    let cleanup: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadGsap();
      const dot = dotRef.current;
      if (!dot) return;

      gsap.set(dot, { xPercent: -50, yPercent: -50, opacity: 0 });

      const xTo = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3.out" });
      const yTo = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3.out" });

      const onMove = (e: PointerEvent) => {
        gsap.set(dot, { opacity: 1 });
        xTo(e.clientX);
        yTo(e.clientY);

        const target = e.target as HTMLElement | null;
        const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
        if (isInteractive) {
          gsap.to(dot, {
            width: 40,
            height: 40,
            backgroundColor: "transparent",
            borderColor: "var(--accent)",
            borderWidth: 1.5,
            duration: 0.2,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          gsap.to(dot, {
            width: 8,
            height: 8,
            backgroundColor: "var(--ink)",
            borderColor: "var(--ink)",
            borderWidth: 0,
            duration: 0.2,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      };

      const onLeave = () => {
        gsap.to(dot, { opacity: 0, duration: 0.15 });
      };

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);

      cleanup = () => {
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("mouseleave", onLeave);
      };
    })();

    return () => {
      document.body.classList.remove("has-needle-cursor");
      cleanup?.();
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[1300] h-2 w-2 rounded-full bg-ink"
    />
  );
}
