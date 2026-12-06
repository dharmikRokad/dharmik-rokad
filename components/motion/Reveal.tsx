"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
};

/**
 * ScrollTrigger entrance: headings/blocks rise 24px and fade in (power3.out, 0.7s).
 * Degrades to instant display under prefers-reduced-motion.
 */
export function Reveal({ children, className = "", stagger = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    let revert: (() => void) | undefined;

    (async () => {
      const { gsap } = await loadGsap();
      const targets = stagger ? Array.from(el.children) : el;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: stagger ? 0.06 : 0,
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              once: true,
            },
          }
        );
      }, ref);

      revert = () => ctx.revert();
    })();

    return () => {
      revert?.();
    };
  }, [stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
