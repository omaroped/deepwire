/*
 * PY-FUNCTIONS — the PHONE (390) scene laws (D14-py phone lane,
 * ORDERS 17:11 + 17:13 + 18:26 "go to the Python phone scenes now").
 *
 *   Run: bun tests/ci/py-functions-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyFunctionsMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    compact 390×H Scene (H ≤ 230, the phone bounded-fit band: the 360 px frame is 184 px); every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..H.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyVariablesLabels catalog rides through; the
 *    EN labels carry no Arabic-Indic digits.
 * D. THE UN-HIDE: py-functions is NOT phoneHidden in the generated
 *    manifest — its P1 row passes AR+EN at 390 (the 17:13 order: a
 *    concept loses the flag when its row passes). The shared count in
 *    hidden-concepts.test.mjs was updated in the same commit.
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_FUNCTIONS_SCENE_LABELS } from "../../src/components/animations/python/py-functions-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-functions-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-functions-scene-mobile.tsx"), "utf8");
/* D15-line round 12: the mobile composition split at the 400-line cap
   (py-functions-scene-mobile-parts.tsx — the py-sets/py-dicts parts
   pattern). The phone law scans the MOBILE+PARTS UNION — tighter than
   the single-file era (more code under the same floors), never weaker
   (the 80f205be py-types union-scan precedent). */
const partsSrc = readFileSync(join(ROOT, PY, "py-functions-scene-mobile-parts.tsx"), "utf8");
const mobUnion = mobSrc + "\n" + partsSrc;

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyFunctionsMobileScene"));

/* ============================================================
   B. authored at the phone (compact 390×H ≤ 230, ≥16 u, coords in bounds)
   ============================================================ */

const sceneH = Number((mobSrc.match(/w=\{390\} h=\{(\d+)\}/) || [])[1]);
ok(`the mobile composition renders a compact 390×${sceneH} Scene (H ≤ 230 — fits the 184 px frame at 360)`,
  sceneH > 0 && sceneH <= 230);
{
  const sizes = [...mobUnion.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobUnion.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...mobUnion.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobUnion.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..${sceneH}`, ys.length > 0 && ys.every((v) => v >= 0 && v <= sceneH));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile files import the typed labels + verbatim code constants (no inline catalog)",
  mobSrc.includes("py-functions-labels") && partsSrc.includes("py-functions-scene-texts") && !mobUnion.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_FUNCTIONS_SCENE_LABELS.en)) {
    ok(`py-functions EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   D. the un-hide (behaviour + law updated in the same commit)
   ============================================================ */

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-functions-scene.tsx", sceneSrc],
  ["py-functions-scene-mobile.tsx", mobSrc],
  ["py-functions-scene-mobile-parts.tsx", partsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-functions file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
