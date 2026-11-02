"use client";

/* ============================================================
   Rb-see-think-act scene — MOBILE composition (D13 390 redo,
   < 640 px). Authored AT the phone width, not a shrunk desktop:
   the stage keeps the desktop 960×540 viewBox rendered full-width
   (measured 338 px at 390 → scale ≈ 0.352, so in-svg text ≥ 36 u
   renders ≥ 12 px), and the teaching panel is a real HTML card
   stacked UNDER the stage (the accepted rb-slam phone pattern).

   The hero is the sense→think→act cycle, authored VERTICAL: the
   module's three node glyphs (EyeGlyph / ThinkGlyph / ActMotorIcon)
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

/** Phone chrome for the rb-see-think-act scene: the active M-step
 *  (stage SVG over teaching panel). RB-STA-BAND class A (w2c5,
 *  ORDERS 16:00): the frame's visible band is 240 px @390 / 184 px
 *  @360 (overflow-y auto at scrollTop 0) while the section was
 *  header (45.6–71.2 px) + svg (190.1/173.3) + border — the svg's
 *  bottom slice was CUT at rest (the s1 feedback plate read as
 *  unsized: its second line sliced mid-glyph @390 EN, fully hidden
 *  @360). The svg must OWN the band, so the visible title row moved
 *  into the caption card (MCapHead, the steps file); the section
 *  keeps a sr-only heading for the stage landmark. Height check:
 *  360 → svg 173.3 + border 2 = 175.3 ≤ 184 ✓; 390 → 192.1 ≤ 240 ✓. */
export function MStaStage({ labels: L, children }: { labels: RbSeeThinkActLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 dir="auto" className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}
