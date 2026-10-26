"use client";

/* ============================================================
   Subnetting scene — MOBILE composition (L13, < 640 px; ORDERS
   17:11 phone-scenes lane, w2 slice — claim D14-net-phone-w2).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width (≈ 340 px
   at 390 → in-svg text ≥ 38 u renders ≥ 12.7 px), and the long
   prose lives in the HTML teaching panel under the stage — the
   accepted ip-address/ports/tcp-udp/tls/http-https/mac-address/
   vpn phone pattern in this same folder (L13: copy the
   structure, not the content).

   One importer: subnetting-scene.tsx (useNarrowViewport(640)):

     <MSubnetStage labels={L}>
       {step === 0 ? <MStepOne labels={L} /> : null}
       {step === 1 ? <MStepBorrow labels={L} /> : null}
       {step === 2 ? <MStepMath labels={L} /> : null}
       {step === 3 ? <MStepReserved labels={L} /> : null}
       {step === 4 ? <MStepMap labels={L} /> : null}
     </MSubnetStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at
   360); panel text 12–16 CSS px. All prose from
   subnetting-labels.ts existing keys only (AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { SubnettingLabels } from "./subnetting-labels";

export {
  MStepOne, MStepBorrow, MStepMath, MStepReserved, MStepMap,
} from "./subnetting-scene-mobile-steps";

/** Phone chrome for the subnetting scene: 16 px title header +
 * DWG tag, then the active M-step (stage SVG over teaching panel). */
export function MSubnetStage({ labels: L, children }: { labels: SubnettingLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG NET-09 · SUBNETTING</span>
      </header>
      {children}
    </section>
  );
}
