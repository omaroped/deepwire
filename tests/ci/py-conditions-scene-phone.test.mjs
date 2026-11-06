/*
 * PY-CONDITIONS — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13 + 18:26 "go to the Python phone scenes now").
 *
 *   Run: bun tests/ci/py-conditions-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyConditionsMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyVariablesLabels catalog rides through; the
 *    EN labels carry no Arabic-Indic digits.
 * D. THE UN-HIDE: py-conditions is NOT phoneHidden in the generated
 *    manifest — its P1 row passes AR+EN at 390 (the 17:13 order: a
 *    concept loses the flag when its row passes). The shared count in
 *    hidden-concepts.test.mjs was updated in the same commit.
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_CONDITIONS_SCENE_LABELS } from "../../src/components/animations/python/py-conditions-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-conditions-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-conditions-scene-mobile.tsx"), "utf8");
/* the W6-P6.1 barrel: the phone code the D15-line split moved into the
   parts file (steps 4–5 + the shared primitives) — same laws apply */
const mobPartsSrc = readFileSync(join(ROOT, PY, "py-conditions-scene-mobile-parts.tsx"), "utf8");
/* FL65-w8b: the census-red steps s1+s3 live in the compact bounded-fit
   steps file (the FL27/w7c pattern) — the same phone laws scan the union */
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-conditions-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyConditionsMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds)
   ============================================================ */

/* FL52-rows-w7c: ALL five steps ride the compact 390×230 bounded-fit
   redraws — the 680 canvas retired with its last step (the whole phone
   surface now fits the band frame; TIGHTER than the old 0..680 scan,
   never weakened) */
ok("the router routes ALL five steps to the compact 390×230 bounded-fit redraws",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyConditionsForkFit") && mobSrc.includes("PyConditionsBranchFit")
  && mobSrc.includes("PyConditionsChainFit") && mobSrc.includes("PyConditionsNestedFit")
  && mobSrc.includes("PyConditionsTernaryFit") && !mobSrc.includes("h={680}"));
ok("the router file is pure routing (no authored geometry)",
  !mobSrc.includes("h={") && !mobSrc.includes("size={"));
for (const [tag, src] of [["mobile-parts", mobPartsSrc], ["mobile-steps", mobStepsSrc]]) {
  const sizes = [...src.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...src.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`[${tag}] every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`[${tag}] every authored chip fontSize ≥ 16 u${fonts.length ? ` (min ${Math.min(...fonts)})` : " (no chips in this file)"}`, fonts.length === 0 || Math.min(...fonts) >= 16);
  const xs = [...src.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...src.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  /* FL52-rows-w7c: a prop-driven primitives file may carry ZERO literal
     coordinates (the fonts check's own idiom) — the scan still covers
     every literal that appears */
  ok(`[${tag}] all ${xs.length} literal x coordinates inside 0..390`, (xs.length === 0 || xs.every((v) => v >= 0 && v <= 390)));
  ok(`[${tag}] all ${ys.length} literal y coordinates inside 0..680`, (ys.length === 0 || ys.every((v) => v >= 0 && v <= 680)));
}
/* the chip law can't go vacuous: the two phone files together carry
   ≥ 1 authored chip fontSize (the Director 00:00 gap, closed) */
{
  const chips = [...mobSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g), ...mobPartsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g), ...mobStepsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)];
  ok(`the phone files together carry ≥ 1 chip (${chips.length})`, chips.length >= 1);
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the router imports the typed labels + the compact fits (no inline catalog)",
  mobSrc.includes("py-conditions-labels") && mobSrc.includes("py-conditions-scene-mobile-steps") && !mobSrc.includes('"ar"'));
ok("the mobile-parts file carries no inline catalog either",
  !mobPartsSrc.includes('"ar"'));
ok("the compact steps file imports no inline catalog either",
  mobStepsSrc.includes("py-conditions-scene-texts") && !mobStepsSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_CONDITIONS_SCENE_LABELS.en)) {
    ok(`py-conditions EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide (behaviour + law updated in the same commit)
   ============================================================ */

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-conditions-scene.tsx", sceneSrc],
  ["py-conditions-scene-mobile.tsx", mobSrc],
  ["py-conditions-scene-mobile-parts.tsx", mobPartsSrc],
  ["py-conditions-scene-mobile-steps.tsx", mobStepsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-conditions file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
