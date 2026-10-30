"use client";

/* ============================================================
   Py-variables scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject. Authored AT the phone
   width (viewBox 390×680, rendered ≈ 358 px): title, a ≤3-line
   hint lane, the step's geometry in the y 110..430 band, and a
   full-width readout/note card at y 446..636. Nothing under
   16 u (≈ 14.7 px @390 / 13.5 px @360 — the ≥12 px law at BOTH
   widths). One importer: py-variables-scene.tsx
   (useNarrowViewport(640), the SSR-safe D4l pattern — server and
   first client render stay desktop).

   2026-10-30 (ORDERS 06:15): the five step components + their
   shared helpers moved verbatim to py-variables-scene-mobile-
   steps.tsx so this file keeps ≥ 20 lines of headroom under the
   ≤ 400 budget law (it read exactly 400). Same engine, zero
   copied data (TEAM §12): the typed PyVariablesLabels ride
   through; step geometry is imported by reference.
   ============================================================ */

import { Scene, Lbl } from "../shared";
import type { PyVariablesLabels } from "./py-variables-scene-texts";
import { ACC, StepBox, StepAssign, StepReassign, StepBind, StepTry } from "./py-variables-scene-mobile-steps";

export function PyVariablesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyVariablesLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-01 · VARIABLES" accentVar={ACC} w={390} h={680}>
      <Lbl x={195} y={30} size={18} weight={700}>{L.title}</Lbl>
      {step === 0 ? <StepBox labels={L} /> : null}
      {step === 1 ? <StepAssign labels={L} /> : null}
      {step === 2 ? <StepReassign labels={L} /> : null}
      {step === 3 ? <StepBind labels={L} stepT={stepT} /> : null}
      {step === 4 ? <StepTry labels={L} /> : null}
    </Scene>
  );
}
