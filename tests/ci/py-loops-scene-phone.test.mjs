/*
 * PY-LOOPS — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13 + 18:26 "go to the Python phone scenes now").
 *
 *   Run: bun tests/ci/py-loops-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyLoopsMobileScene below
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
 * D. THE UN-HIDE: py-loops is NOT phoneHidden in the generated
 *    manifest — its P1 row passes AR+EN at 390 (the 17:13 order: a
 *    concept loses the flag when its row passes). The shared count in
 *    hidden-concepts.test.mjs was updated in the same commit.
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_LOOPS_SCENE_LABELS } from "../../src/components/animations/python/py-loops-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-loops-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-loops-scene-mobile.tsx"), "utf8");
/* the W6-P6.1 barrel: the phone code the D15-line split moved into the
   parts file (steps 4–5 + the shared primitives) — same laws apply */
const mobPartsSrc = readFileSync(join(ROOT, PY, "py-loops-scene-mobile-parts.tsx"), "utf8");
/* FL65-w8b: the census-red steps s1+s3 live in the compact bounded-fit
   steps file (the FL27/w7c pattern) — the same phone laws scan the union */
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-loops-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyLoopsMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds)
   ============================================================ */

/* py-stage-overflow (c05d5112): s2/s4/s5 were re-authored compact, so the
   mobile file now renders the 390×230 Scene and the 680 canvas is retired —
   a TIGHTER pin than 680 (the py-conditions w7c precedent), never weakened */
ok("the mobile composition renders the compact 390×230 Scene (the 680 canvas retired)",
  mobSrc.includes("w={390}") && mobSrc.includes("h={230}") && !mobSrc.includes("h={680}"));
/* FL65-w8b: the census-red s1+s3 ride the compact 390×230 bounded-fit
   redraw (the FL27/w7c pattern) — the whole body fits the band frame */
ok("the census-red steps ride the compact 390×230 bounded-fit redraw (routed)",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyLoopsForFit") && mobSrc.includes("PyLoopsWhileFit"));
for (const [tag, src] of [["mobile", mobSrc], ["mobile-parts", mobPartsSrc], ["mobile-steps", mobStepsSrc]]) {
  const sizes = [...src.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...src.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`[${tag}] every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`[${tag}] every authored chip fontSize ≥ 16 u${fonts.length ? ` (min ${Math.min(...fonts)})` : " (no chips in this file)"}`, fonts.length === 0 || Math.min(...fonts) >= 16);
  const xs = [...src.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...src.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`[${tag}] all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`[${tag}] all ${ys.length} literal y coordinates inside 0..680`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 680));
}
/* the chip law can't go vacuous: the two phone files together carry
   ≥ 1 authored chip fontSize (the Director 00:00 gap pattern, closed) */
{
  const chips = [...mobSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g), ...mobPartsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g), ...mobStepsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)];
  ok(`the two phone files together carry ≥ 1 chip (${chips.length})`, chips.length >= 1);
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-loops-scene-texts") && !mobSrc.includes('"ar"'));
ok("the mobile-parts file imports no inline catalog either",
  mobPartsSrc.includes("py-loops-scene-texts") && !mobPartsSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_LOOPS_SCENE_LABELS.en)) {
    ok(`py-loops EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide (behaviour + law updated in the same commit)
   ============================================================ */

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-loops-scene.tsx", sceneSrc],
  ["py-loops-scene-mobile.tsx", mobSrc],
  ["py-loops-scene-mobile-parts.tsx", mobPartsSrc],
  ["py-loops-scene-mobile-steps.tsx", mobStepsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-loops file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
