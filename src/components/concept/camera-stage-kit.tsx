"use client";

/* ============================================================
   Camera & Orbit Stage — shared kit
   Zoom/pan constants, the CameraStageProps contract, the hint
   chip and the pan clamp. Split from camera-stage.tsx
   (Q8.2 / W6-P6.2); the stage orchestrator + interaction hooks
   live in camera-stage.tsx / camera-stage-hooks.ts.
   ============================================================ */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Rect } from "@/components/animations/layout";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;
const ZOOM_STEP = 1.25;
const PAN_SLACK = 80;

/* The phone composition engages below the sm breakpoint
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
  /** Overlay layer rendered ABOVE the camera transform (sandbox panels, HUD chips). Wrapper is pointer-transparent; children opt
      in with pointer-events-auto. Never panned/zoomed/orbited. */
  overlays?: React.ReactNode;
  /** Authored active region for the current guided step
      (stage units). When set on a phone viewport, the spring
      camera frames it (ADR-0013 Option B). Null → no camera. */
  focus?: Rect | null;
  /** One-finger horizontal swipe on the un-zoomed stage (touch only):
      "next" / "prev" in reading order (RTL-aware). Absent → one finger
      pans the camera as before. */
  onSwipe?: (dir: "next" | "prev") => void;
}

interface CamState {
  x: number;
  y: number;
  zoom: number;
}

const IDENTITY: CamState = { x: 0, y: 0, zoom: 1 };

/* ---------- hint chip ---------- */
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
  /** Phone composition: render as a static chip in the dock row
   * below the stage instead of floating over it (floating chrome over camera-magnified scene text is a chrome violation class). */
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

export {
  MIN_ZOOM,
  MAX_ZOOM,
  ZOOM_STEP,
  PAN_SLACK,
  PHONE_MQ,
  IDENTITY,
  clampPan,
  HintChip,
};
export type { CamState };
