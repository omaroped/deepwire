"use client";

/* ============================================================
   Dns scene — MOBILE composition (L13, < 640 px; ORDERS 17:11
   phone-scenes lane, w3). Authored AT the phone width, not a
   shrunk desktop: the stage keeps the desktop 960×540 viewBox
   rendered full-width (≈ 340 px at 390 → scale ≈ 0.354, so
   in-svg text ≥ 38 u renders ≥ 12.7 px), and the teaching panel
   is a real HTML card stacked UNDER the stage — the accepted
   ports/tcp-udp/tls/ip-address phone pattern in this same
   folder (L13: copy the structure, not the content).

   One importer: dns-scene.tsx (useNarrowViewport(640)):

     <MDnsStage labels={L}>
       {step === 0 ? <MStepName labels={L} /> : null}
       {step === 1 ? <MStepChain labels={L} /> : null}
       {step === 2 ? <MStepRoot labels={L} /> : null}
       {step === 3 ? <MStepAuth labels={L} /> : null}
       {step === 4 ? <MStepCache labels={L} /> : null}
     </MDnsStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px rendered at 390,
   ≥ 12.3 px at 360 — the P1 row for dns must lift from the
   shrunk-desktop 4.6 px class); panel text 12–16 CSS px. All
   prose comes from dns-labels.ts (existing keys only, AR
   first); mixed strings (".com", "example.com") go through
   MixedLbl so the Latin island can never reorder the Arabic.
   ============================================================ */

import type { ReactNode } from "react";
import type { DNSLabels } from "./dns-labels";

export {
  MStepName, MStepChain, MStepRoot, MStepAuth, MStepCache,
} from "./dns-scene-mobile-steps";

/** Phone chrome for the dns scene: 16 px title header + DWG tag (DWG NET-02 · DNS RESOLUTION),
 * then the active M-step (stage SVG over teaching panel). */
export function MDnsStage({ labels: L, children }: { labels: DNSLabels; children: ReactNode }) {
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
