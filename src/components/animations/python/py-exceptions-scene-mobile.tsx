"use client";

/* ============================================================
   Py-exceptions scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject; authored AT the phone
   width instead.

   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census
   4eccd8e): ALL five steps ride the COMPACT 390x230 bounded-fit
   redraws in py-exceptions-scene-mobile-steps.tsx (the FL27/w7c
   pattern, the w8b landed shape) — the 390x680 canvas RETIRES
   with its last step, and the parts barrel
   (py-exceptions-scene-mobile-parts.tsx) is DELETED with its last
   importer. Disclosed retires, each riding the narration VERBATIM
   (content py-exceptions.ts): s2 — the MCard (theNet · except /
   n = 0 / programContinues): the net's catch IS the stage's
   caught chip + the fresh n row («ويتابع البرنامج بـ n تساوي 0»);
   s4 — the try MBlock + the finally rail + the convergence dots +
   the MCard: the blocks' code IS the panel's rows, both lanes'
   arrows stay, the bar rests on finally («فكانت النتيجة else,
   finally, except, finally» + «تعمل في الحالتين»); s5 — the age
   table (the -5 IS the call card's argument), the raiseChip (the
   bar + the flash mark the deliberate raise row), the handler
   side-label (the card carries ValueError + the message) and the
   MCard («بثٌّ عمدًا لمن يعلو في سلسلة النداء» = X3). One
   importer: py-exceptions-scene.tsx (useNarrowViewport(640),
   SSR-safe D4l — server and first client render stay desktop).
   ============================================================ */

import type { PyExceptionsLabels } from "./py-exceptions-labels";
import {
  PyExceptionsHaltFit, PyExceptionsNetFit, PyExceptionsTypesFit, PyExceptionsLanesFit, PyExceptionsRaiseFit,
} from "./py-exceptions-scene-mobile-steps";

export function PyExceptionsMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyExceptionsLabels }) {
  /* FL52-rows-w7c: the compact 390x230 bounded-fit redraws route
     ALL five steps — no 680 canvas remains. */
  if (step === 0) return <PyExceptionsHaltFit labels={L} />;
  if (step === 1) return <PyExceptionsNetFit labels={L} stepT={stepT} />;
  if (step === 2) return <PyExceptionsTypesFit labels={L} />;
  if (step === 3) return <PyExceptionsLanesFit labels={L} />;
  return <PyExceptionsRaiseFit labels={L} />;
}
