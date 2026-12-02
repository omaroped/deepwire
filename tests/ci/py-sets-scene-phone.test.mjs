/*
 * PY-SETS — the PHONE (390) scene laws (D14-py phone lane).
 * Adapted from the py-variables template; sections A/B/C/E only —
 * section D (the un-hide) is owned by the parent commit, not the
 * scene sub-agent.
 *
 *   Run: bun tests/ci/py-sets-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PySetsMobileScene below
 *    640 px — the server and the first client render stay desktop
 *    (the accepted D4l pattern; never a hydration mismatch).
 * B. AUTHORED AT THE PHONE: the mobile steps render compact
 *    390×230 Scenes (S0 phone fit); every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PySetsLabels catalog rides through; the
 *    EN labels carry no Arabic-Indic digits.
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_SETS_SCENE_LABELS } from "../../src/components/animations/python/py-sets-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-sets-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-sets-scene-mobile.tsx"), "utf8");
/* S0 phone fit: the geometry lives in the two compact 390×230 step files */
const fitSrc = ["py-sets-scene-mobile-steps.tsx", "py-sets-scene-mobile-parts.tsx"]
  .map((f) => readFileSync(join(ROOT, PY, f), "utf8")).join("\n");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PySetsMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds)
   ============================================================ */

/* S0 phone fit (the py-dicts FL52 precedent): ALL five steps ride the
   compact 390×230 bounded-fit redraws — the 680 canvas retired (TIGHTER:
   the whole phone surface fits the 240 px stage frame, never weakened) */
ok("the router routes ALL five steps to the compact 390×230 bounded-fit redraws",
  fitSrc.includes("w={390}") && fitSrc.includes("h={230}") && !fitSrc.includes("h={680}")
  && ["PySetsDissolveFit", "PySetsAddDiscardFit", "PySetsUnionFit", "PySetsIntersectionFit", "PySetsRaceFit"]
    .every((n) => mobSrc.includes(n)) && !mobSrc.includes("h={680}"));
ok("the router file is pure routing (no authored geometry)",
  !mobSrc.includes("h={") && !mobSrc.includes("size={"));
{
  const sizes = [...fitSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...fitSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...fitSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...fitSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-sets-labels") && !mobSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_SETS_SCENE_LABELS.en)) {
    ok(`py-sets EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
}

/* ============================================================
   E. file budget
   ============================================================ */

for (const [f, src] of [
  ["py-sets-scene.tsx", sceneSrc],
  ["py-sets-scene-mobile.tsx", mobSrc],
  ["py-sets-scene-mobile-steps.tsx", readFileSync(join(ROOT, PY, "py-sets-scene-mobile-steps.tsx"), "utf8")],
  ["py-sets-scene-mobile-parts.tsx", readFileSync(join(ROOT, PY, "py-sets-scene-mobile-parts.tsx"), "utf8")],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-sets file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
