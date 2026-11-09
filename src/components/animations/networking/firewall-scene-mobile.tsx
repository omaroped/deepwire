"use client";

/* ============================================================
   Firewall scene — MOBILE composition (L13, < 640 px; ORDERS
   17:11 phone-scenes lane, w2 slice — claim D14-net-phone-w2).
   Authored AT the phone width, not a shrunk desktop: the stage
   keeps the desktop 960×540 viewBox rendered full-width (≈ 340 px
   at 390 → in-svg text ≥ 38 u renders ≥ 12.7 px), and the long
   prose lives in the HTML teaching panel under the stage — the
   accepted phone pattern in this folder (L13: copy the
   structure, not the content).

   One importer: firewall-scene.tsx (useNarrowViewport(640)):

     <MFirewallStage labels={L}>
       {step === 0 ? <MStepWall labels={L} /> : null}
       {step === 1 ? <MStepRules labels={L} /> : null}
       {step === 2 ? <MStepStateless labels={L} /> : null}
       {step === 3 ? <MStepStateful labels={L} /> : null}
       {step === 4 ? <MStepDefault labels={L} /> : null}
     </MFirewallStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at
   360); panel text 12–16 CSS px. All prose from
   firewall-labels.ts existing keys only (AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { FirewallLabels } from "./firewall-labels";

/* D18-rtl (w4d, FL47): AR renders the MIRRORED steps (the internal
   network on the RTL start side — the tcp-udp/dhcp switcher shape;
   the labels tree carries the lang key). */
import { MStepWall as MStepWallEn, MStepRules as MStepRulesEn, MStepStateless as MStepStatelessEn, MStepStateful as MStepStatefulEn, MStepDefault as MStepDefaultEn } from "./firewall-scene-mobile-steps";
import { MStepWall as MStepWallAr, MStepRules as MStepRulesAr, MStepStateless as MStepStatelessAr, MStepStateful as MStepStatefulAr, MStepDefault as MStepDefaultAr } from "./firewall-scene-mobile-steps-ar";

export function MStepWall({ labels: L }: { labels: FirewallLabels }) {
  return L.lang === "ar" ? <MStepWallAr labels={L} /> : <MStepWallEn labels={L} />;
}
export function MStepRules({ labels: L }: { labels: FirewallLabels }) {
  return L.lang === "ar" ? <MStepRulesAr labels={L} /> : <MStepRulesEn labels={L} />;
}
export function MStepStateless({ labels: L }: { labels: FirewallLabels }) {
  return L.lang === "ar" ? <MStepStatelessAr labels={L} /> : <MStepStatelessEn labels={L} />;
}
export function MStepStateful({ labels: L }: { labels: FirewallLabels }) {
  return L.lang === "ar" ? <MStepStatefulAr labels={L} /> : <MStepStatefulEn labels={L} />;
}
export function MStepDefault({ labels: L }: { labels: FirewallLabels }) {
  return L.lang === "ar" ? <MStepDefaultAr labels={L} /> : <MStepDefaultEn labels={L} />;
}

/** Phone chrome for the firewall scene: 16 px title header + DWG
 * tag, then the active M-step (stage SVG over teaching panel). */
export function MFirewallStage({ labels: L, children }: { labels: FirewallLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      {/* one-line header (fl65-langshift-390, the 19:20 fleet-wide
          assignment on w0b's 97e3b1f7 pattern): the DWG tag (DWG NET-14 · FIREWALL) leaves the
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
