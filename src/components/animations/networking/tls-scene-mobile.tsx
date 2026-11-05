"use client";

/* ============================================================
   TLS scene — MOBILE composition (ORDERS 13:25: tls (HELD) to the
   ACCEPTED bar; L13, < 640 px). Authored AT the phone width: the
   stage keeps the desktop 960×540 viewBox rendered full-width
   (≈ 340 px at 390 / 310 px at 360, so in-svg text ≥ 40 u renders
   ≥ 12.9 px at BOTH), and the teaching panel is a real HTML card
   stacked UNDER the stage (the accepted rb-mobile-stage pattern).

   One importer: tls-scene.tsx (useNarrowViewport(640)):

     <MTlsStage labels={L}>
       {step === 0 ? <MStepHello labels={L} /> : null}
       {step === 1 ? <MStepCert labels={L} /> : null}
       {step === 2 ? <MStepKeys labels={L} /> : null}
       {step === 3 ? <MStepSession labels={L} /> : null}
       {step === 4 ? <MStepFinished labels={L} /> : null}
     </MTlsStage>

   Protocol truth kept (RFC 8446): the real suite names ride the
   ClientHello card, the chain of trust is site ← intermediate ←
   root-in-store, A = g^a / B = g^b cross but g^ab never does, the
   session is AES-GCM scrambled in flight, and the two Finished
   messages are causal before the padlock + https. Text law: in-SVG
   labels ≥ 40 u; panel text 12–16 CSS px.
   ============================================================ */

import type { ReactNode } from "react";
import type { TlsLabels } from "./tls-labels";

export {
  MStepHello, MStepCert, MStepKeys, MStepSession, MStepFinished,
} from "./tls-scene-mobile-steps";

/** Phone chrome for the tls scene: 16 px title header + DWG tag,
 *  then the active M-step (stage SVG over teaching panel). */
export function MTlsStage({ labels: L, children }: { labels: TlsLabels; children: ReactNode }) {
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
