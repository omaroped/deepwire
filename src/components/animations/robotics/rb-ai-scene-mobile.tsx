"use client";

/* ============================================================
   Rb-ai scene — MOBILE composition (FL63-AI phone-fit redo,
   Director IM 01:18 + the 02:00 watcher assignment). The old
   390×680 portrait svg rendered ~592.8/541 css tall inside the
   ~240/184 px bounded .dw-stage-frame window — the
   rb-ai-phone-fit law was born 20/20 RED on it (svgOver 352.8
   @390 / 356.5 @360; the FL63 census's 353–357 class).
   REBUILT on the ACCEPTED rb-frames/rb-fsm phone pattern
   (12ee4fd9 / 84dff843):

   - the stage keeps a 960×540 viewBox rendered full-width
     (≈ 338 px at 390 → scale ≈ 0.352, ≈ 312 px at 360 →
     ≈ 0.325): in-svg text is authored ≥ 38 u so it renders
     ≥ 12 css px at BOTH widths (12/0.325 = 36.9 → 38);
   - the teaching panel is a real HTML card (MPanel, the shared
     rb-mobile-stage primitive) that PORTALS to the end of the
     overlay's narration card — outside the bounded window, so
     the stage svg OWNS the first view and nothing inside the
     frame scrolls (the law's no-rest-overflow clause);
   - the title is sr-only (RbAiMobileScene section h3) and the
     DWG tag lives in the panel head (ACapHead in -mobile-panels
     — the accepted FCapHead/SCapHead pattern).

   The phone stage IS the desktop 960×540 box: the scripted arm
   rides the kit's ScriptArm at its AUTHORED desktop base
   (480, 218 — the rb-ai stage's documented construction) with
   NO transform and no hand-placed phone joints; the RL route,
   sim grid, sim/metal cards and the VLA model card keep the
   desktop geometry, only re-labelled at the phone scale. Every
   pose comes from rb-ai-poses (one pose table — group A); the
   attempts counter and the trails read ONE drawn state (the
   s2 one-clock law, group F). Layout, never a text shrink:
   every authored in-svg unit is ≥ 38 u (M_TXT_U / M_CAP_U).
   One importer: rb-ai-scene.tsx (useNarrowViewport(640)).
   File-size ratchet (W6-P6.1 barrel pattern): the five MStep*
   compositions live in rb-ai-mobile-panels.tsx (re-exported
   below).
   ============================================================ */

import type { ReactNode } from "react";
import type { RbAiLabels } from "./rb-ai-scene-labels";

export { MStepScripted, MStepRl, MStepSim2Real, MStepVla, MStepToday, ACapHead } from "./rb-ai-mobile-panels";

/* ---------- the authored text floor (the 12 px law at the 360 scale) ---------- */

/** stage labels and captions both ride 38 u (≥ 12 css px at the
 *  0.325 render scale of the 360 width; the rb-frames M_TXT_U floor) */
export const M_TXT_U = 38;
export const M_CAP_U = 38;

/* ---------- the mobile stage wrapper (one importer line) ---------- */

/** Phone chrome for the rb-ai scene: the stage svg OWNS the
 *  first-view band (rb-ai-phone-fit); the title is sr-only for
 *  a11y and the DWG tag moved into the teaching panel head
 *  (ACapHead, authored in -mobile-panels — the accepted
 *  rb-fsm FCapHead pattern). */
export function RbAiMobileScene({ labels: L, children }: { labels: RbAiLabels; children: ReactNode }) {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--panel)]">
      <h3 className="sr-only">{L.title}</h3>
      {children}
    </section>
  );
}
