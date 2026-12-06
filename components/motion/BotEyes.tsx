"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/gsap";

export type BotMood =
  | "sleeping"
  | "awake"
  | "surprised"
  | "happy"
  | "dizzy"
  | "angry"
  | "love"
  | "thinking"
  | "wink";

type BotEyesProps = {
  mood: BotMood;
  onClick?: () => void;
};

export function BotEyes({ mood, onClick }: BotEyesProps) {
  const wrapRef = useRef<HTMLButtonElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = useState(false);

  // Subtle eye tracking in awake/thinking states
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (mood !== "awake" && mood !== "thinking") return;

    const onMove = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-5, Math.min(5, (e.clientX - cx) / 38));
      const dy = Math.max(-4, Math.min(4, (e.clientY - cy) / 38));
      setGaze({ x: dx, y: dy });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mood]);

  // Natural blink when awake
  useEffect(() => {
    if (prefersReducedMotion() || mood !== "awake") return;
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 140);
    }, 3400);
    return () => clearInterval(interval);
  }, [mood]);

  const tx = mood === "awake" || mood === "thinking" ? gaze.x : 0;
  const ty = mood === "awake" || mood === "thinking" ? gaze.y : 0;

  return (
    <button
      ref={wrapRef}
      type="button"
      onClick={onClick}
      aria-label={`Interactive bot eyes (${mood}). Click to change expression.`}
      title={`Mood: ${mood} (click me)`}
      className="pointer-events-auto relative flex h-24 w-28 items-center justify-center rounded-full bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
    >
      <svg
        viewBox="0 0 112 80"
        fill="none"
        className="h-20 w-28 overflow-visible"
      >
        <g transform={`translate(${tx}, ${ty})`}>
          {/* SLEEPING */}
          {mood === "sleeping" && (
            <>
              <path
                d="M28 42 Q37 50 46 42"
                stroke="var(--ink)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M66 42 Q75 50 84 42"
                stroke="var(--ink)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text
                x="88"
                y="26"
                fill="var(--accent)"
                fontSize="13"
                fontFamily="var(--font-mono)"
                fontWeight="700"
                className="animate-pulse"
              >
                z
              </text>
              <text
                x="96"
                y="16"
                fill="var(--ink-soft)"
                fontSize="10"
                fontFamily="var(--font-mono)"
                fontWeight="700"
              >
                z
              </text>
            </>
          )}

          {/* AWAKE */}
          {mood === "awake" && (
            <>
              <rect
                x="30"
                y={blinking ? "39" : "28"}
                width="14"
                height={blinking ? "3" : "24"}
                rx="7"
                fill="var(--ink)"
                className="transition-all duration-100"
              />
              <rect
                x="68"
                y={blinking ? "39" : "28"}
                width="14"
                height={blinking ? "3" : "24"}
                rx="7"
                fill="var(--ink)"
                className="transition-all duration-100"
              />
            </>
          )}

          {/* SURPRISED */}
          {mood === "surprised" && (
            <>
              <ellipse cx="37" cy="40" rx="8" ry="13" fill="var(--ink)" />
              <ellipse cx="75" cy="40" rx="8" ry="13" fill="var(--ink)" />
              <text
                x="90"
                y="22"
                fill="var(--accent)"
                fontSize="20"
                fontFamily="var(--font-mono)"
                fontWeight="700"
              >
                !
              </text>
            </>
          )}

          {/* HAPPY (> <) */}
          {mood === "happy" && (
            <>
              <path
                d="M28 32 L42 40 L28 48"
                stroke="var(--ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M84 32 L70 40 L84 48"
                stroke="var(--ink)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="20" cy="48" r="2.5" fill="var(--accent)" />
              <circle cx="92" cy="48" r="2.5" fill="var(--accent)" />
            </>
          )}

          {/* LOVE (hearts) */}
          {mood === "love" && (
            <>
              <path
                d="M37 49s-10-6.5-10-13a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 47 36c0 6.5-10 13-10 13z"
                fill="#E84A7F"
              />
              <path
                d="M75 49s-10-6.5-10-13a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 85 36c0 6.5-10 13-10 13z"
                fill="#E84A7F"
              />
            </>
          )}

          {/* DIZZY (spirals) */}
          {mood === "dizzy" && (
            <>
              <circle
                cx="37"
                cy="40"
                r="9"
                stroke="var(--ink)"
                strokeWidth="2.5"
                strokeDasharray="16 6"
                className="origin-[37px_40px] animate-spin"
              />
              <circle
                cx="75"
                cy="40"
                r="9"
                stroke="var(--ink)"
                strokeWidth="2.5"
                strokeDasharray="16 6"
                className="origin-[75px_40px] animate-spin"
              />
              <text x="48" y="18" fill="var(--accent)" fontSize="14">
                ✦
              </text>
            </>
          )}

          {/* ANGRY */}
          {mood === "angry" && (
            <>
              <path d="M26 32 L46 39 A9 9 0 0 1 28 44 Z" fill="var(--flag)" />
              <path d="M86 32 L66 39 A9 9 0 0 0 84 44 Z" fill="var(--flag)" />
              <path
                d="M90 22l4 4m0-4l-4 4"
                stroke="var(--flag)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}

          {/* THINKING */}
          {mood === "thinking" && (
            <>
              <ellipse cx="37" cy="40" rx="6.5" ry="10" fill="var(--ink)" />
              <ellipse cx="75" cy="40" rx="6.5" ry="10" fill="var(--ink)" />
              <circle cx="94" cy="22" r="6" fill="var(--ink-soft)" opacity="0.45" />
              <circle cx="88" cy="29" r="2.5" fill="var(--ink-soft)" opacity="0.45" />
            </>
          )}

          {/* WINK */}
          {mood === "wink" && (
            <>
              <rect x="30" y="29" width="13" height="22" rx="6.5" fill="var(--ink)" />
              <path
                d="M66 42 Q75 33 84 42"
                stroke="var(--ink)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </>
          )}
        </g>
      </svg>
    </button>
  );
}
