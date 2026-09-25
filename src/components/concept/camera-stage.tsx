"use client";

/* ============================================================
   M10 — Camera & Orbit Stage
   Right-drag pan (left-drag too) · cursor-anchored wheel zoom
   (native non-passive listener, clamp 1–4.5×) · pinch zoom ·
   −/%/+/reset buttons · spring-smoothed orbit tilt (yaw ±35°,
   pitch ±25°) via CSS perspective · hint chip · camera resets
   on concept/mode change via render-time adjustment.
   ============================================================ */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Box } from "lucide-react";
import { FocusCamera } from "./focus-camera";
import type { Rect } from "@/components/animations/layout";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;
const ZOOM_STEP = 1.25;
const PAN_SLACK = 80;

/* Q4.6 — the phone composition engages below the sm breakpoint
   (Omar's P0 mandate: viewports < 640 px). */
const PHONE_MQ = "(max-width: 639.98px)";

export interface CameraStageProps {
  children: React.ReactNode;
  /** changing this value resets the camera (concept or mode switch) */
  resetKey: string;
  hintPan: string;
  hintPanTouch: string;
  hintTilt: string;
  a11y: {
    zoomIn: string;
    zoomOut: string;
    reset: string;
    tilt: string;
  };
  hintDismissed: boolean;
  tiltHintDismissed: boolean;
  onHintDismiss: () => void;
  onTiltHintDismiss: () => void;
  className?: string;
  /** M77: overlay layer rendered ABOVE the camera transform (sandbox
      panels, HUD chips). Wrapper is pointer-transparent; children opt
      in with pointer-events-auto. Never panned/zoomed/orbited. */
  overlays?: React.ReactNode;
  /** Q4.6 — authored active region for the current guided step
      (stage units). When set on a phone viewport, the spring
      camera frames it (ADR-0013 Option B). Null → no camera. */
  focus?: Rect | null;
}

interface CamState {
  x: number;
  y: number;
  zoom: number;
}

const IDENTITY: CamState = { x: 0, y: 0, zoom: 1 };

/* ---------- hint chip (M10.2) ---------- */
function HintChip({
  text,
  dismissed,
  onDismiss,
  delay,
  docked = false,
}: {
  text: string;
  dismissed: boolean;
  onDismiss: () => void;
  delay: number;
  /** Q4.6 — phone composition: render as a static chip in the dock row
   * below the stage instead of floating over it (floating chrome over
   * camera-magnified scene text is a Q2.4 chrome violation class). */
  docked?: boolean;
}) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  if (dismissed || !shown) return null;
  return (
    <motion.button
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={
        docked
          ? "rounded-full bg-[var(--card)] border border-[var(--hairline)] px-3 py-1 text-xs text-[var(--ink-2)] shadow-sm"
          : "absolute top-2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-10 rounded-full bg-[var(--card)] border border-[var(--hairline)] px-3 py-1 text-xs text-[var(--ink-2)] shadow-sm"
      }
      onClick={onDismiss}
    >
      {text}
    </motion.button>
  );
}

function clampPan(x: number, y: number, zoom: number, w: number, h: number): CamState {
  const maxX = (w * zoom - w) / 2 + PAN_SLACK;
  const maxY = (h * zoom - h) / 2 + PAN_SLACK;
  return {
    zoom,
    x: Math.max(-maxX, Math.min(maxX, x)),
    y: Math.max(-maxY, Math.min(maxY, y)),
  };
}

export function CameraStage({
  children,
  resetKey,
  hintPan,
  hintPanTouch,
  hintTilt,
  a11y,
  hintDismissed,
  tiltHintDismissed,
  onHintDismiss,
  onTiltHintDismiss,
  className,
  overlays,
  focus = null,
}: CameraStageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [cam, setCam] = useState<CamState>(IDENTITY);
  const [tiltMode, setTiltMode] = useState(false);
  /* Omar P0 — foldable camera dock: the pill expands (spring) to reveal
     the controls on hover/tap and folds back to a zoom% badge after
     canvas interaction or mouse leave. */
  const [dockOpen, setDockOpen] = useState(false);

  /* orbit: spring-smoothed motion values */
  const yaw = useMotionValue(0);
  const pitch = useMotionValue(0);
  const springConf = { stiffness: 200, damping: 26 };
  const yawS = useSpring(yaw, springConf);
  const pitchS = useSpring(pitch, springConf);

  const camRef = useRef(cam);
  const tiltRef = useRef(tiltMode);
  useEffect(() => {
    camRef.current = cam;
    tiltRef.current = tiltMode;
  });

  /* camera + orbit reset on concept/mode change — render-time state
     adjustment (sanctioned pattern, no effect flash) for the camera;
     motion values reset in the effect below */
  const [prevResetKey, setPrevResetKey] = useState(resetKey);
  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    if (cam.x !== 0 || cam.y !== 0 || cam.zoom !== 1) setCam(IDENTITY);
  }
  useEffect(() => {
    yaw.set(0);
    pitch.set(0);
  }, [resetKey, yaw, pitch]);

  const dismissHints = useCallback(() => {
    if (!hintDismissed) onHintDismiss();
    if (tiltMode && !tiltHintDismissed) onTiltHintDismiss();
    /* Omar P0: the camera dock folds back after canvas interaction */
    setDockOpen(false);
  }, [hintDismissed, onHintDismiss, tiltHintDismissed, onTiltHintDismiss, tiltMode]);

  /* ---------- wheel zoom (native, non-passive) ---------- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      dismissHints();
      const rect = el.getBoundingClientRect();
      const p = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      setCam((cur) => {
        const z2 = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cur.zoom * factor));
        if (z2 === cur.zoom) return cur;
        // anchored zoom: t' = p − (p − t)·z2/z  (transform-origin: 0 0)
        const x2 = p.x - (p.x - cur.x) * (z2 / cur.zoom);
        const y2 = p.y - (p.y - cur.y) * (z2 / cur.zoom);
        return clampPan(x2, y2, z2, rect.width, rect.height);
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [dismissHints]);

  /* ---------- pointer drag: pan (or orbit w/ tilt) ---------- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let active = false;
    let button = 0;
    let lastX = 0;
    let lastY = 0;
    let moved = false;

    const isPanGesture = (b: number) =>
      b === 0 || (b === 2 && !tiltRef.current && !lastShift);

    let lastShift = false;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch handled separately
      if (e.button !== 0 && e.button !== 2) return;
      active = true;
      moved = false;
      button = e.button;
      lastShift = e.shiftKey;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!active) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastShift = e.shiftKey;

      const orbiting = button === 2 && (tiltRef.current || e.shiftKey);
      if (orbiting) {
        // orbit: yaw follows x, pitch follows y (inverted)
        yaw.set(Math.max(-35, Math.min(35, yaw.get() - dx * 0.22)));
        pitch.set(Math.max(-25, Math.min(25, pitch.get() + dy * 0.22)));
        return;
      }
      const rect = el.getBoundingClientRect();
      setCam((cur) => clampPan(cur.x + dx, cur.y + dy, cur.zoom, rect.width, rect.height));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!active) return;
      active = false;
      el.style.cursor = "";
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      if (moved) dismissHints();
    };

    const onContext = (e: MouseEvent) => e.preventDefault();

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("contextmenu", onContext);
    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("contextmenu", onContext);
    };
  }, [dismissHints, yaw, pitch]);

  /* ---------- touch: two-finger pinch zoom + two-finger pan (Q1.4) ----------
     the pinch zooms anchored at the fingers' midpoint and pans with it, so
     the touch hint "drag with two fingers · pinch to zoom" is literally
     true on a phone — not a mouse instruction read on a touch device. */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let gesture: { dist: number; zoom: number; midX: number; midY: number } | null = null;

    const mid = (t: TouchList) => ({
      midX: (t[0].clientX + t[1].clientX) / 2,
      midY: (t[0].clientY + t[1].clientY) / 2,
    });

    const onStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const { midX, midY } = mid(e.touches);
        gesture = { dist: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), zoom: camRef.current.zoom, midX, midY };
      }
    };
    const onMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && gesture) {
        e.preventDefault();
        const rect = el.getBoundingClientRect();
        const d2 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const { midX, midY } = mid(e.touches);
        const startDist = gesture.dist;
        const startZoom = gesture.zoom;
        const panDx = midX - gesture.midX;
        const panDy = midY - gesture.midY;
        gesture = { dist: d2, zoom: startZoom, midX, midY };
        setCam((cur) => {
          const z2 = Math.max(
            MIN_ZOOM,
            Math.min(MAX_ZOOM, (startZoom * d2) / startDist)
          );
          const rectZoomed = { w: rect.width, h: rect.height };
          return clampPan(
            cur.x + panDx,
            cur.y + panDy,
            z2,
            rectZoomed.w,
            rectZoomed.h
          );
        });
        dismissHints();
      }
    };
    const onEnd = () => {
      gesture = null;
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, [dismissHints]);

  /* ---------- button zoom steps (stage-center anchored) ---------- */
  const zoomBy = (factor: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setCam((cur) => {
      const z2 = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cur.zoom * factor));
      if (z2 === cur.zoom) return cur;
      return clampPan(
        cx - (cx - cur.x) * (z2 / cur.zoom),
        cy - (cy - cur.y) * (z2 / cur.zoom),
        z2,
        rect.width,
        rect.height
      );
    });
    dismissHints();
  };

  const resetCamera = useCallback(() => {
    setCam(IDENTITY);
    yaw.set(0);
    pitch.set(0);
    dismissHints();
  }, [dismissHints, yaw, pitch]);

  const toggleTilt = () => {
    setTiltMode((t) => !t);
    if (!tiltMode) {
      yaw.set(0);
      pitch.set(0);
    }
    dismissHints();
  };

  const zoomPct = Math.round(cam.zoom * 100);

  /* the foldable dock pill, placement-parameterized: desktop = absolute
     overlay inside the stage wrapper (Q1.5 safe zone); phone = a static
     pill in the dock row BELOW the stage (Q4.6 — toolbar outside the
     svg so chrome never covers the framed region). */
  const dockPill = (className: string) => (
    <motion.div
      initial={false}
      onMouseEnter={coarsePointer ? undefined : () => setDockOpen(true)}
      onMouseLeave={coarsePointer ? undefined : () => setDockOpen(false)}
      className={className}
    >
      <AnimatePresence initial={false}>
        {dockOpen ? (
          <motion.div
            key="dock-controls"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 26, mass: 0.9 }}
            className="flex items-center gap-1 overflow-hidden"
          >
            <button
              onClick={() => zoomBy(1 / ZOOM_STEP)}
              aria-label={a11y.zoomOut}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              onClick={() => zoomBy(ZOOM_STEP)}
              aria-label={a11y.zoomIn}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <span className="mx-0.5 h-4 w-px shrink-0 bg-[var(--hairline)]" />
            <button
              onClick={toggleTilt}
              aria-label={a11y.tilt}
              aria-pressed={tiltMode}
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                tiltMode
                  ? "bg-[var(--accent-tint)] text-[var(--accent-deep)]"
                  : "text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)]"
              }`}
            >
              <Box className="h-4 w-4" />
            </button>
            <button
              onClick={resetCamera}
              aria-label={a11y.reset}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <button
        onClick={() => setDockOpen((v) => !v)}
        aria-expanded={dockOpen}
        aria-label={`${zoomPct}%`}
        className="grid h-8 min-w-[2.6rem] shrink-0 place-items-center rounded-full px-2 font-mono text-xs font-bold text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
      >
        {zoomPct}%
      </button>
    </motion.div>
  );

  /* Q1.4: pointer-aware hints — coarse pointers get the touch instruction
     (two-finger drag + pinch, implemented above); the tilt hint is
     mouse-only (right-drag orbit), so it never shows on touch. */
  const [coarsePointer, setCoarsePointer] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  const panHint = coarsePointer ? hintPanTouch : hintPan;

  /* ---------- Q4.6 — phone composition (ADR-0013 Option B) ----------
     Below 640 px the stage card is width-bound (~352 px of stage for
     a 960-unit scene → 13 px tokens paint at ~4.9 px). When the step
     has an authored focus rect, the spring camera frames the active
     region at effective scale k (honest badge in the dock row); the
     camera dock moves BELOW the stage (outside the svg) so chrome
     never covers framed content. Desktop: unchanged. */
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PHONE_MQ);
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  const cameraOn = phone && focus != null;
  const [camK, setCamK] = useState(1);
  const onScale = useCallback((k: number) => {
    setCamK((prev) => (Math.abs(prev - k) > 0.005 ? k : prev));
  }, []);

  const stageChildren = cameraOn && focus ? (
    <FocusCamera focus={focus} onScale={onScale}>
      {children}
    </FocusCamera>
  ) : (
    children
  );

  return (
    <div ref={wrapRef} className={`relative w-full select-none ${className ?? ""}`}>
      <div
        ref={stageRef}
        className="dw-stage-frame relative overflow-hidden rounded-xl bg-[var(--stage-bg)]"
        style={{ touchAction: "pan-y", cursor: "grab" }}
        onDoubleClick={resetCamera}
      >
        {/* perspective wrapper → orbit layer → camera layer */}
        <div className="dw-stage-persp" style={{ perspective: 1200 }}>
          <motion.div
            className="dw-stage-orbit"
            style={{
              rotateY: yawS,
              rotateX: pitchS,
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
            }}
          >
            <div
              className="dw-stage-cam"
              style={{
                transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.zoom})`,
                transformOrigin: "0 0",
                willChange: "transform",
              }}
            >
              {stageChildren}
            </div>
          </motion.div>
        </div>

        {/* M77 — sandbox/HUD overlay layer: above every transform, never moved by the camera */}
        {overlays ? (
          <div className="pointer-events-none absolute inset-0 z-10">{overlays}</div>
        ) : null}
      </div>

      {/* hint chips — self-contained, keyed by resetKey so they reappear
          on fresh opens; state changes only inside timeout callbacks.
          Q4.6: on phone the pan hint moves into the dock row below the
          stage (rendered there) — floating chrome over camera-magnified
          text is exactly the Q2.4 violation class. */}
      {!phone ? (
        <HintChip key={`pan-${resetKey}`} text={panHint} dismissed={hintDismissed} onDismiss={dismissHints} delay={700} />
      ) : null}
      {!coarsePointer && tiltMode ? (
        <HintChip key={`tilt-${resetKey}`} text={hintTilt} dismissed={tiltHintDismissed} onDismiss={dismissHints} delay={300} />
      ) : null}

      {/* camera dock — Omar P0: foldable spring pill. Q1.5 safe zone still
          applies on desktop: PHYSICAL right-2, the DWG title block never
          sits under it. Q4.6: on phone the dock + honest camera ×k badge
          move BELOW the stage (outside the svg) so chrome never covers
          the framed region. */}
      {phone ? (
        <div className="mt-2 flex flex-wrap items-center gap-2" data-dw-dock-row="true">
          {dockPill("flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--card)]/95 py-1 ps-1 pe-1 shadow-sm backdrop-blur")}
          {cameraOn ? (
            <span
              data-dw-camera-badge="true"
              dir="ltr"
              className="rounded-full border border-[var(--hairline)] bg-[var(--card)]/95 px-2.5 py-1 font-mono text-[11px] font-bold text-[var(--ink-2)] backdrop-blur"
            >
              camera ×{camK.toFixed(2)}
            </span>
          ) : null}
          <HintChip key={`pan-${resetKey}`} text={panHint} dismissed={hintDismissed} onDismiss={dismissHints} delay={700} docked />
        </div>
      ) : (
        dockPill("absolute bottom-2 right-2 z-10 flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--card)]/95 py-1 ps-1 pe-1 shadow-sm backdrop-blur")
      )}
    </div>
  );
}
