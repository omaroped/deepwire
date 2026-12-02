"use client";

/* ============================================================
   Py-functions scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11/17:13). Below 640 px the 960×540 stage scaled
   the labels to ~4.6 px — the P1 reject (py-functions' worst
   node: the docFace line «واجهة الدالة أمام العالم» at ~4.3 u).
   Authored AT the phone width as a COMPACT bounded-fit canvas
   (viewBox 390×230, rendered ≈ 200 px tall at 390 — inside the
   240/184 px phone stage frames, the py-dicts FL52 pattern; the old
   390×680 canvas cut the machine off below the code): a ≤2-line
   hint lane, the step's code + variables + machine story in
   y 50..182 above the DWG plate. Nothing under 16 u (≥ 12 px at
   390 AND 360). Same truth, zero
   copied data (TEAM §12): the desktop steps re-stacked, the
   SAME typed labels ride through (PyFunctionsLabels) + the
   verbatim Arabic code constants (py-functions-scene-texts);
   code lines stay LTR islands (Q3.5). The 5 desktop beats:
   def builds the named machine IDLE → the call flies the
   argument chip into the funnel and a fresh frame pops open →
   return throws the result ribbon to the call-site dock
   (stepT-driven) → a default fills the missing-argument gap
   and locals die with the frame → the docstring + the help()
   lens. Importer: py-functions-scene.tsx (useNarrowViewport(640),
   the SSR-safe D4l pattern — server and first client render
   stay desktop).

   D15-line (FINISH-LINE 20, round 12): the shared PyCodePanel
   (bar on the running statement) + PyVarsTable ride every step
   at the py-dicts/py-sets phone idiom; the step components and
   the shared primitives live in py-functions-scene-mobile-parts
   (the ≤400-line split — this file was AT the cap).
   ============================================================ */

import React from "react";
import { Scene, Lbl } from "../shared";
import type { PyFunctionsLabels } from "./py-functions-labels";
import { ACC } from "./py-functions-kit";
import { StepDef, StepCall, StepReturn, StepScope, StepDoc } from "./py-functions-scene-mobile-parts";

export function PyFunctionsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyFunctionsLabels;
}) {
  return (
    <Scene title={L.title} dwg="DWG PY-06 · FUNCTIONS" accentVar={ACC} w={390} h={230}>
      {step === 0 ? <StepDef labels={L} /> : null}
      {step === 1 ? <StepCall labels={L} /> : null}
      {step === 2 ? <StepReturn labels={L} stepT={stepT} /> : null}
      {step === 3 ? <StepScope labels={L} /> : null}
      {step === 4 ? <StepDoc labels={L} /> : null}
    </Scene>
  );
}
