"use client";

/* ============================================================
   Rb-see-think-act scene — MOBILE composition (D13 390 redo,
   < 640 px). Authored AT the phone width, not a shrunk desktop:
   the stage keeps the desktop 960×540 viewBox rendered full-width
   (measured 338 px at 390 → scale ≈ 0.352, so in-svg text ≥ 36 u
   renders ≥ 12 px), and the teaching panel is a real HTML card
   stacked UNDER the stage (the accepted rb-slam phone pattern).

   The hero is the sense→think→act cycle, authored VERTICAL: the
   module's three node glyphs (EyeGlyph / ThinkGlyph / ActMotorGlyph)
   translated from their desktop triangle onto one centreline, the
   forward arrows stacked between them, the feedback return as a
   big left bow — all riding the module's BEAT clock (the desktop's
   own choreography, unchanged). The metre worlds stay metre: the
   blind corridor and the converge floor fill the stage through
   their own derived views (fitView over the module's bounds), the
   rover rides blindPose / convergePose, and the Hz ladder keeps
   its tick bands in-svg with the rows named in the panel. Every
   number comes from src/lib/sta/sta.ts; all prose lives in the
   HTML panel from rb-see-think-act-labels.ts (existing keys only).

   Text law: in-SVG labels are ≥ 36 u (≥ 12 px rendered at 390);
   panel text 12–16 CSS px. Deterministic from stepT only.
   One importer: rb-see-think-act-scene.tsx (useNarrowViewport(640)):

     <MStaStage labels={L}>
       {step === 0 ? <MStepPure labels={L} /> : null}
       {step === 1 ? <MStepBlind labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepClosed labels={L} stepT={stepT} /> : null}
       {step === 3 ? <MStepClock labels={L} /> : null}
       {step === 4 ? <MStepBodies labels={L} /> : null}
     </MStaStage>
   ============================================================ */

import type { ReactNode } from "react";
import type { RbSeeThinkActLabels } from "./rb-see-think-act-labels";

export { MStepPure, MStepBlind, MStepClosed, MStepClock, MStepBodies } from "./rb-see-think-act-scene-mobile-steps";

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-see-think-act scene: 16 px title header +
 *  DWG tag, then the active M-step (stage SVG over teaching panel). */
export function MStaStage({ labels: L, children }: { labels: RbSeeThinkActLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-07 · SEE THINK ACT</span>
      </header>
      {children}
    </section>
  );
}
