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
    if (prefersReducedMotion()) {
      return;
    }

    const el = elRef.current;
    if (!el) return;

    const rafId = requestAnimationFrame(() => setDisplay(0));

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || triggeredRef.current) return;
        triggeredRef.current = true;
        observer.disconnect();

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
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target, duration]);

  return (
    <span ref={elRef}>
      {display}
      {suffix}
    </span>
  );
}
