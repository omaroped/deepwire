"use client";

/* ============================================================
   Py-sets scene — MOBILE composition (D14-py phone lane).
   Below 640 px the 960×540 stage scaled the labels to ~4.6 px —
   the P1 reject; authored AT the phone width instead.

   S0 phone fit (the py-dicts FL52 pattern): the 390×680 canvas
   rendered ~600 px tall inside the 240 px stage frame on a 390
   phone — the set ellipse, the venn seats and the race verdicts
   were cut off below the frame. ALL five steps now ride COMPACT
   390×230 bounded-fit redraws (py-sets-scene-mobile-steps.tsx
   s1/s2, py-sets-scene-mobile-parts.tsx s3–s5): the hint lane,
   the running code line (PyCodePanel, bar on it) and the §8
   variables table stay on stage, the geometry sits beside the
   table above the DWG plate (top 186). No 680 canvas remains.

   Disclosed retires (the narration card below the stage carries
   the teaching VERBATIM, the py-dicts precedent): s1 the
   duplicatesDissolve chip (the hint opens with it), walkIn and
   uniqueVerdict (the 1-row table shows the three survivors); s2
   the my_set tag (the table names it), slotGlows, memberChip,
   emptiesQuiet, safeDelete and the two «in» membership rows
   (the s5 race teaches membership); s3/s4 bothCircles/sharedOnly + unionFlood/dimsOut (the tint and the dimming
   still play); s5 the True chip (the table carries in_set =
   True), instantJump and raceResult/hashTable (the hint names
   the hash table). One importer: py-sets-scene.tsx
   (useNarrowViewport(640), SSR-safe D4l).
   ============================================================ */

import type { PySetsLabels } from "./py-sets-labels";
import { PySetsDissolveFit, PySetsAddDiscardFit } from "./py-sets-scene-mobile-steps";
import { PySetsUnionFit, PySetsIntersectionFit, PySetsRaceFit } from "./py-sets-scene-mobile-parts";

export function PySetsMobileScene({ step, stepT = 0, labels: L }: {
  step: number; stepT: number; labels: PySetsLabels;
}) {
  if (step === 0) return <PySetsDissolveFit labels={L} />;
  if (step === 1) return <PySetsAddDiscardFit labels={L} />;
  if (step === 2) return <PySetsUnionFit labels={L} />;
  if (step === 3) return <PySetsIntersectionFit labels={L} />;
  return <PySetsRaceFit labels={L} stepT={stepT} />;
}
