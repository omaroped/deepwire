"use client";

/* ============================================================
   Py-conditions scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject; authored AT the phone
   width instead.

   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census
   4eccd8e): ALL five steps ride the COMPACT 390x230 bounded-fit
   redraws in py-conditions-scene-mobile-steps.tsx (the FL27/
   w7c pattern, the w8b landed shape) — the 390x680 canvas
   RETIRES with its last step (the s2/s4/s5 tall-canvas debt
   rows were this concept's last outstanding phone rows). The
   compact fits: every authored Lbl/Chip >= 16 u, geometry
   y 48..182 above the DWG plate (186..212), the SAME truth
   re-laid-out; the retired teaching cards ride the narration
   card VERBATIM (quoted in the steps file header). One
   importer: py-conditions-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server and first client render stay desktop).
   ============================================================ */

import type { PyConditionsLabels } from "./py-conditions-labels";
import {
  PyConditionsForkFit, PyConditionsBranchFit, PyConditionsChainFit, PyConditionsNestedFit, PyConditionsTernaryFit,
} from "./py-conditions-scene-mobile-steps";

export function PyConditionsMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyConditionsLabels }) {
  /* FL52-rows-w7c: the compact 390x230 bounded-fit redraws route
     ALL five steps — no 680 canvas remains. */
  if (step === 0) return <PyConditionsForkFit labels={L} />;
  if (step === 1) return <PyConditionsBranchFit labels={L} />;
  if (step === 2) return <PyConditionsChainFit labels={L} />;
  if (step === 3) return <PyConditionsNestedFit labels={L} stepT={stepT} />;
  return <PyConditionsTernaryFit labels={L} />;
}
