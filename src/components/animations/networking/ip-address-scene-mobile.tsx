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
 * DWG tag (DWG NET-01 · IP ADDRESS), then the active M-step (stage SVG over teaching panel). */
export function MIpStage({ labels: L, children }: { labels: SceneLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
            {/* one-line header (ip-address-band-fit, the FL65 NET-390 class): the
          16 px title must render ONE line in BOTH languages at 390 -
          the flex-row DWG tag forced the EN title to wrap onto a second
          line, sinking the svg below the bounded frame (w0b's FL65
          remeasure). The tag is a drawing number, not teaching content -
          it stays on the desktop composition (ip-address-scene.tsx Scene dwg=...); the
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
