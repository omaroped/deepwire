/*
 * PY-LIBRARIES — the PHONE (390) scene laws (D14-py phone lane,
 * order 17-e).
 *
 *   Run: bun tests/ci/py-libraries-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyLibrariesMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    390×680 Scene; every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyLibrariesLabels catalog rides through (the
 *    code rows are the desktop's own Latin tokens, inside data-dw-code
 *    islands); the EN labels carry no Arabic-Indic digits.
 *    (Section D — the un-hide — is NOT asserted here: the parent owns
 *    that law and flips meta/hidden-concepts in its own commit.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_LIBRARIES_SCENE_LABELS } from "../../src/components/animations/python/py-libraries-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-libraries-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-libraries-scene-mobile.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyLibrariesMobileScene"));

/* ============================================================
   B. authored at the phone — Director 05:59 (the 09ccbb0d
   reject): the compact bounded canvases own EVERY step now, so
   this row reads the steps file (the s1-stage law's bounded-fit
   idiom extended to the whole set); the 390×680 canvas retired
   (the bounded frame showed only its top ~240 px). The ≥16 u
   floors and the 0..390 x 0..230 bounds scan the compact set.
   ============================================================ */

const stepsSrc = readFileSync(join(ROOT, PY, "py-libraries-scene-mobile-steps.tsx"), "utf8");

ok("the mobile composition rides the compact bounded canvases (the 680 canvas retires)",
  mobSrc.includes("PyLibrariesCompactStepsScene") && stepsSrc.includes("w={390}") && stepsSrc.includes("h={230}"));
{
  const sizes = [...stepsSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...stepsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...stepsSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...stepsSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230 (the whole body fits the bounded frame)`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-libraries-labels") && !mobSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_LIBRARIES_SCENE_LABELS.en)) {
    ok(`py-libraries EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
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
  ["py-libraries-scene.tsx", sceneSrc],
  ["py-libraries-scene-mobile.tsx", mobSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-libraries file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
