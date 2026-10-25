"use client";

/* ============================================================
   TCP-UDP scene — MOBILE composition (ORDERS 13:25: tcp-udp to the
   same bar as the ACCEPTED ports; L13, < 640 px). Authored AT the
   phone width: the stage keeps the desktop 960×540 viewBox rendered
   full-width (≈ 340 px at 390 → scale ≈ 0.354; ≈ 310 px at 360 →
   0.323, so in-svg text ≥ 38 u renders ≥ 12.3 px at BOTH), and the
   teaching panel is a real HTML card stacked UNDER the stage (the
   accepted rb-mobile-stage / ports-scene-mobile pattern).

   One importer: tcp-udp-scene.tsx (useNarrowViewport(640)):

     <MTcpUdpStage labels={L}>
       {step === 0 ? <MStepProtocols labels={L} /> : null}
       {step === 1 ? <MStepHandshake labels={L} /> : null}
       {step === 2 ? <MStepReliability labels={L} /> : null}
       {step === 3 ? <MStepSpeed labels={L} /> : null}
       {step === 4 ? <MStepUseCases labels={L} /> : null}
     </MTcpUdpStage>

   Text law: in-SVG labels ≥ 38 u; panel text 12–16 CSS px. All
   prose comes from tcp-udp-labels.ts (existing keys only, AR first).
   The handshake keeps the real seq/ack numbers (SYN seq=1000,
   SYN-ACK seq=2000 ack=1001, ACK ack=2001).
   ============================================================ */

import type { ReactNode } from "react";
import type { TcpUdpLabels } from "./tcp-udp-labels";

export {
  MStepProtocols, MStepHandshake, MStepReliability, MStepSpeed, MStepUseCases,
} from "./tcp-udp-scene-mobile-steps";

/** Phone chrome for the tcp-udp scene: 16 px title header + DWG tag,
 *  then the active M-step (stage SVG over teaching panel). */
export function MTcpUdpStage({ labels: L, children }: { labels: TcpUdpLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG NET-11 · TCP/UDP</span>
      </header>
      {children}
    </section>
  );
}
