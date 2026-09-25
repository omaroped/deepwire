import type { Rect } from "@/components/animations/layout";

/* ============================================================
   Q4.6 — authored per-step focus rects (ADR-0013, Option B).

   The spring camera in the shared stage (concept/CameraStage)
   engages on PHONE viewports (< 640 px) in guided mode and
   frames the ACTIVE REGION of the authored step at an effective
   scale k ≥ 1 (capped 2.6), so scene text that paints at ~4.9 px
   on a 390 px card gets magnified. `focusRectFor` returns null
   for unauthored concepts/steps → no camera that state (the
   stage falls back to today's full view — never a guess).

   THE 12 px MATH (why rects must be tight): at a 390 px card the
   stage renders at s ≈ 352/960 = 0.367 px per unit; a 13 px token
   needs k ≥ 12/(13·s) ≈ 2.52, which fits a region of only
   ≈ 366 × 207 stage units. The ADR sanctions cropping (the HTML
   NarrationPanel below carries the verbal content; the side
   Notes' prose is duplicated there).

   Provenance per concept:
   - py-lists        — the Q4.1 Prototype B rects (Omar-reviewed).
   - dr-battery      — authored from rendered steps 1–5 (screens).
   - dr-sky-conditions — authored from scene geometry (center
     diagram column; side Notes left to the narration panel).
   - The remaining Q2.5 worst-first concepts (dr-gcs, dr-anatomy,
     dr-propulsion-choice, dr-power-grid, dr-brushless,
     dr-rc-chain, dr-four-forces, dr-flight-controller) have NO
     compact active region — their text-union spans the whole
     content zone (scripts/derived-focus.json, k ≈ 1.03, no
     gain) — they stay camera-free until their Q4.7 portrait
     re-composition (ADR-0013 upgrade path).
   ============================================================ */

export const FOCUS_RECTS: Record<string, Rect[]> = {
  /* Prototype B — Q4.1, Omar-reviewed (960×540 stage units) */
  "py-lists": [
    { x: 270, y: 130, w: 470, h: 320 },
    { x: 150, y: 180, w: 660, h: 320 },
    { x: 260, y: 120, w: 580, h: 310 },
    { x: 240, y: 140, w: 520, h: 320 },
    { x: 210, y: 120, w: 660, h: 340 },
  ],
  /* dr-battery — worst-first #1 (Q2.5: 308 textsize findings @390) */
  "dr-battery": [
    /* s1 factors: battery glyph + LiPo 6S label */
    { x: 370, y: 100, w: 190, h: 175 },
    /* s2 capacity vs weight: the mAh chart + drone silhouette */
    { x: 250, y: 135, w: 390, h: 290 },
    /* s3 C-rate: the C axis, the 25C×10Ah banner, verdict chips */
    { x: 130, y: 262, w: 625, h: 165 },
    /* s4 voltage: cells row + 6×3.7 banner + 3S/4S/6S buttons */
    { x: 315, y: 160, w: 320, h: 215 },
    /* s5 types: the LiPo / LiIon comparison cards */
    { x: 135, y: 265, w: 680, h: 145 },
  ],
  /* dr-sky-conditions — worst-first #2 (303 findings @390) */
  "dr-sky-conditions": [
    /* s1 density: thermometers + density window under the chips */
    { x: 325, y: 100, w: 330, h: 245 },
    /* s2 heat chain: the chain window + cause chips at the foot */
    { x: 325, y: 145, w: 335, h: 305 },
    /* s3 weather: wx chips + condition panel */
    { x: 425, y: 100, w: 300, h: 235 },
    /* s4 wind: center diagram under the heading */
    { x: 330, y: 100, w: 360, h: 345 },
    /* s5 design: drone diagram + chip column */
    { x: 330, y: 100, w: 480, h: 370 },
  ],
};

/** The authored focus rect for a concept step, or null when the
 * step has no authored region (camera stays off — no guesses). */
export function focusRectFor(conceptId: string, stepIndex: number): Rect | null {
  const rects = FOCUS_RECTS[conceptId];
  const r = rects ? rects[stepIndex] : undefined;
  return r ?? null;
}
