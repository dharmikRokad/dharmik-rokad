"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_META } from "@/content/site";
import { Toast } from "@/components/ui/Toast";
import { trackEvent } from "@/lib/analytics";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";
import { applyTheme, type ThemeMode } from "@/lib/theme";

export function HotReload() {
  const [toastVisible, setToastVisible] = useState(false);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animatingRef = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  useEffect(() => {
    pointerRef.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const showToast = () => {
      setToastVisible(true);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setToastVisible(false), 2000);
    };

    const triggerHotReload = async (origin?: { x: number; y: number }) => {
      if (animatingRef.current) return;

      const current =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      const next: ThemeMode = current === "dark" ? "light" : "dark";

      trackEvent("hot_reload_used", { theme: next });
      window.dispatchEvent(
        new CustomEvent("woven:theme-changed", { detail: { theme: next } })
      );

      if (prefersReducedMotion()) {
        applyTheme(next);
        showToast();
        return;
      }

      animatingRef.current = true;
      const { x, y } = origin ?? pointerRef.current;

      const overlay = document.createElement("div");
      overlay.setAttribute("aria-hidden", "true");
      overlay.style.position = "fixed";
      overlay.style.inset = "0";
      overlay.style.zIndex = "1150";
      overlay.style.pointerEvents = "none";
      overlay.style.backgroundColor = next === "dark" ? "#121A2E" : "#F4EFE6";
      overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
      document.body.appendChild(overlay);

      try {
        const { gsap } = await loadGsap();
        let flipped = false;

        await gsap.to(overlay, {
          clipPath: `circle(150vmax at ${x}px ${y}px)`,
          duration: 0.7,
          ease: "power2.inOut",
          onUpdate: function () {
            if (!flipped && this.progress() >= 0.5) {
              flipped = true;
              applyTheme(next);
            }
          },
        });
      } finally {
        overlay.remove();
        animatingRef.current = false;
        showToast();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 768) return;
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      if (e.key !== "r" && e.key !== "R") return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName.toLowerCase();
        if (
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          target.isContentEditable
        ) {
          return;
        }
      }

      void triggerHotReload();
    };

    const onCustomTrigger = (e: Event) => {
      const detail = (e as CustomEvent<{ x?: number; y?: number }>).detail;
      const origin =
        detail && typeof detail.x === "number" && typeof detail.y === "number"
          ? { x: detail.x, y: detail.y }
          : undefined;
      void triggerHotReload(origin);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("woven:hot-reload", onCustomTrigger);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("woven:hot-reload", onCustomTrigger);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return <Toast message={SITE_META.hotReloadToast} visible={toastVisible} />;
}
