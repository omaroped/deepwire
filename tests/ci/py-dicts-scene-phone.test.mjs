/*
 * PY-DICTS — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13 + 18:26 "go to the Python phone scenes now").
 *
 *   Run: bun tests/ci/py-dicts-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyDictsMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyDictsLabels catalog + the Arabic literals
 *    (py-dicts-scene-texts) ride through by reference; the EN labels
 *    carry no Arabic-Indic digits.
 *    (Section D — the un-hide — is deliberately ABSENT here: the
 *    parent owns that law in hidden-concepts.test.mjs when py-dicts
 *    is un-hidden; this file must stay green before and after.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_DICTS_SCENE_LABELS } from "../../src/components/animations/python/py-dicts-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-dicts-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-dicts-scene-mobile.tsx"), "utf8");
/* FL52-rows-w7c: the compact steps file — this read also REPAIRS the
   born-broken ReferenceError (the FL65 amendment referenced mobStepsSrc
   without defining it: the wired law crashed at its first ok() call) */
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-dicts-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyDictsMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds)
   ============================================================ */

/* FL52-rows-w7c: ALL five steps ride the compact 390×230 bounded-fit
   redraws — the 680 canvas retired with its last step (TIGHTER: the
   whole phone surface now fits the band frame, never weakened) */
ok("the router routes ALL five steps to the compact 390×230 bounded-fit redraws",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyDictsCabinetFit") && mobSrc.includes("PyDictsJumpFit")
  && mobSrc.includes("PyDictsGetFit") && mobSrc.includes("PyDictsOrderFit")
  && mobSrc.includes("PyDictsComprehensionFit") && !mobSrc.includes("h={680}"));
ok("the router file is pure routing (no authored geometry)",
  !mobSrc.includes("h={") && !mobSrc.includes("size={"));
{
  const sizes = [...mobStepsSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobStepsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...mobStepsSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobStepsSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-dicts-labels") && !mobSrc.includes('"ar"'));
ok("the compact steps file rides the Arabic literals by reference (scene texts)",
  mobStepsSrc.includes("py-dicts-scene-texts"));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_DICTS_SCENE_LABELS.en)) {
    ok(`py-dicts EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide — SKIP: the parent owns it (hidden-concepts
      law lands with the un-hide commit, not with the scene).
   ============================================================ */

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-dicts-scene.tsx", sceneSrc],
  ["py-dicts-scene-mobile.tsx", mobSrc],
  ["py-dicts-scene-mobile-steps.tsx", mobStepsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-dicts file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
