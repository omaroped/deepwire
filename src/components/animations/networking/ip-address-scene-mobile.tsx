"use client";

/* ============================================================
   Ip-address scene — MOBILE composition (L13, < 640 px; ORDERS
   17:11 phone-scenes lane). Authored AT the phone width, not a
   shrunk desktop: the stage keeps the desktop 960×540 viewBox
   rendered full-width (≈ 340 px at 390 → scale ≈ 0.354, so
   in-svg text ≥ 38 u renders ≥ 12.7 px), and the teaching panel
   is a real HTML card stacked UNDER the stage — the accepted
   ports/tcp-udp/tls phone pattern in this same folder (L13:
   copy the structure, not the content).

   One importer: ip-address-scene.tsx (useNarrowViewport(640)):

     <MIpStage labels={L}>
       {step === 0 ? <MStepWhat labels={L} /> : null}
       {step === 1 ? <MStepOctets labels={L} /> : null}
       {step === 2 ? <MStepBinary labels={L} /> : null}
       {step === 3 ? <MStepSplit labels={L} /> : null}
       {step === 4 ? <MStepTry labels={L} ... /> : null}
     </MIpStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px rendered at 390,
   ≥ 12.3 px at 360 — the P1 row for ip-address must lift from
   4.6 px); panel text 12–16 CSS px. All prose comes from
   ip-address-labels.ts (existing keys only, AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { SceneLabels } from "./ip-address-labels";

export {
  MStepWhat, MStepOctets, MStepBinary, MStepSplit, MStepTry,
} from "./ip-address-scene-mobile-steps";

/** Phone chrome for the ip-address scene: 16 px title header +
 * DWG tag, then the active M-step (stage SVG over teaching panel). */
export function MIpStage({ labels: L, children }: { labels: SceneLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG NET-01 · IP ADDRESS</span>
      </header>
      {children}
    </section>
  );
}
