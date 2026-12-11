"use client";

import { useEffect, useRef, useState } from "react";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

type CountUpProps = {
  target: number;
  suffix?: string;
  duration?: number;
};

export function CountUp({
  target,
  suffix = "",
  duration = 1.2,
}: CountUpProps) {
  const [display, setDisplay] = useState<number>(target);
  const elRef = useRef<HTMLSpanElement>(null);
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion() || triggeredRef.current) return;

    const el = elRef.current;
    if (!el) return;

    // If user is already past this section (e.g. reload mid-page), keep target
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) {
      triggeredRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || triggeredRef.current) return;
        triggeredRef.current = true;
        observer.disconnect();

        setDisplay(0);
        void (async () => {
          const { gsap } = await loadGsap();
          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration,
            ease: "power3.out",
            onUpdate: () => {
              setDisplay(Math.round(counter.val));
            },
          });
        })();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={elRef}>
      {display}
      {suffix}
    </span>
  );
}
