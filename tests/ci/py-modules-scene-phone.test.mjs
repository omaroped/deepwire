/*
 * PY-MODULES — the PHONE (390) scene laws (D14-py phone lane, task 17-b).
 *
 *   Run: bun tests/ci/py-modules-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyModulesMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyModulesLabels catalog rides through (the
 *    Arabic literals X1/X4 come from py-modules-scene-texts, inside
 *    data-dw-code islands); the EN labels carry no Arabic-Indic digits.
 *    (Section D — the un-hide — is NOT asserted here: the parent owns
 *    that law and flips meta/hidden-concepts in its own commit.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_MODULES_SCENE_LABELS } from "../../src/components/animations/python/py-modules-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-modules-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-modules-scene-mobile.tsx"), "utf8");
/* FL65-w8b: the census-red steps s1+s3 live in the compact bounded-fit
   steps file (the FL27/w7c pattern) — the text-floor laws scan the union */
const mobStepsSrc = readFileSync(join(ROOT, PY, "py-modules-scene-mobile-steps.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyModulesMobileScene"));

/* ============================================================
   B. authored at the phone (390×230, ≥16 u, coords in bounds)
   ============================================================ */

/* PHONE-FIT: ALL five steps ride the compact 390×230 bounded-fit
   redraws — the 680 canvas retired with its last steps (TIGHTER: the
   whole phone surface now fits the 240 px band frame, never weakened) */
ok("the mobile composition renders the compact 390×230 Scene and no 680 canvas remains",
  mobSrc.includes("w={390}") && mobSrc.includes("h={230}") && !mobSrc.includes("h={680}") && !mobStepsSrc.includes("h={680}"));
/* FL65-w8b: the census-red s1+s3 ride the compact 390×230 bounded-fit
   redraw (the FL27/w7c pattern) — the whole body fits the band frame */
ok("the census-red steps ride the compact 390×230 bounded-fit redraw (routed)",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyModulesFileFit") && mobSrc.includes("PyModulesFromFit"));
{
  const phoneSrc = `${mobSrc}\n${mobStepsSrc}`;
  const sizes = [...phoneSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...phoneSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...phoneSrc.matchAll(/(?:^|[^.\w])x=\{(\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...phoneSrc.matchAll(/(?:^|[^.\w])y=\{(\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-modules-labels") && !mobSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_MODULES_SCENE_LABELS.en)) {
    ok(`py-modules EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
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
  ["py-modules-scene.tsx", sceneSrc],
  ["py-modules-scene-mobile.tsx", mobSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-modules file ${f} ≤ 400 lines (${n})`, n <= 400);
}

/* R7 (the 12:07-door defect, w1): the s4 opening door's flap must be GONE at
   rest — it swung over run_tests() and the comment row (vt-blind rect-over-
   text). The swing ends at opacity 0, never a residual strip (red before:
   the flap kept scaleX 0.08 with no fade). */
{
  const flap = mobSrc.match(/<motion\.g initial=\{\{ scaleX: 1[^/]*?MFlap/s);
  ok("py-modules s4: the door flap's swing ends at opacity 0 (no residual strip over the rows)",
    flap !== null && /opacity: \[1, 1, 0\]/.test(flap[0]));
}

process.exit(failures() === 0 ? 0 : 1);
