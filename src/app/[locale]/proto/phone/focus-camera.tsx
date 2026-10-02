"use client";

/* ============================================================
   Q4.1 PROTOTYPE B — Active camera framing.

   The landscape 960×540 stage is KEPT; a camera window pans and
   zooms to the step's active region so its text renders at an
   effective scale ≥ 1.0 (the Q4.1 law) — the fit is capped by
   BOTH axes (k = min(kW, kH)) and clamped so the window never
   leaves the stage. The camera glides between steps on a spring.

   The per-step focus rect is AUTHORED here (a prototype of the
   authoring cost the ADR discloses); production would derive it
   from scene-registered regions (Q4.5's debug overlay work).
   ============================================================ */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { Rect } from "@/components/animations/layout";

const SPRING = { type: "spring", stiffness: 120, damping: 24, mass: 0.9 } as const;

export function FocusCamera({
  focus,
  maxK = 2.6,
  children,
}: {
  /** active region in stage units (960×540 space) */
  focus: Rect;
  maxK?: number;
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

  const s = boxW / 960; /* px per stage unit */
  const stageH = s * 540;
  /* fit BOTH axes with a 4% breathing margin; never below 1.0 */
  const kW = boxW > 0 ? (0.96 * boxW) / (focus.w * s) : 1;
  const kH = boxW > 0 ? (0.96 * stageH) / (focus.h * s) : 1;
  const k = Math.max(1, Math.min(maxK, kW, kH));
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const fx = (focus.x + focus.w / 2) * s;
  const fy = (focus.y + focus.h / 2) * s;
  const tx = boxW > 0 ? clamp(boxW / 2 - fx * k, boxW * (1 - k), 0) : 0;
  const ty = boxW > 0 ? clamp(stageH / 2 - fy * k, stageH * (1 - k), 0) : 0;

  return (
    <div ref={wrapRef} className="relative w-full overflow-hidden rounded-xl" style={{ height: stageH || undefined }}>
      <motion.div
        initial={false}
        animate={{ x: tx, y: ty, scale: k }}
        transition={SPRING}
        style={{ transformOrigin: "0 0", willChange: "transform" }}
      >
        {children}
      </motion.div>
      {/* honest telemetry for the review: effective scale of the framing */}
      <div className="absolute bottom-2 left-2 z-10 rounded-full border border-[var(--hairline)] bg-[var(--card)]/90 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-2)] backdrop-blur" dir="ltr">
        camera ×{k.toFixed(2)}
      </div>
    </div>
  );
}
