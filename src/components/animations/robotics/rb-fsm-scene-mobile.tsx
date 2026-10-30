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

   Text law (D18): in-SVG labels are ≥ 42 u — ≥ 13.4 px rendered at
   360×740 (the tighter shell, stage scale ≈ 0.3208) and ≥ 14.8 px at
   390×844 — and the pill entrance carries no transform scale (a
   scale pop dips mid-flight frames under the 12 px floor); panel
   text 12–16 CSS px. Deterministic from stepT (the radar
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

/** Phone chrome for the rb-fsm scene: 16 px title header + DWG tag,
 *  then the active M-step (stage SVG over teaching panel). */
export function MFsmStage({ labels: L, children }: { labels: RbFsmLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-03 · STATE MAP</span>
      </header>
      {children}
    </section>
  );
}
