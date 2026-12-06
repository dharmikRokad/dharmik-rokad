"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_META } from "@/content/site";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

const LOADER_SEEN_KEY = "woven-loader-seen";

export function Loader() {
  const [visible, setVisible] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const dismissedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    try {
      if (sessionStorage.getItem(LOADER_SEEN_KEY)) return;
    } catch {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let ctxRevert: (() => void) | undefined;
    const rafId = requestAnimationFrame(() => setVisible(true));

    const finish = async () => {
      if (dismissedRef.current) return;
      dismissedRef.current = true;
      try {
        sessionStorage.setItem(LOADER_SEEN_KEY, "1");
      } catch {
        // ignore
      }

      const overlay = overlayRef.current;
      if (!overlay) {
        setVisible(false);
        return;
      }

      const { gsap } = await loadGsap();
      gsap.to(overlay, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.45,
        ease: "power3.inOut",
        onComplete: () => setVisible(false),
      });
    };

    (async () => {
      const { gsap } = await loadGsap();
      if (dismissedRef.current) return;

      const ctx = gsap.context(() => {
        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { strokeDashoffset: 320 },
            { strokeDashoffset: 0, duration: 0.75, ease: "power2.out" }
          );
        }
        if (textRef.current) {
          gsap.fromTo(
            textRef.current,
            { opacity: 0, y: 6 },
            { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
          );
        }
      });
      ctxRevert = () => ctx.revert();

      timer = setTimeout(() => {
        void finish();
      }, 900);
    })();

    const handleSkip = () => {
      if (timer) clearTimeout(timer);
      void finish();
    };

    window.addEventListener("keydown", handleSkip, { once: true });
    window.addEventListener("pointerdown", handleSkip, { once: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (timer) clearTimeout(timer);
      ctxRevert?.();
      window.removeEventListener("keydown", handleSkip);
      window.removeEventListener("pointerdown", handleSkip);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[1200] flex flex-col items-center justify-center bg-bg px-6"
    >
      <div className="w-full max-w-[320px]">
        <svg
          viewBox="0 0 320 12"
          className="h-3 w-full overflow-visible"
          fill="none"
        >
          <line
            ref={lineRef}
            x1="0"
            y1="6"
            x2="320"
            y2="6"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeDasharray="320"
            strokeDashoffset="320"
          />
          <circle cx="320" cy="6" r="4" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
        <p ref={textRef} className="mt-4 font-label text-ink-soft">
          {SITE_META.loaderText}
        </p>
      </div>
    </div>
  );
}
