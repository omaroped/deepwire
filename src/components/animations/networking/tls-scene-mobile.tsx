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

/** Phone chrome for the tls scene: 16 px title header (one line, both
 * languages - the DWG tag (DWG NET-13 · TLS 1.3) stays on the desktop composition),
 * then the active M-step (stage SVG over teaching panel). */
export function MTlsStage({ labels: L, children }: { labels: TlsLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
            {/* one-line header (tls-band-fit, the FL65 NET-390 class): the
          16 px title must render ONE line in BOTH languages at 390 -
          the flex-row DWG tag forced the EN title to wrap onto a second
          line, sinking the svg below the bounded frame (w0b's FL65
          remeasure). The tag is a drawing number, not teaching content -
          it stays on the desktop composition (tls-scene.tsx Scene dwg=...); the
          phone header is the title alone. Layout fix: the title's 16 px
          size is untouched (never a text shrink). */}
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3">
        {/* h-6 leading-6: the header height must be LANG-INDEPENDENT - the
            Arabic webfont's ascent+descent metrics (~25.6 px) exceed the
            leading-snug strut (22 px) and inflate the AR line box by 3.6 px
            over the EN one; a fixed 24 px box paints the Arabic overhang into
            the 8 px pb-2 padding instead of growing the layout. */}
        <h3 dir="auto" className="h-6 text-[16px] font-bold leading-6 text-[var(--ink)]">
          {L.title}
        </h3>
      </header>
      {children}
    </section>
  );
}
