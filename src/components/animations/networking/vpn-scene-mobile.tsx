"use client";

/* ============================================================
   VPN scene — MOBILE composition (L13, < 640 px; ORDERS 17:11
   phone-scenes lane, w2 slice — claim D14-net-phone-w2).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width (≈ 340 px
   at 390 → in-svg text ≥ 38 u renders ≥ 12.7 px), and the long
   prose lives in the HTML teaching panel under the stage — the
   accepted ip-address/ports/tcp-udp/tls/http-https/mac-address
   phone pattern in this same folder (L13: copy the structure,
   not the content).

   One importer: vpn-scene.tsx (useNarrowViewport(640)):

     <MVpnStage labels={L}>
       {step === 0 ? <MStepOpen labels={L} /> : null}
       {step === 1 ? <MStepSeal labels={L} /> : null}
       {step === 2 ? <MStepTunnel labels={L} /> : null}
       {step === 3 ? <MStepUnwrap labels={L} /> : null}
       {step === 4 ? <MStepMap labels={L} /> : null}
     </MVpnStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at
   360); panel text 12–16 CSS px. All prose from vpn-labels.ts
   existing keys only (AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { VpnLabels } from "./vpn-labels";

/* D18-rtl (w4d, FL47): AR renders the MIRRORED steps (the learner's
   device «جهازكم» on the RTL start side — the tcp-udp/dhcp switcher
   shape; the labels tree carries the lang key). s2 (the nested seal)
   is horizontal-symmetric — shared. */
import { MStepSeal } from "./vpn-scene-mobile-steps";
import { MStepOpen as MStepOpenEn, MStepTunnel as MStepTunnelEn, MStepUnwrap as MStepUnwrapEn, MStepMap as MStepMapEn } from "./vpn-scene-mobile-steps";
import { MStepOpen as MStepOpenAr, MStepTunnel as MStepTunnelAr, MStepUnwrap as MStepUnwrapAr, MStepMap as MStepMapAr } from "./vpn-scene-mobile-steps-ar";

export function MStepOpen({ labels: L }: { labels: VpnLabels }) {
  return L.lang === "ar" ? <MStepOpenAr labels={L} /> : <MStepOpenEn labels={L} />;
}
export { MStepSeal };
export function MStepTunnel({ labels: L }: { labels: VpnLabels }) {
  return L.lang === "ar" ? <MStepTunnelAr labels={L} /> : <MStepTunnelEn labels={L} />;
}
export function MStepUnwrap({ labels: L }: { labels: VpnLabels }) {
  return L.lang === "ar" ? <MStepUnwrapAr labels={L} /> : <MStepUnwrapEn labels={L} />;
}
export function MStepMap({ labels: L }: { labels: VpnLabels }) {
  return L.lang === "ar" ? <MStepMapAr labels={L} /> : <MStepMapEn labels={L} />;
}

/** Phone chrome for the vpn scene: 16 px title header + DWG tag,
 * then the active M-step (stage SVG over teaching panel). */
export function MVpnStage({ labels: L, children }: { labels: VpnLabels; children: ReactNode }) {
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
