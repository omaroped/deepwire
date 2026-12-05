"use client";

/* ============================================================
   Camera & Orbit Stage
   Right-drag pan (left-drag too) · cursor-anchored wheel zoom
   (native non-passive listener, clamp 1–4.5×) · pinch zoom ·
   −/%/+/reset buttons · spring-smoothed orbit tilt (yaw ±35°, pitch ±25°) via CSS perspective · hint chip · camera resets
   on concept/mode change via render-time adjustment.
   ============================================================ */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Box } from "lucide-react";
import { FocusCamera } from "./focus-camera";
import { type CamState, type CameraStageProps, IDENTITY, HintChip, MAX_ZOOM, MIN_ZOOM, ZOOM_STEP, clampPan } from "./camera-stage-kit";
import { useCoarsePointer, useDockFabClearance, usePhoneStage, usePointerPanOrbit, useTouchPinchPan, useWheelZoom } from "./camera-stage-hooks";

export type { CameraStageProps };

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
  onSwipe,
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

  /* interaction hooks — camera-stage-hooks.ts (verbatim effect moves;
     declaration order preserved) */
  useWheelZoom(stageRef, setCam, dismissHints);
  const onSwipeRef = useRef(onSwipe);
  useEffect(() => {
    onSwipeRef.current = onSwipe;
  });
  usePointerPanOrbit(stageRef, tiltRef, yaw, pitch, setCam, dismissHints, camRef, onSwipeRef);
  useTouchPinchPan(stageRef, camRef, setCam, dismissHints);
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
     overlay inside the stage wrapper (safe zone); phone = a static
     pill in the dock row BELOW the stage (— toolbar outside the svg so chrome never covers the framed region). */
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
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              onClick={() => zoomBy(ZOOM_STEP)}
              aria-label={a11y.zoomIn}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <span className="mx-0.5 h-4 w-px shrink-0 bg-[var(--hairline)]" />
            <button
              onClick={toggleTilt}
              aria-label={a11y.tilt}
              aria-pressed={tiltMode}
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors ${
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
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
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
        className="grid h-11 min-w-[44px] shrink-0 place-items-center rounded-full px-2 font-mono text-xs font-bold text-[var(--ink-2)] hover:bg-[var(--panel)] hover:text-[var(--ink)] transition-colors"
      >
        {zoomPct}%
      </button>
    </motion.div>
  );

  /* Q1.4: pointer-aware hints — coarse pointers get the touch instruction
     (two-finger drag + pinch, implemented above); the tilt hint is
     mouse-only (right-drag orbit), so it never shows on touch. */
  const coarsePointer = useCoarsePointer();

  const panHint = coarsePointer ? hintPanTouch : hintPan;

  const phone = usePhoneStage();

  /* D18 (ORDERS 10:51): on phone the dock row must clear the fixed
     FAB band — the empty zoom-dock arc behind the β/feedback FAB
     (coarse) and the docked pan hint cut by both FABs (fine) are
     the same collision. The pure rule lives in camera-fab-band.ts;
     the hook measures the row and derives the margin-top. */
  const dockRowRef = useRef<HTMLDivElement>(null);
  const fabPush = useDockFabClearance(dockRowRef, resetKey);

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

        {/* sandbox/HUD overlay layer: above every transform, never moved by the camera */}
        {overlays ? (
          <div className="pointer-events-none absolute inset-0 z-10">{overlays}</div>
        ) : null}
      </div>

      {/* hint chips — self-contained, keyed by resetKey so they reappear
          on fresh opens; state changes only inside timeout callbacks.
          Q4.6: on phone the pan hint moves into the dock row below the
          stage (rendered there) — floating chrome over camera-magnified
          text is exactly the Q2.4 violation class.
          D18 (ORDERS 10:13): the pan hint is DESKTOP prose — right-drag
          + wheel mean nothing on touch, and at 390 the FABs cover it.
          Coarse pointers get NO pan hint (the gestures are native);
          the chip renders only behind a !coarsePointer guard (law:
          tests/ci/camera-hints.test.mjs). */}
      {!phone && !coarsePointer ? (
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
        <div
          ref={dockRowRef}
          className="mt-2 flex flex-wrap items-center gap-2"
          style={fabPush > 0 ? { marginTop: fabPush } : undefined}
          data-dw-dock-row="true"
        >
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
          {!coarsePointer ? (
            <HintChip key={`pan-${resetKey}`} text={panHint} dismissed={hintDismissed} onDismiss={dismissHints} delay={700} docked />
          ) : null}
        </div>
      ) : (
        dockPill("absolute bottom-2 right-2 z-10 flex items-center gap-1 rounded-full border border-[var(--hairline)] bg-[var(--card)]/95 py-1 ps-1 pe-1 shadow-sm backdrop-blur")
      )}
    </div>
  );
}
