"use client";

/* ============================================================
   Rb-fsm scene — MOBILE composition (D13 390 redo, < 640 px).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width (≈ 358 px
   at 390 → scale ≈ 0.373, so in-svg text ≥ 32 u renders ≥ 12 px),
   and the teaching panel is a real HTML card stacked UNDER the
   stage (the accepted rb-slam phone pattern).

   The hero is the state machine, authored VERTICAL: five
   fixed-width pills stacked down one centreline (the desktop's
   pentagon re-stacked), the four forward transitions as rounded
   elbows out the right rail, the two loop-back transitions as
   left rails, the entry arrow into idle from above — one arrow
   per module TRANSITIONS entry, in table order, with the active
   beat highlighted per stepT. Where the desktop draws the metre
   corridor, the mobile draws the SAME corridor as a full-width
   mini-strip under the machine (ONE strip view = fitView over the
   module's BOUNDS); the rover rides the module's missionPose /
   ridePose / FREEZE through it. Every number comes from
   src/lib/fsm/fsm.ts; all prose lives in the HTML panel from
   rb-fsm-scene-labels.ts (existing keys only).

   Text law: in-SVG labels are ≥ 32 u (≥ 12 px rendered at 390);
   panel text 12–16 CSS px. Deterministic from stepT (the radar
   arcs and the s4 hop clock ride the desktop's own choreography).
   One importer: rb-fsm-scene.tsx (useNarrowViewport(640)):

     <MFsmStage labels={L}>
       {step === 0 ? <MStepMoods labels={L} /> : null}
       {step === 1 ? <MStepMission labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepEvent labels={L} /> : null}
       {step === 3 ? <MStepReact labels={L} stepT={stepT} /> : null}
       {step === 4 ? <MStepLoop labels={L} stepT={stepT} /> : null}
     </MFsmStage>
   ============================================================ */

import type { ReactNode } from "react";
import type { RbFsmLabels } from "./rb-fsm-scene-labels";

export { MStepMoods, MStepMission, MStepEvent, MStepReact, MStepLoop } from "./rb-fsm-scene-mobile-steps";

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-fsm scene: the stage svg OWNS the first-view
 *  band (FL63-fsm, ORDERS 22:40 — the visible 16 px title header used to
 *  sit INSIDE the bounded window and pushed the svg's bottom 16 px past
 *  the fold at 390 / 62 px at 360; the census/law red rows). The title is
 *  sr-only for a11y and the DWG tag moved into the teaching panel head
 *  (FCapHead, authored in -mobile-steps — the accepted rb-see-think-act
 *  MCapHead pattern): layout, never a text shrink — every authored
 *  viewBox unit and the 12 px floor are untouched. */
export function MFsmStage({ labels: L, children }: { labels: RbFsmLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}
