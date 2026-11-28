"use client";

/* ============================================================
   Ports scene — MOBILE composition (ORDERS 12:05/12:27 + L13,
   < 640 px). Authored AT the phone width, not a shrunk desktop:
   the stage keeps the desktop 960×540 viewBox rendered full-width
   (≈ 340 px at 390 → scale ≈ 0.354, so in-svg text ≥ 36 u renders
   ≥ 12.7 px), and the teaching panel is a real HTML card stacked
   UNDER the stage — the accepted rb-slam / rb-fsm phone pattern,
   structured like robotics/rb-mobile-stage.tsx but living in the
   networking folder (L13: copy the structure, not the content).

   One importer: ports-scene.tsx (useNarrowViewport(640)):

     <MPortsStage labels={L}>
       {step === 0 ? <MStepWhy labels={L} /> : null}
       {step === 1 ? <MStepScale labels={L} stepT={stepT} /> : null}
       {step === 2 ? <MStepWellKnown labels={L} /> : null}
       {step === 3 ? <MStepSocket labels={L} /> : null}
       {step === 4 ? <MStepDispatch labels={L} sel={sel} onSelect={setSel} /> : null}
     </MPortsStage>

   Text law: in-SVG labels ≥ 36 u (≥ 12.7 px rendered at 390 — the
   audit row for ports must lift from 7.08 px to ≥ 12 px); panel
   text 12–16 CSS px. All prose comes from ports-labels.ts (existing
   keys only, AR first). Every port number is the real assignment
   (80/443/53/22 well-known; 51234/5004/27015 ephemeral/registered).
   ============================================================ */

import type { ReactNode } from "react";
import type { PortsLabels } from "./ports-labels";

export {
  MStepWhy, MStepScale, MStepWellKnown, MStepSocket, MStepDispatch, PROGRAMS,
} from "./ports-scene-mobile-steps";

/** Phone chrome for the ports scene: 16 px title header + DWG tag (DWG NET-03 · PORTS),
 *  then the active M-step (stage SVG over teaching panel). */
export function MPortsStage({ labels: L, children }: { labels: PortsLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      {/* one-line header (fl65-langshift-390, the 19:20 fleet-wide
          assignment on w0b's 97e3b1f7 pattern): the DWG tag leaves the
          header row (a drawing number, not teaching content — it stays
          on the desktop composition and in the svg's aria-label; the
          flex-row tag ~130 px forced the long EN title onto a 2nd line,
          sinking the svg ~18 px vs AR) and the title's box is FIXED
          h-6/leading-6 so the Arabic webfont's taller ascent/descent
          (~3.6 px over the EN strut at one line) can't inflate the
          layout. 16 px size untouched — layout, never text. */}
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="h-6 text-[16px] font-bold leading-6 text-[var(--ink)]">
          {L.title}
        </h3>
      </header>
      {children}
    </section>
  );
}
