"use client";

/* ============================================================
   Py-variables scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width: title, a ≤3-line hint lane, the step's geometry in the
   y 110..430 band, and a full-width readout/note card at y
   446..636. Nothing under 16 u (≈ 14.7 px @390 / 13.5 px @360 —
   the ≥12 px law at BOTH widths). One importer:
   py-variables-scene.tsx (useNarrowViewport(640), the SSR-safe
   D4l pattern — server and first client render stay desktop).

   FL52-w7c REDRAW (2026-11-01, Director IM 22:00): the 680 u
   canvas rendered ≈ 540 px inside a bounded stage frame of
   ≈ 184 px @360 / 240 px @390 — the drawing scrolled INSIDE the
   frame (the d18-fit law's debtTallComp rows). RE-AUTHORED AT
   390×230 (rendered ≈ 182 px @360 / 200 px @390 — fits WHOLE,
   no internal scroll, no shrink): the in-svg title row is gone
   (the overlay chrome titles the lesson; the DWG plate stays at
   the bottom via BlueprintFrame) and the step geometry lives in
   py-variables-scene-mobile-steps.tsx, redrawn into y 28..182.
   Every authored Lbl size and Chip fontSize is still ≥ 16 u
   (≈ 13.5 px @360 — the ≥12 px law at BOTH widths) and the
   44 px stepper floor holds. The phone law scans BOTH files and
   now pins h={230} with y coords inside 0..230 (TIGHTER than
   the old 0..680 bound — never weakened).

   2026-10-30 (ORDERS 06:15) history: the five step components +
   shared helpers moved verbatim to py-variables-scene-mobile-
   steps.tsx for the ≤ 400 budget law headroom. Same engine,
   zero copied data (TEAM §12): the typed PyVariablesLabels ride
   through; step geometry is imported by reference.
   ============================================================ */

import { Scene } from "../shared";
import type { PyVariablesLabels } from "./py-variables-scene-texts";
import { ACC, StepBox, StepAssign, StepReassign, StepBind, StepTry } from "./py-variables-scene-mobile-steps";

export function PyVariablesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyVariablesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-01 · VARIABLES" accentVar={ACC} w={390} h={230}>
      {step === 0 ? <StepBox labels={L} /> : null}
      {step === 1 ? <StepAssign labels={L} /> : null}
      {step === 2 ? <StepReassign labels={L} /> : null}
      {step === 3 ? <StepBind labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTry labels={L} /> : null}
    </Scene>
  );
}
