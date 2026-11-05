"use client";

/* ============================================================
   Rb-slam scene — MOBILE composition (D7, < 640 px).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width
   (≈ 366 px at 390 → scale ≈ 0.381), and the teaching panel is
   a real HTML card stacked UNDER the stage.

   The hero is the occupancy grid. At 366 px the full 52×32
   sheet renders ≈ 6.2 px/cell, so the mobile stage draws a
   COARSER derived map: 26×16 blocks (res 0.2 m) downsampled
   from the SAME cells arrays (a block is occupied if ANY cell
   is occupied, free if ANY is free and none occupied, else
   unknown) → blocks render ≈ 12.3 px at 390. The rover rides
   the SAME view as the grid/room, so it scales with the room
   (≈ 25 px chassis — bigger relative to the stage, which is
   correct at phone width).

   Text law: in-SVG labels are ≥ 32 u (≈ 12.2 px rendered at
   390); all prose lives in the HTML panel at 12–16 CSS px
   (body 13, titles 16 — the rb-ik mobile pattern). The steps
   are READ-ONLY (the stepper is app chrome): no interactive
   targets here, so the 44 px tap law has no surface.

   Deterministic from stepT only; every number comes from the
   slam module via fmtLen/fmtAngle/arDigits. One importer:
   rb-slam-scene.tsx (useNarrowViewport(640)):

     <MSlamStage labels={L}>
       {step === 0 ? <MStepPuzzle labels={L} /> : null}
       {step === 1 ? <MStepFan labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepDrift labels={L} stepT={stepT} /> : null}
       {step === 3 ? <MStepClosure labels={L} stepT={stepT} /> : null}
       {step === 4 ? <MStepEverywhere labels={L} /> : null}
     </MSlamStage>
   ============================================================ */

/* split from rb-slam-scene-mobile.tsx (file-size ratchet) — verbatim move, no behavior change */

import type { ReactNode } from "react";
import type { RbSlamLabels } from "./rb-slam-scene-labels";

export { MStepPuzzle, MStepFan, MStepDrift, MStepClosure, MStepEverywhere } from "./rb-slam-scene-mobile-steps";

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-slam scene: 16 px title header + DWG tag,
 *  then the active M-step (stage SVG over teaching panel). */
export function MSlamStage({ labels: L, children }: { labels: RbSlamLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      {/* one-line header (rb-slam-phone-fit, the Director 17:25 assignment):
          the 16 px title must render ONE line in BOTH languages at 390 — the
          flex-row DWG tag (~130 px) forced the 330 px EN title to wrap onto a
          second line, sinking the svg 18.4 px (svgOver 15.1, the lang-shift
          class my FL65 remeasure found). The tag is a drawing number, not
          teaching content — it stays on the desktop composition and in the
          svg's aria-label; the phone header is the title alone. Layout fix:
          the title's 16 px size is untouched (never a text shrink). */}
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        {/* h-6 leading-6: the header height must be LANG-INDEPENDENT — the
            Arabic webfont's ascent+descent metrics (~25.6 px) exceed the
            leading-snug strut (22 px) and inflate the AR line box by 3.6 px
            over the EN one; a fixed 24 px box paints the Arabic overhang into
            the 8 px pb-2 padding instead of growing the layout. */}
        <h3 dir="auto" className="h-6 text-[16px] font-bold leading-6 text-[var(--ink)]">
          {L.title}
        </h3>
      </header>
      {children}
    </section>
  );
}
