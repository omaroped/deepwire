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

/** Phone chrome for the dns scene: 16 px title header (one line, both
 * languages - the DWG tag stays on the desktop composition), then the
 * active M-step (stage SVG over teaching panel). */
export function MDnsStage({ labels: L, children }: { labels: DNSLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      {/* one-line header (dns-band-fit, the FL65 NET-390 class): the
          16 px title must render ONE line in BOTH languages at 390 - the
          flex-row DWG tag (~194 px) forced the EN title to wrap onto a
          second line, sinking the svg below the bounded frame (svgOver
          15.1-37.1 across the five RED concepts - w0b's FL65 remeasure).
          The tag is a drawing number, not teaching content - it stays on
          the desktop composition (dns-scene.tsx Scene dwg=...); the phone header
          is the title alone. Layout fix: the title's 16 px size is
          untouched (never a text shrink). */}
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
