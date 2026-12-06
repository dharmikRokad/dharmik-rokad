"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_SPEC, HERO_STICKERS } from "@/content/hero";
import {
  computeHomePoints,
  useStickerPhysics,
} from "@/components/motion/useStickerPhysics";
import { BotEyes, type BotMood } from "@/components/motion/BotEyes";
import { loadGsap, prefersReducedMotion } from "@/lib/gsap";

const CLICK_MOODS: BotMood[] = [
  "happy",
  "love",
  "wink",
  "thinking",
  "angry",
  "sleeping",
];

export function StickerRing() {
  const zoneRef = useRef<HTMLDivElement>(null);
  const stickerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tetherRefs = useRef<(SVGLineElement | null)[]>([]);

  const [hintHidden, setHintHidden] = useState(false);
  const [mood, setMood] = useState<BotMood>("sleeping");
  const moodIndexRef = useRef(0);
  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  const handleFirstDrag = () => {
    setHintHidden(true);
  };

  const handleDragStateChange = (dragging: boolean) => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    if (dragging) {
      setMood("surprised");
    } else {
      setMood("awake");
    }
  };

  const handleThrow = () => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    setMood("dizzy");
    moodTimerRef.current = setTimeout(() => {
      setMood("awake");
    }, 1400);
  };

  const handleCycleMood = () => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    const next = CLICK_MOODS[moodIndexRef.current % CLICK_MOODS.length];
    moodIndexRef.current += 1;
    setMood(next);
  };

  const {
    draggedId,
    hoveredId,
    setHoveredId,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  } = useStickerPhysics({
    stickers: HERO_STICKERS,
    zoneRef,
    stickerRefs,
    tetherRefs,
    onFirstDrag: handleFirstDrag,
    onDragStateChange: handleDragStateChange,
    onThrow: handleThrow,
  });

  // Entrance drop-in animation (I-19), staggered 0.06s, skipped under reduced motion
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const zone = zoneRef.current;
    if (!zone) return;

    let cancelled = false;
    const buttons = stickerRefs.current.filter(
      (b): b is HTMLButtonElement => Boolean(b)
    );
    if (buttons.length === 0) return;

    void (async () => {
      const { gsap } = await loadGsap();
      if (cancelled || !zone.isConnected) return;
      gsap.fromTo(
        buttons,
        { opacity: 0, marginTop: -36 },
        {
          opacity: 1,
          marginTop: 0,
          duration: 0.55,
          ease: "back.out(1.4)",
          stagger: 0.06,
          delay: 0.2,
        }
      );
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    };
  }, []);

  // Deterministic SSR/hydration ring positions (no window check during render)
  const staticHomes = computeHomePoints(HERO_STICKERS.length, 520, 460, false);

  return (
    <div
      onPointerEnter={() => {
        if (mood === "sleeping") setMood("awake");
      }}
      className="flex flex-col items-center"
    >
      <div
        ref={zoneRef}
        aria-label="Skill stickers (decorative, draggable)"
        className="relative h-[300px] w-full max-w-[540px] select-none md:h-[300px] lg:h-[460px]"
      >
        {/* Dashed indigo tethers (I-18) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          {HERO_STICKERS.map((s, i) => {
            const pt = staticHomes[i];
            return (
              <line
                key={s.id}
                ref={(el) => {
                  tetherRefs.current[i] = el;
                }}
                x1={pt.x}
                y1={pt.y}
                x2={pt.x}
                y2={pt.y}
                stroke="var(--ink)"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            );
          })}
        </svg>

        {/* Centerpiece animated BotEyes */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <BotEyes mood={mood} onClick={handleCycleMood} />
        </div>

        {/* Top-right "drag the stickers" hint with curved dashed arrow */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 top-1 z-20 flex flex-col items-end transition-opacity duration-500 sm:right-2 sm:top-2 ${
            hintHidden ? "opacity-0" : "opacity-100"
          }`}
        >
          <span className="font-label text-ink-soft italic lowercase">
            {HERO_SPEC.dragHint}
          </span>
          <svg
            viewBox="0 0 64 40"
            fill="none"
            className="mr-6 mt-0.5 h-8 w-12 text-ink-soft"
          >
            <path
              d="M54 4 C40 6, 24 14, 10 32"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="3.5 3.5"
              strokeLinecap="round"
            />
            <path
              d="M16 32 L9 33 L11 26"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* 12 draggable icon-only tech stickers (no square box) */}
        {HERO_STICKERS.map((sticker, i) => {
          const isHeld = draggedId === sticker.id;
          const isHovered = hoveredId === sticker.id;
          const pt = staticHomes[i];

          return (
            <button
              key={sticker.id}
              ref={(el) => {
                stickerRefs.current[i] = el;
              }}
              type="button"
              data-sticker={sticker.id}
              aria-label={sticker.name}
              onPointerDown={(e) => handlePointerDown(i, e)}
              onPointerMove={handlePointerMove}
              onPointerUp={() => handlePointerUp(i)}
              onPointerCancel={() => handlePointerUp(i)}
              onPointerEnter={() => setHoveredId(sticker.id)}
              onPointerLeave={() =>
                setHoveredId((prev) => (prev === sticker.id ? null : prev))
              }
              onKeyDown={(e) => handleKeyDown(i, e)}
              style={{
                touchAction: "none",
                transform: `translate3d(${Math.round((pt.x - 22) * 10) / 10}px, ${Math.round((pt.y - 22) * 10) / 10}px, 0) rotate(${sticker.rotation}deg)`,
              }}
              className={`pointer-events-auto absolute left-0 top-0 flex h-[38px] w-[38px] items-center justify-center bg-transparent transition-[filter] duration-150 lg:h-[44px] lg:w-[44px] ${
                isHeld
                  ? "z-30 cursor-grabbing drop-shadow-[4px_4px_0_rgba(27,42,74,0.8)]"
                  : isHovered
                    ? "z-20 cursor-grab drop-shadow-[0_4px_8px_rgba(27,42,74,0.28)]"
                    : "z-10 cursor-grab drop-shadow-[0_2px_4px_rgba(27,42,74,0.18)]"
              }`}
            >
              <Image
                src={sticker.icon}
                alt=""
                width={36}
                height={36}
                draggable={false}
                className={`pointer-events-none h-auto w-8 lg:w-9 ${
                  sticker.darkIcon ? "dark:hidden" : ""
                }`}
              />
              {sticker.darkIcon && (
                <Image
                  src={sticker.darkIcon}
                  alt=""
                  width={36}
                  height={36}
                  draggable={false}
                  className="pointer-events-none hidden h-auto w-8 dark:block lg:w-9"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
