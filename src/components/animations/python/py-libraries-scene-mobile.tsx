"use client";

/* ============================================================
   Py-libraries scene — MOBILE composition (D14-py phone lane,
   order 17-e). Director 05:59 (the 09ccbb0d reject): EVERY step
   now rides the compact bounded 390x230 canvases in
   py-libraries-scene-mobile-steps.tsx — the s1-stage law's
   bounded-fit idiom extended to the whole set — because the
   phone's bounded .dw-stage-frame only shows ~240 px of any svg
   and the 390x680 canvas clipped everything below the fold.
   The 680 composition retires entirely; the same typed labels
   (PyLibrariesLabels) ride through; the D15-line census rows
   (the shared PyCodePanel + PyVarsTable per step) keep their
   oracle numbers; nothing shrinks below 16 u, nothing hides.
   ============================================================ */
import React from "react";
import type { PyLibrariesLabels } from "./py-libraries-labels";
import { PyLibrariesMobileStepsScene, PyLibrariesCompactStepsScene } from "./py-libraries-scene-mobile-steps";

export function PyLibrariesMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PyLibrariesLabels;
}) {
  return step === 0 ? <PyLibrariesMobileStepsScene labels={L} stepT={stepT} /> : (
    <PyLibrariesCompactStepsScene labels={L} step={step} />
  );
}
