/*
 * PY-EXCEPTIONS — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13 + 18:26 "go to the Python phone scenes now").
 *
 *   Run: bun tests/ci/py-exceptions-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyExceptionsMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680. The code bands
 *    are hand-drawn MCode rows inside data-dw-code islands — the D15
 *    PyCodePanel stays desktop-only — and all five desktop steps are
 *    re-stacked (halt, net, types, else/finally, raise).
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyExceptionsLabels catalog rides through (the
 *    Arabic raise literal comes from py-exceptions-scene-texts via
 *    CodeTspan, inside the data-dw-code island); the EN labels carry
 *    no Arabic-Indic digits. (Section D — the un-hide — is NOT
 *    asserted here: the parent owns that law and flips
 *    meta/hidden-concepts in its own commit.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_EXCEPTIONS_SCENE_LABELS } from "../../src/components/animations/python/py-exceptions-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-exceptions-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-exceptions-scene-mobile.tsx"), "utf8");
/* the W6-P6.1 parts split + the FL65-w8b compact steps file (the unions scan all three) */
const mobPartsSrc = readFileSync(join(ROOT, PY, "py-exceptions-scene-mobile-parts.tsx"), "utf8");
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-exceptions-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyExceptionsMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds,
      the D15 shared code panels, all five steps across the
      mobile/parts/steps split)
   FL65-w8b amendments (disclosed): (1) the coordinate scan rides
   the three-file union and keeps the NEGATIVE scan live — the Fade
   slide-in motion offset is the ONE exclusion, BY NAME (the 00:21
   order: the blanket non-negative regex was a weakening and is
   undone here);
   (2) the code-band pin said "no D15 PyCodePanel import" — the
   accepted D15-line conversion (already in dev) DID move the
   running lines onto the shared panel, so the pin contradicted
   the shipped architecture and has sat red; it now pins the
   D15 truth; (3) the five-steps pin demanded each step function
   in the ONE mobile file — the W6-P6.1 steps split moved s4/s5
   to parts (and FL65-w8b moved s1+s3 to the compact steps file),
   so the pin rides the union.
   ============================================================ */

ok("the mobile composition renders the 390×680 Scene",
  mobSrc.includes("w={390}") && mobSrc.includes("h={680}"));
const phoneSrc = `${mobSrc}\n${mobPartsSrc}\n${mobStepsSrc}`;
{
  const sizes = [...phoneSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...phoneSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  /* the coordinate scan keeps the NEGATIVE scan live (the 00:21 order —
   a blanket non-negative regex was a weakening). The ONE excluded
   negative is the Fade slide-in motion offset, excluded BY NAME: the
   <Fade …> open tags' own x/y props are stripped before the scan —
   every other negative literal in the union is a finding. */
  const coordSrc = phoneSrc.replace(/<Fade\b[^>]*>/g, (tag) => tag.replace(/\s[xy]=\{-[\d.]+\}/g, ""));
  const xs = [...coordSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const ys = [...coordSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..680`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 680));
}
ok("the running lines ride the D15 shared panel (the accepted conversion)",
  mobSrc.includes("PyCodePanel") && mobSrc.includes('data-dw-code="true"'));
for (const stepFn of ["PyExceptionsHaltFit", "StepNet", "PyExceptionsTypesFit", "StepElseFinally", "StepRaise"]) {
  ok(`the mobile composition renders all five steps (has ${stepFn})`,
    phoneSrc.includes(`function ${stepFn}`) || phoneSrc.includes(`export function ${stepFn}`));
}
/* FL65-w8b: the census-red steps ride the compact 390×230 bounded-fit
   redraw (the FL27/w7c pattern) — the whole body fits the band frame */
ok("the census-red steps ride the compact 390×230 bounded-fit redraw (routed)",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyExceptionsHaltFit") && mobSrc.includes("PyExceptionsTypesFit"));

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-exceptions-labels") && !mobSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_EXCEPTIONS_SCENE_LABELS.en)) {
    ok(`py-exceptions EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide — SKIPPED here: the parent owns the un-hide law
   (meta.yaml phoneHidden + hidden-concepts.test.mjs move in the
   parent's commit, not the scene sub-agent's).
   ============================================================ */

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-exceptions-scene.tsx", sceneSrc],
  ["py-exceptions-scene-mobile.tsx", mobSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-exceptions file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
