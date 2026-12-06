"use client";

import { useEffect, useRef, useState } from "react";
import type Matter from "matter-js";
import type { HeroSticker } from "@/content/hero";
import { trackEvent } from "@/lib/analytics";
import { prefersReducedMotion } from "@/lib/gsap";

const PHYSICS_CONFIG = {
  stiffness: 0.0015,
  reducedStiffness: 0.008,
  damping: 0.08,
  restitution: 0.55,
  frictionAir: 0.04,
  pointerStiffness: 0.2,
  maxReleaseSpeed: 18,
  reducedMaxReleaseSpeed: 6,
  zoneOverflow: 40,
  idleDriftPx: 6,
} as const;

type Point = { x: number; y: number };

function getRingGeometry(width: number, height: number) {
  const isXl = typeof window !== "undefined" && window.innerWidth >= 1280;
  const isLg = typeof window !== "undefined" && window.innerWidth >= 1024;

  const stickerSize = isLg ? 44 : 36;
  const centerObstacleSize = isLg ? 110 : 80;
  const rx = isXl ? 215 : isLg ? 215 * 0.85 : 122;
  const ry = isXl ? 185 : isLg ? 185 * 0.85 : 108;

  return {
    cx: width / 2,
    cy: height / 2,
    rx,
    ry,
    stickerSize,
    portraitSize: centerObstacleSize,
  };
}

export function computeHomePoints(
  count: number,
  width: number,
  height: number,
  useWindowBreakpoints = true
): Point[] {
  const isXl =
    useWindowBreakpoints &&
    typeof window !== "undefined" &&
    window.innerWidth >= 1280;
  const isLg =
    useWindowBreakpoints &&
    typeof window !== "undefined" &&
    window.innerWidth >= 1024;

  const rx = useWindowBreakpoints
    ? isXl
      ? 215
      : isLg
        ? 215 * 0.85
        : 122
    : 215;
  const ry = useWindowBreakpoints
    ? isXl
      ? 185
      : isLg
        ? 185 * 0.85
        : 108
    : 185;

  const cx = width / 2;
  const cy = height / 2;
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    return {
      x: Math.round((cx + Math.cos(angle) * rx) * 10) / 10,
      y: Math.round((cy + Math.sin(angle) * ry) * 10) / 10,
    };
  });
}

export function useStickerPhysics({
  stickers,
  zoneRef,
  stickerRefs,
  tetherRefs,
  onFirstDrag,
  onDragStateChange,
  onThrow,
}: {
  stickers: HeroSticker[];
  zoneRef: React.RefObject<HTMLDivElement | null>;
  stickerRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  tetherRefs: React.MutableRefObject<(SVGLineElement | null)[]>;
  onFirstDrag: () => void;
  onDragStateChange?: (dragging: boolean) => void;
  onThrow?: () => void;
}) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [hoveredId, setHoveredIdState] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const hoveredIdRef = useRef<string | null>(null);
  const setHoveredId = (
    updater: string | null | ((prev: string | null) => string | null)
  ) => {
    const next =
      typeof updater === "function" ? updater(hoveredIdRef.current) : updater;
    hoveredIdRef.current = next;
    setHoveredIdState(next);
  };

  const matterRef = useRef<typeof Matter | null>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const constraintsRef = useRef<Matter.Constraint[]>([]);
  const baseHomesRef = useRef<Point[]>([]);
  const pointerConstraintRef = useRef<Matter.Constraint | null>(null);
  const activeIndexRef = useRef<number | null>(null);
  const pointerHistoryRef = useRef<{ x: number; y: number; t: number }[]>([]);
  const throwCountRef = useRef(0);
  const draggedOnceRef = useRef(false);
  const onDragStateChangeRef = useRef(onDragStateChange);
  useEffect(() => {
    onDragStateChangeRef.current = onDragStateChange;
  }, [onDragStateChange]);

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;

    let cancelled = false;
    let rafId = 0;
    let inView = true;
    let tabVisible = !document.hidden;
    let resizeObserver: ResizeObserver | undefined;
    let intersectionObserver: IntersectionObserver | undefined;

    const phases = stickers.map((_, i) => ({
      phaseX: i * 0.9,
      phaseY: i * 1.3 + 0.5,
      speed: 0.0012 + (i % 4) * 0.00025,
    }));

    const initPhysics = async () => {
      const MatterMod = (await import("matter-js")).default;
      if (cancelled || !zone.isConnected) return;

      matterRef.current = MatterMod;
      const { Engine, Bodies, Constraint, Composite } = MatterMod;
      const reduced = prefersReducedMotion();

      const rect = zone.getBoundingClientRect();
      const width = Math.max(rect.width, 280);
      const height = Math.max(rect.height, 280);
      const { cx, cy, stickerSize, portraitSize } = getRingGeometry(
        width,
        height
      );

      const engine = Engine.create({ gravity: { x: 0, y: 0, scale: 0 } });
      engineRef.current = engine;

      const homes = computeHomePoints(stickers.length, width, height);
      baseHomesRef.current = homes;

      const stickerBodies = homes.map((pt, i) =>
        Bodies.circle(pt.x, pt.y, stickerSize / 2, {
          restitution: PHYSICS_CONFIG.restitution,
          frictionAir: PHYSICS_CONFIG.frictionAir,
          label: `sticker-${stickers[i].id}`,
        })
      );
      bodiesRef.current = stickerBodies;

      const homeConstraints = stickerBodies.map((body, i) =>
        Constraint.create({
          pointA: { x: homes[i].x, y: homes[i].y },
          bodyB: body,
          length: 0,
          stiffness: reduced
            ? PHYSICS_CONFIG.reducedStiffness
            : PHYSICS_CONFIG.stiffness,
          damping: PHYSICS_CONFIG.damping,
        })
      );
      constraintsRef.current = homeConstraints;

      const portraitBody = Bodies.circle(cx, cy, portraitSize / 2 + 6, {
        isStatic: true,
        restitution: 0.6,
        label: "portrait",
      });

      const wallThick = 80;
      const createWalls = (w: number, h: number) => {
        const pad =
          typeof window !== "undefined" && window.innerWidth >= 1024
            ? PHYSICS_CONFIG.zoneOverflow
            : 8;
        return [
          Bodies.rectangle(
            w / 2,
            -pad - wallThick / 2,
            w + pad * 2 + 160,
            wallThick,
            { isStatic: true }
          ),
          Bodies.rectangle(
            w / 2,
            h + pad + wallThick / 2,
            w + pad * 2 + 160,
            wallThick,
            { isStatic: true }
          ),
          Bodies.rectangle(
            -pad - wallThick / 2,
            h / 2,
            wallThick,
            h + pad * 2 + 160,
            { isStatic: true }
          ),
          Bodies.rectangle(
            w + pad + wallThick / 2,
            h / 2,
            wallThick,
            h + pad * 2 + 160,
            { isStatic: true }
          ),
        ];
      };

      let walls = createWalls(width, height);

      Composite.add(engine.world, [
        portraitBody,
        ...walls,
        ...stickerBodies,
        ...homeConstraints,
      ]);

      setReady(true);

      const syncDom = (timeMs: number) => {
        const curHomes = baseHomesRef.current;
        const { stickerSize: sSize } = getRingGeometry(
          zone.clientWidth || width,
          zone.clientHeight || height
        );

        stickerBodies.forEach((body, i) => {
          const home = curHomes[i];
          const constraint = homeConstraints[i];
          if (home && constraint) {
            if (!reduced && activeIndexRef.current !== i) {
              const p = phases[i];
              constraint.pointA.x =
                home.x + Math.sin(timeMs * p.speed + p.phaseX) * PHYSICS_CONFIG.idleDriftPx;
              constraint.pointA.y =
                home.y + Math.cos(timeMs * p.speed + p.phaseY) * PHYSICS_CONFIG.idleDriftPx;
            } else {
              constraint.pointA.x = home.x;
              constraint.pointA.y = home.y;
            }
          }

          const btn = stickerRefs.current[i];
          if (btn) {
            const x = body.position.x - sSize / 2;
            const y = body.position.y - sSize / 2;
            const isActive = activeIndexRef.current === i;
            const isHovered = hoveredIdRef.current === stickers[i].id;
            const rot = isActive || isHovered ? 0 : stickers[i].rotation;
            const scale = isActive ? 1.08 : 1;
            btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot}deg) scale(${scale})`;
          }

          const line = tetherRefs.current[i];
          if (line && home) {
            line.setAttribute("x1", home.x.toFixed(1));
            line.setAttribute("y1", home.y.toFixed(1));
            line.setAttribute("x2", body.position.x.toFixed(1));
            line.setAttribute("y2", body.position.y.toFixed(1));
          }
        });
      };

      const step = (timeMs: number) => {
        if (cancelled) return;
        if (inView && tabVisible) {
          Engine.update(engine, 1000 / 60);
          syncDom(timeMs);
        }
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);

      resizeObserver = new ResizeObserver(() => {
        const w = Math.max(zone.clientWidth, 280);
        const h = Math.max(zone.clientHeight, 280);
        const nextHomes = computeHomePoints(stickers.length, w, h);
        baseHomesRef.current = nextHomes;
        const { cx: ncx, cy: ncy } = getRingGeometry(w, h);
        MatterMod.Body.setPosition(portraitBody, { x: ncx, y: ncy });
        // Keep bodies inside resized bounds so none get trapped behind walls
        stickerBodies.forEach((b, i) => {
          const home = nextHomes[i];
          if (
            home &&
            (b.position.x < 0 ||
              b.position.x > w ||
              b.position.y < 0 ||
              b.position.y > h)
          ) {
            MatterMod.Body.setPosition(b, { x: home.x, y: home.y });
            MatterMod.Body.setVelocity(b, { x: 0, y: 0 });
          }
        });
        Composite.remove(engine.world, walls);
        walls = createWalls(w, h);
        Composite.add(engine.world, walls);
      });
      resizeObserver.observe(zone);

      intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(zone);
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Load matter-js after first paint so it stays out of initial bundle
    const win = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;

    if (typeof win.requestIdleCallback === "function") {
      idleHandle = win.requestIdleCallback(() => void initPhysics(), {
        timeout: 400,
      });
    } else {
      timeoutHandle = setTimeout(() => void initPhysics(), 120);
    }

    const onPageHide = () => {
      if (throwCountRef.current > 0) {
        trackEvent("sticker_throw_count", { count: throwCountRef.current });
      }
    };
    window.addEventListener("pagehide", onPageHide);

    const onWindowRelease = () => {
      if (activeIndexRef.current !== null) {
        const idx = activeIndexRef.current;
        const MatterMod = matterRef.current;
        const engine = engineRef.current;
        const constraint = pointerConstraintRef.current;
        if (MatterMod && engine && constraint) {
          MatterMod.Composite.remove(engine.world, constraint);
        }
        pointerConstraintRef.current = null;
        activeIndexRef.current = null;
        pointerHistoryRef.current = [];
        setDraggedId(null);
        onDragStateChangeRef.current?.(false);
        void idx;
      }
    };

    window.addEventListener("blur", onWindowRelease);
    window.addEventListener("pointerup", onWindowRelease);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (idleHandle !== undefined && win.cancelIdleCallback) {
        win.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) clearTimeout(timeoutHandle);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("blur", onWindowRelease);
      window.removeEventListener("pointerup", onWindowRelease);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (engineRef.current && matterRef.current) {
        matterRef.current.Engine.clear(engineRef.current);
      }
    };
  }, [stickers, zoneRef, stickerRefs, tetherRefs]);

  const toZonePoint = (clientX: number, clientY: number): Point => {
    const rect = zoneRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const x = Math.max(12, Math.min(rect.width - 12, clientX - rect.left));
    const y = Math.max(12, Math.min(rect.height - 12, clientY - rect.top));
    return { x, y };
  };

  const handlePointerDown = (
    index: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    const MatterMod = matterRef.current;
    const engine = engineRef.current;
    const body = bodiesRef.current[index];
    if (!MatterMod || !engine || !body) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toZonePoint(e.clientX, e.clientY);

    const constraint = MatterMod.Constraint.create({
      pointA: pt,
      bodyB: body,
      length: 0,
      stiffness: PHYSICS_CONFIG.pointerStiffness,
      damping: 0.1,
    });
    MatterMod.Composite.add(engine.world, constraint);
    pointerConstraintRef.current = constraint;
    activeIndexRef.current = index;
    pointerHistoryRef.current = [{ x: pt.x, y: pt.y, t: e.timeStamp }];
    setDraggedId(stickers[index].id);
    onDragStateChange?.(true);

    if (!draggedOnceRef.current) {
      draggedOnceRef.current = true;
      onFirstDrag();
      trackEvent("sticker_drag", { sticker_id: stickers[index].id });
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const constraint = pointerConstraintRef.current;
    if (!constraint) return;
    // If mouse button was released outside the browser window, release immediately
    if (e.pointerType === "mouse" && e.buttons === 0 && activeIndexRef.current !== null) {
      handlePointerUp(activeIndexRef.current);
      return;
    }
    const pt = toZonePoint(e.clientX, e.clientY);
    constraint.pointA.x = pt.x;
    constraint.pointA.y = pt.y;
    pointerHistoryRef.current.push({ x: pt.x, y: pt.y, t: e.timeStamp });
    if (pointerHistoryRef.current.length > 5) {
      pointerHistoryRef.current.shift();
    }
  };

  const handlePointerUp = (index: number) => {
    const MatterMod = matterRef.current;
    const engine = engineRef.current;
    const constraint = pointerConstraintRef.current;
    const body = bodiesRef.current[index];

    if (MatterMod && engine && constraint) {
      MatterMod.Composite.remove(engine.world, constraint);
    }
    pointerConstraintRef.current = null;
    activeIndexRef.current = null;
    setDraggedId(null);
    onDragStateChange?.(false);

    if (MatterMod && body && pointerHistoryRef.current.length >= 2) {
      const hist = pointerHistoryRef.current;
      const first = hist[0];
      const last = hist[hist.length - 1];
      const dt = Math.max(last.t - first.t, 16);
      const scale = 16 / dt;
      const cap = prefersReducedMotion()
        ? PHYSICS_CONFIG.reducedMaxReleaseSpeed
        : PHYSICS_CONFIG.maxReleaseSpeed;

      const vx = Math.max(-cap, Math.min(cap, (last.x - first.x) * scale));
      const vy = Math.max(-cap, Math.min(cap, (last.y - first.y) * scale));
      MatterMod.Body.setVelocity(body, { x: vx, y: vy });
      throwCountRef.current += 1;
      if (Math.hypot(vx, vy) > 4) {
        onThrow?.();
      }
    }
    pointerHistoryRef.current = [];
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    const MatterMod = matterRef.current;
    const body = bodiesRef.current[index];
    if (!MatterMod || !body) return;

    const nudge = 16;
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        MatterMod.Body.translate(body, { x: 0, y: -nudge });
        break;
      case "ArrowDown":
        e.preventDefault();
        MatterMod.Body.translate(body, { x: 0, y: nudge });
        break;
      case "ArrowLeft":
        e.preventDefault();
        MatterMod.Body.translate(body, { x: -nudge, y: 0 });
        break;
      case "ArrowRight":
        e.preventDefault();
        MatterMod.Body.translate(body, { x: nudge, y: 0 });
        break;
      case "Enter":
        e.preventDefault();
        MatterMod.Body.setVelocity(body, {
          x: (index % 2 === 0 ? 1 : -1) * 6,
          y: -7,
        });
        throwCountRef.current += 1;
        break;
    }
  };

  return {
    ready,
    draggedId,
    hoveredId,
    setHoveredId,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleKeyDown,
  };
}
