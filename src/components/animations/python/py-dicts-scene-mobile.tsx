"use client";

/* ============================================================
   Py-dicts scene — MOBILE composition (D14-py phone lane,
   ORDERS 17:11). Below 640 px the 960×540 stage scaled the
   labels to ~4.6 px — the P1 reject; authored AT the phone
   width instead.

   FL52-rows-w7c (Director IM 02:59, the w3e allsteps census
   4eccd8e): ALL five steps ride the COMPACT 390x230 bounded-fit
   redraws in py-dicts-scene-mobile-steps.tsx (the FL27/w7c
   pattern, the w8b landed shape) — the 390x680 canvas RETIRES
   with its last step, and the parts barrel
   (py-dicts-scene-mobile-parts.tsx) is DELETED with its last
   importer (the 680 step bodies StepJump/StepOrder/
   StepComprehension + MDrawer/MMissing/MKeyChip/MCard/Hint retired
   with it). Disclosed retires, each riding the narration VERBATIM
   (content py-dicts.ts): s2 — the dict-side cold drawers + the
   MCard (directJump/hashJump): the dict half IS the ONE-probe
   jump, the chip flies from the code row to the fresh binding row
   («القاموس يقفز إلى القيمة مباشرة من مفتاحها» + «دون مسح الأدراج
   واحدًا واحدًا»); s4 — the drawer layer + slots + per-pair
   stamps: the growing user row IS the ordered state, and
   print(user)'s ordered rows ride the narration («ويطبع
   print(user) القاموس كله بالترتيب نفسه»); s5 — the MCard + the
   ambient Aura: the result {1: 1, 2: 4, 3: 9} IS the fresh table
   row («فهم القاموس يبني قاموسًا جديدًا في سطر واحد»). One
   importer:
   py-dicts-scene.tsx (useNarrowViewport(640), SSR-safe D4l —
   server and first client render stay desktop).
   ============================================================ */

import type { PyDictsLabels } from "./py-dicts-labels";
import {
  PyDictsCabinetFit, PyDictsJumpFit, PyDictsGetFit, PyDictsOrderFit, PyDictsComprehensionFit,
} from "./py-dicts-scene-mobile-steps";

export function PyDictsMobileScene({ step, stepT = 0, labels: L }: { step: number; stepT: number; labels: PyDictsLabels }) {
  /* FL52-rows-w7c: the compact 390x230 bounded-fit redraws route
     ALL five steps — no 680 canvas remains. */
  if (step === 0) return <PyDictsCabinetFit labels={L} />;
  if (step === 1) return <PyDictsJumpFit labels={L} />;
  if (step === 2) return <PyDictsGetFit labels={L} />;
  if (step === 3) return <PyDictsOrderFit labels={L} stepT={stepT} />;
  return <PyDictsComprehensionFit labels={L} />;
}
