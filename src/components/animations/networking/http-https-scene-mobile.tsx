"use client";

/* ============================================================
   HTTP/HTTPS scene — MOBILE composition (L13, < 640 px; ORDERS
   17:11 phone-scenes lane, w2 helping per ORDERS 22:43 — claim
   D14-net-phone-w2). Authored AT the phone width, not a shrunk
   desktop: the stage keeps the desktop 960×540 viewBox rendered
   full-width (≈ 340 px at 390 → scale ≈ 0.354, so in-svg text
   ≥ 38 u renders ≥ 12.7 px), and the teaching panel is a real
   HTML card stacked UNDER the stage — the accepted ip-address/
   ports/tcp-udp/tls phone pattern in this same folder (L13:
   copy the structure, not the content).

   One importer: http-https-scene.tsx (useNarrowViewport(640)):

     <MHttpStage labels={L}>
       {step === 0 ? <MStepRequest labels={L} /> : null}
       {step === 1 ? <MStepResponse labels={L} /> : null}
       {step === 2 ? <MStepMethods labels={L} /> : null}
       {step === 3 ? <MStepCodes labels={L} /> : null}
       {step === 4 ? <MStepHttps labels={L} /> : null}
     </MHttpStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px rendered at 390,
   ≥ 12.3 px at 360); panel text 12–16 CSS px. All prose comes
   from http-https-labels.ts (existing keys only, AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { HttpHttpsLabels } from "./http-https-labels";

/* D18-rtl (w4e, FL47 commit 3/3): AR renders the MIRRORED steps (the
   browser «المتصفح» on the RTL start side, the request flowing
   right→left, the 2×2 grids in Arabic column order — the tcp-udp/
   dhcp/vpn/firewall switcher shape; the labels tree carries the lang
   key). */
import { MStepRequest as MStepRequestEn, MStepResponse as MStepResponseEn, MStepMethods as MStepMethodsEn, MStepCodes as MStepCodesEn, MStepHttps as MStepHttpsEn } from "./http-https-scene-mobile-steps";
import { MStepRequest as MStepRequestAr, MStepResponse as MStepResponseAr, MStepMethods as MStepMethodsAr, MStepCodes as MStepCodesAr, MStepHttps as MStepHttpsAr } from "./http-https-scene-mobile-steps-ar";

export function MStepRequest({ labels: L }: { labels: HttpHttpsLabels }) {
  return L.lang === "ar" ? <MStepRequestAr labels={L} /> : <MStepRequestEn labels={L} />;
}
export function MStepResponse({ labels: L }: { labels: HttpHttpsLabels }) {
  return L.lang === "ar" ? <MStepResponseAr labels={L} /> : <MStepResponseEn labels={L} />;
}
export function MStepMethods({ labels: L }: { labels: HttpHttpsLabels }) {
  return L.lang === "ar" ? <MStepMethodsAr labels={L} /> : <MStepMethodsEn labels={L} />;
}
export function MStepCodes({ labels: L }: { labels: HttpHttpsLabels }) {
  return L.lang === "ar" ? <MStepCodesAr labels={L} /> : <MStepCodesEn labels={L} />;
}
export function MStepHttps({ labels: L }: { labels: HttpHttpsLabels }) {
  return L.lang === "ar" ? <MStepHttpsAr labels={L} /> : <MStepHttpsEn labels={L} />;
}

/** Phone chrome for the http-https scene: 16 px title header +
 * DWG tag (DWG NET-12 · HTTP/HTTPS), then the active M-step (stage SVG over teaching panel). */
export function MHttpStage({ labels: L, children }: { labels: HttpHttpsLabels; children: ReactNode }) {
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
