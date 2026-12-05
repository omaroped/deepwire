/*
 * PY-OPERATORS — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13; the P1 walk flagged 39 nodes under 12 px
 * here — the worst py scene — so the phone build is de-densified).
 *
 *   Run: bun tests/ci/py-operators-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyOperatorsMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyOperatorsLabels catalog rides through; the
 *    EN labels carry no Arabic-Indic digits.
 *    (D. THE UN-HIDE is the PARENT's move: py-operators stays
 *    phoneHidden until the parent's vt pass flips meta.yaml — not
 *    asserted here.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_OPERATORS_SCENE_LABELS } from "../../src/components/animations/python/py-operators-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-operators-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-operators-scene-mobile.tsx"), "utf8");
/* the W6-P6.1 barrel: the phone code the split moved verbatim into the
   parts file stays under the SAME authored-at-phone checks (B) and the
   file budget (E) — coverage follows the code, never shrinks */
const mobPartsSrc = readFileSync(join(ROOT, PY, "py-operators-scene-mobile-parts.tsx"), "utf8");
/* FL65-w8b: the census-red steps s1+s3 live in the compact bounded-fit
   steps file (the FL27/w7c pattern) — the same phone laws scan the union */
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-operators-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyOperatorsMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds)
   ============================================================ */

/* PHONE-FIT (s2/s4/s5 compact redraws): the 390×680 canvas retired with
   its last steps — TIGHTER, never weakened: no phone file authors a 680
   Scene, and every phone Scene stays <= 230 u tall (the 184 px stage
   frame at 360 px, ~310 px wide, holds <= 231 u without scrolling) */
{
  const all = [mobSrc, mobPartsSrc, mobStepsSrc];
  const hs = all.flatMap((src) => [...src.matchAll(/w=\{390\} h=\{(\d+)\}/g)].map((m) => Number(m[1])));
  ok("no phone file authors the retired 390×680 canvas", all.every((src) => !src.includes("h={680}")));
  ok(`every phone Scene is a bounded-fit 390×(<=230) canvas (${hs.join(", ")})`, hs.length >= 5 && hs.every((h) => h <= 230));
}
/* FL65-w8b: the census-red s1+s3 ride the compact 390×230 bounded-fit
   redraw (the FL27/w7c pattern) — the whole body fits the band frame */
ok("the census-red steps ride the compact 390×230 bounded-fit redraw (routed)",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyOperatorsArithFit") && mobSrc.includes("PyOperatorsPowerFit"));
for (const [tag, src] of [["mobile", mobSrc], ["mobile-parts", mobPartsSrc], ["mobile-steps", mobStepsSrc]]) {
  const sizes = [...src.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...src.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`[${tag}] every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`[${tag}] every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...src.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...src.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`[${tag}] all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`[${tag}] all ${ys.length} literal y coordinates inside 0..230`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-operators-labels") && !mobSrc.includes('"ar"'));
ok("the mobile-parts file imports no inline catalog either",
  mobPartsSrc.includes("py-operators-labels") && !mobPartsSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_OPERATORS_SCENE_LABELS.en)) {
    ok(`py-operators EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-operators-scene.tsx", sceneSrc],
  ["py-operators-scene-mobile.tsx", mobSrc],
  ["py-operators-scene-mobile-parts.tsx", mobPartsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-operators file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
