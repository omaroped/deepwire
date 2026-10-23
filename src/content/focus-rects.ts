import type { Rect } from "@/components/animations/layout";

/* ============================================================
   Authored per-step focus rects (ADR-0013, Option B).

   The spring camera in the shared stage (concept/CameraStage)
   engages on PHONE viewports (< 640 px) in guided mode and
   frames the ACTIVE REGION of the authored step at an effective
   scale k ≥ 1 (capped 2.6), so scene text that paints at ~4.9 px
   on a 390 px card gets magnified. `focusRectFor` returns null
   for unauthored concepts/steps → no camera that state (the stage falls back to today's full view — never a guess).

   THE 12 px MATH (why rects must be tight): at a 390 px card the
   stage renders at s ≈ 352/960 = 0.367 px per unit; a 13 px token
   needs k ≥ 12/(13·s) ≈ 2.52, which fits a region of only
   ≈ 366 × 207 stage units. The ADR sanctions cropping (the HTML NarrationPanel below carries the verbal content; the side Notes' prose is duplicated there).

   Provenance per concept:
   - py-lists — the Prototype B rects (Omar-reviewed).
   (The retired course's rects left with the course in 8868246 —
   D1c3 removed the leftover entries; git history keeps them.)
   ============================================================ */

export const FOCUS_RECTS: Record<string, Rect[]> = {
  /* Prototype B  — Omar-reviewed (960×540 stage units) */
  "py-lists": [
    { x: 270, y: 130, w: 470, h: 320 },
    { x: 150, y: 180, w: 660, h: 320 },
    { x: 260, y: 120, w: 580, h: 310 },
    { x: 240, y: 140, w: 520, h: 320 },
    { x: 210, y: 120, w: 660, h: 340 },
  ],
};

/** The authored focus rect for a concept step, or null when the
 * step has no authored region (camera stays off — no guesses). */
export function focusRectFor(conceptId: string, stepIndex: number): Rect | null {
  const rects = FOCUS_RECTS[conceptId];
  const r = rects ? rects[stepIndex] : undefined;
  return r ?? null;
}
