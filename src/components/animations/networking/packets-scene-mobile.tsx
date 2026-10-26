"use client";

/* ============================================================
   Packets scene — MOBILE composition (L13, < 640 px; ORDERS
   17:11 phone-scenes lane, w2 slice — claim
   D14-net-phone-packets). Authored AT the phone width, not a
   shrunk desktop: the stage keeps the desktop 960×540 viewBox
   rendered full-width (≈ 340 px at 390 → in-svg text ≥ 38 u
   renders ≥ 12.7 px), and the long prose lives in the HTML
   teaching panel under the stage — the accepted phone pattern
   in this folder (L13: copy the structure, not the content).

   One importer: packets-scene.tsx (useNarrowViewport(640)):

     <MPacketsStage labels={L}>
       {step === 0 ? <MStepDissolve labels={L} /> : null}
       {step === 1 ? <MStepAnatomy labels={L} /> : null}
       {step === 2 ? <MStepPaths labels={L} /> : null}
       {step === 3 ? <MStepReorder labels={L} /> : null}
       {step === 4 ? <MStepLoss labels={L} /> : null}
     </MPacketsStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at
   360); panel text 12–16 CSS px. All prose from
   packets-labels.ts existing keys only (AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { PacketsLabels } from "./packets-labels";

export {
  MStepDissolve, MStepAnatomy, MStepPaths, MStepReorder, MStepLoss,
} from "./packets-scene-mobile-steps";

/** Phone chrome for the packets scene: 16 px title header + DWG
 * tag, then the active M-step (stage SVG over teaching panel). */
export function MPacketsStage({ labels: L, children }: { labels: PacketsLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG NET-05 · PACKETS</span>
      </header>
      {children}
    </section>
  );
}
