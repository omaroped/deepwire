"use client";

/* ============================================================
   Py-types scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject; authored AT the phone
   width instead.

   FL52-w7c REDRAW (2026-11-02, Director IM 04:40 "portrait
   concept 2/26 (py-types)" + 05:58): the old 390×680 canvas
   rendered ≈ 540 px inside a bounded stage frame of ≈ 184 px
   @360 / 240 px @390 — the drawing scrolled INSIDE the frame
   (the d18-fit law's debtTallComp rows). RE-AUTHORED AT 390×230
   (rendered ≈ 182 px @360 / 200 px @390 — fits WHOLE, no
   internal scroll, no shrink): the in-svg title row is gone
   (the overlay chrome titles the lesson; the DWG plate stays at
   the bottom via BlueprintFrame at y 186..212) and the step
   geometry lives in py-types-scene-mobile-steps.tsx, redrawn
   into y 28..182 with the Q3.5 code readouts in the code row
   band y 64..112. Every authored Lbl size and Chip fontSize is
   still ≥ 16 u (≈ 13.5 px @360 — the ≥ 12 px law at BOTH
   widths). Same truths, zero copied data (TEAM §12): the typed
   PyTypesLabels ride through; step geometry is imported by
   reference (the 06:15 split pattern). One importer:
   py-types-scene.tsx (useNarrowViewport(640), the SSR-safe
   D4l pattern — server and first client render stay desktop).
   ============================================================ */

import { Scene } from "../shared";
import type { PyTypesLabels } from "./py-types-labels";
import { ACC, StepBadge, StepInt, StepFloat, StepStr, StepDynamic } from "./py-types-scene-mobile-steps";

export function PyTypesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyTypesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-02 · TYPES" accentVar={ACC} w={390} h={230}>
      {step === 0 ? <StepBadge labels={L} /> : null}
      {step === 1 ? <StepInt labels={L} /> : null}
      {step === 2 ? <StepFloat labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepStr labels={L} /> : null}
      {step === 4 ? <StepDynamic labels={L} /> : null}
    </Scene>
  );
}
