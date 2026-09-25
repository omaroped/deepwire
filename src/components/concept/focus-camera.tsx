"use client";

/* ============================================================
   Q4.6 — the shared-stage spring camera (ADR-0013, Option B).

   Promoted from the Q4.1 Prototype B (proto/phone/focus-camera)
   with two changes the shared stage requires:
   - NO built-in badge: the honest ×k telemetry renders in the
     camera dock row BELOW the stage (outside the svg — the Q4.6
     "toolbar outside the SVG" law; inside, it covered the DWG
     title block). The live k is reported through onScale.
   - The fit math is identical: frame the focus rect on BOTH
     axes with a 4% breathing margin, k = min(kW, kH) clamped to
     [1, maxK] — the camera never shrinks below the plain fit
     and never over-zooms past the 12px-law cap (2.6 at 390).

   Consumers: CameraStage mounts it around the scene when the
   viewport is phone-width AND the step has an authored focus
   rect (src/content/focus-rects.ts). Desktop and unauthored
   states render children unchanged.
   ============================================================ */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { Rect } from "@/components/animations/layout";

const SPRING = { type: "spring", stiffness: 120, damping: 24, mass: 0.9 } as const;
const STAGE_W = 960;
const STAGE_H = 540;

export function FocusCamera({
  focus,
  maxK = 2.6,
  onScale,
  children,
}: {
  /** active region in stage units (960×540 space) */
  focus: Rect;
  maxK?: number;
  /** honest effective-scale telemetry (rendered outside the stage) */
  onScale?: (k: number) => void;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el);
    setBoxW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const s = boxW / STAGE_W; /* px per stage unit */
  const stageH = s * STAGE_H;
  /* fit BOTH axes with a 4% breathing margin; never below 1.0 */
  const kW = boxW > 0 ? (0.96 * boxW) / (focus.w * s) : 1;
  const kH = boxW > 0 ? (0.96 * stageH) / (focus.h * s) : 1;
  const k = Math.max(1, Math.min(maxK, kW, kH));
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const fx = (focus.x + focus.w / 2) * s;
  const fy = (focus.y + focus.h / 2) * s;
  const tx = boxW > 0 ? clamp(boxW / 2 - fx * k, boxW * (1 - k), 0) : 0;
  const ty = boxW > 0 ? clamp(stageH / 2 - fy * k, stageH * (1 - k), 0) : 0;

  /* report the settled scale for the dock-row badge */
  useEffect(() => {
    onScale?.(k);
  }, [k, onScale]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden rounded-xl"
      style={{ height: stageH || undefined }}
      data-dw-focus-camera="true"
    >
      <motion.div
        initial={false}
        animate={{ x: tx, y: ty, scale: k }}
        transition={SPRING}
        style={{ transformOrigin: "0 0", willChange: "transform" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
