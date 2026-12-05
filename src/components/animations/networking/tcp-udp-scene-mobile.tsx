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

/* D18-rtl (w0b, GAPS §5.4): AR renders the MIRRORED sequence
   steps (client on the RTL start side — the dhcp/ports switcher
   shape; the labels tree carries the lang key). The symmetric
   stacks (s1 protocol cards, s5 use-case rows) are shared. */
export { MStepProtocols } from "./tcp-udp-scene-mobile-steps";
import { MStepHandshake as MStepHandshakeEn, MStepReliability as MStepReliabilityEn, MStepSpeed as MStepSpeedEn, MStepUseCases as MStepUseCasesEn } from "./tcp-udp-scene-mobile-steps";
import { MStepHandshake as MStepHandshakeAr, MStepReliability as MStepReliabilityAr, MStepSpeed as MStepSpeedAr, MStepUseCases as MStepUseCasesAr } from "./tcp-udp-scene-mobile-steps-ar";

export function MStepHandshake({ labels: L }: { labels: TcpUdpLabels }) {
  return L.lang === "ar" ? <MStepHandshakeAr labels={L} /> : <MStepHandshakeEn labels={L} />;
}
export function MStepReliability({ labels: L }: { labels: TcpUdpLabels }) {
  return L.lang === "ar" ? <MStepReliabilityAr labels={L} /> : <MStepReliabilityEn labels={L} />;
}
export function MStepSpeed({ labels: L }: { labels: TcpUdpLabels }) {
  return L.lang === "ar" ? <MStepSpeedAr labels={L} /> : <MStepSpeedEn labels={L} />;
}
export function MStepUseCases({ labels: L }: { labels: TcpUdpLabels }) {
  return L.lang === "ar" ? <MStepUseCasesAr labels={L} /> : <MStepUseCasesEn labels={L} />;
}

/** Phone chrome for the tcp-udp scene: 16 px title header + DWG tag (DWG NET-11 · TCP/UDP),
 *  then the active M-step (stage SVG over teaching panel). */
export function MTcpUdpStage({ labels: L, children }: { labels: TcpUdpLabels; children: ReactNode }) {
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
