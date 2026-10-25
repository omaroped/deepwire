/* ============================================================
   CAMERA-HINTS LAW (D18, ORDERS 10:13 item #1): the stage pan
   hint is desktop prose — "Right-drag to pan · mouse wheel to
   zoom" means nothing on a touch screen, and at 390 the tutor
   FAB covers it. The law: EVERY pan-hint render site in
   camera-stage.tsx sits behind a !coarsePointer guard — a coarse
   pointer (phone, tablet) gets NO pan hint; fine pointers keep
   the (correct) desktop wording, narrow or wide.
   The coarse decision itself comes from useCoarsePointer()
   (matchMedia "(pointer: coarse)", live + change-listened).
   ============================================================ */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };
const lawEq = (name, got, want) => { total++; return strictEq(name, got, want); };

const stageSrc = readFileSync(join(HERE, "../../src/components/concept/camera-stage.tsx"), "utf8");
const hooksSrc = readFileSync(join(HERE, "../../src/components/concept/camera-stage-hooks.ts"), "utf8");

/* 1. the floating pan-hint site is guarded by !phone && !coarsePointer */
law("the floating pan-hint renders only behind !phone && !coarsePointer (D18: no desktop pan prose on touch)",
  stageSrc.includes("!phone && !coarsePointer ? ("));

/* 2. the docked pan-hint site (the phone dock row) is guarded by !coarsePointer */
law("the docked pan-hint renders only behind !coarsePointer (the FAB-covered dock row)",
  /\{\!coarsePointer \? \(\s*\n\s*<HintChip key=\{`pan-/.test(stageSrc));

/* 3. count: exactly TWO pan-hint render sites, BOTH guarded — no
   unguarded panHint HintChip anywhere (for each site, the code within
   120 chars BEFORE it must carry the !coarsePointer guard) */
const panSites = [...stageSrc.matchAll(/<HintChip[^>]*text=\{panHint\}/g)];
const unguarded = panSites.filter((m) => !stageSrc.slice(Math.max(0, m.index - 120), m.index).includes("!coarsePointer"));
lawEq(`every pan-hint render site is coarse-guarded (${panSites.length - unguarded.length}/${panSites.length})`,
  unguarded.length, 0);
law("there ARE pan-hint sites to guard (the law is not vacuous)", panSites.length >= 2);

/* 4. the coarse decision: matchMedia("(pointer: coarse)") with a live change listener */
law("useCoarsePointer reads matchMedia(\"(pointer: coarse)\") and listens for changes",
  hooksSrc.includes('window.matchMedia("(pointer: coarse)")') && hooksSrc.includes('.addEventListener?.("change", update)'));

/* 5. both catalog wordings stay (fine-pointer narrow windows keep the
   desktop prose; the touch wording remains for a future swap) */
const enSrc = readFileSync(join(HERE, "../../src/lib/i18n/catalog/en.ts"), "utf8");
const arSrc = readFileSync(join(HERE, "../../src/lib/i18n/catalog/ar.ts"), "utf8");
for (const [lang, src] of [["en", enSrc], ["ar", arSrc]]) {
  for (const key of ["hintPan", "hintPanTouch"]) {
    law(`${lang} catalog keeps a non-empty ${key} string`,
      new RegExp(`${key}:\\s*"[^"]{4,}"`).test(src));
  }
}

/* ---------- the verdict ---------- */
const fails = failures();
console.log(fails === 0 ? `${total} assertions green` : `${total} assertions, ${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
