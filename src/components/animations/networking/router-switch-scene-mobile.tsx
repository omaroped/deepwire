"use client";

/* ============================================================
   Router vs Switch scene — MOBILE composition (L13, < 640 px;
   ORDERS 17:11 phone-scenes lane, w2 slice — claim
   D14-net-phone-router-switch). Authored AT the phone width,
   not a shrunk desktop: the stage keeps the desktop 960×540
   viewBox rendered full-width (≈ 340 px at 390 → in-svg text
   ≥ 38 u renders ≥ 12.7 px), and the long prose lives in the
   HTML teaching panel under the stage — the accepted phone
   pattern in this folder (L13: copy the structure, not the
   content).

   One importer: router-switch-scene.tsx (useNarrowViewport(640)):

     <MRouterSwitchStage labels={L}>
       {step === 0 ? <MStepLan labels={L} /> : null}
       {step === 1 ? <MStepLearn labels={L} /> : null}
       {step === 2 ? <MStepFlood labels={L} /> : null}
       {step === 3 ? <MStepGateway labels={L} /> : null}
       {step === 4 ? <MStepTeam labels={L} /> : null}
     </MRouterSwitchStage>

   Text law: in-SVG labels ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at
   360); panel text 12–16 CSS px. All prose from
   router-switch-labels.ts existing keys only (AR first).
   ============================================================ */

import type { ReactNode } from "react";
import type { RouterSwitchLabels } from "./router-switch-labels";

/* FL63 (w6d): AR renders the MIRRORED s2 MAC table (the row reads
   MAC — the RTL start side — then ← then the port; the L4 census
   rows router-switch@2). The other four steps are shared: s4's
   routing rows read the ←-flipped AR strings from the labels tree
   and centre symmetrically, so no variant is needed. */
export { MStepLan, MStepFlood, MStepGateway, MStepTeam } from "./router-switch-scene-mobile-steps";
import { MStepLearn as MStepLearnEn } from "./router-switch-scene-mobile-steps";
import { MStepLearn as MStepLearnAr } from "./router-switch-scene-mobile-steps-ar";

export function MStepLearn({ labels: L }: { labels: RouterSwitchLabels }) {
  return L.lang === "ar" ? <MStepLearnAr labels={L} /> : <MStepLearnEn labels={L} />;
}

/** Phone chrome for the router/switch scene: 16 px title header
 * + DWG tag, then the active M-step (stage SVG over panel). */
export function MRouterSwitchStage({ labels: L, children }: { labels: RouterSwitchLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      {/* max-md:hidden (w0b, D18-fit F6 — ORDERS 03:00 item 1,
          announced msg 0545Z): on phone the header is triple chrome —
          the overlay header carries the concept title and the narration
          card the step title; its 64–71 px pushed the caption card past
          the bounded stage bottom. Desktop keeps it. */}
      <header className="flex items-baseline justify-between gap-3 px-3 pb-2 pt-3 max-md:hidden">
        <h3 dir="auto" className="text-[16px] font-bold leading-snug text-[var(--ink)]">
          {L.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG NET-10 · ROUTER/SWITCH</span>
      </header>
      {children}
    </section>
  );
}
