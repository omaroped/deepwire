"use client";

/* ============================================================
   MAC address scene — MOBILE composition (L13, < 640 px; ORDERS
   17:11 phone-scenes lane, w2 slice — claim D14-net-phone-w2).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width (≈ 340 px
   at 390 → in-svg text ≥ 38 u renders ≥ 12.7 px), and the long
   prose lives in the HTML teaching panel under the stage — the
   accepted ip-address/ports/tcp-udp/tls/http-https phone pattern
   in this same folder (L13: copy the structure, not the content).

   One importer: mac-address-scene.tsx (useNarrowViewport(640)):

     <MMacStage labels={L}>
       {step === 0 ? <MStepTwoCards labels={L} /> : null}
       {step === 1 ? <MStepFormat labels={L} /> : null}
       {step === 2 ? <MStepOui labels={L} /> : null}
       {step === 3 ? <MStepLocal labels={L} /> : null}
       {step === 4 ? <MStepPrivacy labels={L} /> : null}
     </MMacStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at
   360); panel text 12–16 CSS px. All prose from
   mac-address-labels.ts existing keys only (AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { MacLabels } from "./mac-address-labels";

export {
  MStepTwoCards, MStepFormat, MStepOui, MStepLocal, MStepPrivacy,
} from "./mac-address-scene-mobile-steps";

/** Phone chrome for the mac-address scene: 16 px title header +
 * DWG tag, then the active M-step (stage SVG over teaching panel). */
export function MMacStage({ labels: L, children }: { labels: MacLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG NET-04 · MAC ADDRESS</span>
      </header>
      {children}
    </section>
  );
}
