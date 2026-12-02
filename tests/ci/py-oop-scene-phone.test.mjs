/*
 * PY-OOP — the PHONE (390) scene laws (D14-py phone lane, order 17-a).
 *
 *   Run: bun tests/ci/py-oop-scene-phone.test.mjs
 *
 * A. THE SSR-SAFE NARROW BRANCH: the desktop scene owns
 *    useNarrowViewport(640) and renders PyOopMobileScene below
 *    640 px — the server and the first client render stay desktop (the
 *    accepted D4l pattern; never a hydration mismatch, never the home
 *    page).
 * B. AUTHORED AT THE PHONE: the mobile composition renders the
 *    compact 390×230 Scene (was 390×680 — the phone-fit redraw); every authored Lbl size and Chip fontSize is
 *    ≥ 16 u (the vt stage scale lands 16 u at ≈13.5 px @360 and
 *    ≈14.7 px @390 — ≥ 12 px at BOTH widths, the lead's 14:25Z law);
 *    every literal coordinate inside 0..390 × 0..680.
 * C. LABELS BY REFERENCE: the phone file carries NO inline bilingual
 *    strings — the typed PyOopLabels catalog rides through (the Arabic
 *    name DATA literal comes from py-oop-scene-texts, inside
 *    data-dw-code islands); the EN labels carry no Arabic-Indic digits.
 *    (Section D — the un-hide — is NOT asserted here: the parent owns
 *    that law and flips meta/hidden-concepts in its own commit.)
 * E. FILE BUDGET: both files ≤ 400 lines (W6-P6.1).
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";
import { PY_OOP_SCENE_LABELS } from "../../src/components/animations/python/py-oop-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const sceneSrc = readFileSync(join(ROOT, PY, "py-oop-scene.tsx"), "utf8");
const mobSrc = readFileSync(join(ROOT, PY, "py-oop-scene-mobile.tsx"), "utf8");
const partsSrc = readFileSync(join(ROOT, PY, "py-oop-scene-mobile-parts.tsx"), "utf8");

/* ============================================================
   A. the SSR-safe narrow branch
   ============================================================ */

ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("PyOopMobileScene"));

/* ============================================================
   B. authored at the phone (390×680, ≥16 u, coords in bounds)
   ============================================================ */

/* PHONE FIT (the py-dicts FL52 all-compact precedent): the 390×680
   canvas retired — ALL five steps ride the compact 390×230 bounded-fit
   redraws (the svg fits the 240 px stage frame at 390 AND the 184 px
   frame at 360: 310 × 230 / 390 ≈ 183 px). The size/coordinate scans now cover BOTH phone files. */
ok("the mobile composition renders the compact 390×230 Scene (no 680 canvas remains)",
  mobSrc.includes("w={390}") && mobSrc.includes("h={230}") && !mobSrc.includes("h={680}"));
{
  const both = mobSrc + "\n" + partsSrc;
  const sizes = [...both.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...both.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  const xs = [...both.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...both.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..182 (above the DWG plate, top 186)`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 182));
}

/* ============================================================
   C. labels by reference — no inline bilingual, EN digit law
   ============================================================ */

ok("the mobile file imports the typed labels (no inline catalog)",
  mobSrc.includes("py-oop-labels") && !mobSrc.includes('"ar"'));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(PY_OOP_SCENE_LABELS.en)) {
    ok(`py-oop EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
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
  ["py-oop-scene.tsx", sceneSrc],
  ["py-oop-scene-mobile.tsx", mobSrc],
  ["py-oop-scene-mobile-parts.tsx", partsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-oop file ${f} ≤ 400 lines (${n})`, n <= 400);
}

/* ============================================================
   F. s5's settled bar STEPS to line 3 (ORDERS c58ed614 item 1):
      the panel carries `self.altitude = 0` as its THIRD row and the
      highlight bar steps onto it for the settled state — the caption
      (the super() call), the bar (the running line) and the shown
      altitude=0 agree on one frame. Source-level on the parts file
      (StepSuper's owner); the desktop twin is held by the py-code-line
      census oracle — asserted here so the two laws cannot drift.
   ============================================================ */
{
  const s5 = partsSrc.slice(partsSrc.indexOf("step 5: super()"));
  ok("s5 panel adds line 3 self.altitude = 0 (the child continues)",
    /\[\s*"self",\s*VIOLET\s*\],\s*\["\.altitude",\s*VIOLET\s*\]/.test(s5));
  ok("the s5 bar steps to row 3 at the settled state (u >= 0.72)",
    /active=\{u >= 0\.72 \? 2 : 1\}/.test(s5));
  const censusSrc = readFileSync(join(ROOT, "tests", "ci", "py-code-line.test.mjs"), "utf8");
  const oop = censusSrc.slice(censusSrc.indexOf('"py-oop"'), censusSrc.indexOf('"py-exceptions"'));
  ok("the census oracle's py-oop s5 line is self.altitude = 0",
    oop.includes('line: "self.altitude = 0"'));
}

process.exit(failures() === 0 ? 0 : 1);
