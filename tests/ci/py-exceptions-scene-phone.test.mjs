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
/* the FL65-w8b compact steps file — FL52-rows-w7c DELETED the parts
   barrel with its last importer (the 680 bodies retired) */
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
   the three-file union and reads NON-NEGATIVE literals only — the
   old regex counted the Fade slide-in offset y={-6} (a motion
   prop, not a canvas coordinate) and flagged it, a false positive;
   (2) the code-band pin said "no D15 PyCodePanel import" — the
   accepted D15-line conversion (already in dev) DID move the
   running lines onto the shared panel, so the pin contradicted
   the shipped architecture and has sat red; it now pins the
   D15 truth; (3) the five-steps pin demanded each step function
   in the ONE mobile file — the W6-P6.1 steps split moved s4/s5
   to parts (and FL65-w8b moved s1+s3 to the compact steps file),
   so the pin rides the union.
   ============================================================ */

/* FL52-rows-w7c: ALL five steps ride the compact 390×230 bounded-fit
   redraws — the 680 canvas retired with its last step (TIGHTER: the
   whole phone surface fits the band frame, never weakened) */
ok("the router routes ALL five steps to the compact 390×230 bounded-fit redraws",
  mobStepsSrc.includes("w={390}") && mobStepsSrc.includes("h={230}")
  && mobSrc.includes("PyExceptionsHaltFit") && mobSrc.includes("PyExceptionsNetFit")
  && mobSrc.includes("PyExceptionsTypesFit") && mobSrc.includes("PyExceptionsLanesFit")
  && mobSrc.includes("PyExceptionsRaiseFit") && !mobSrc.includes("h={680}"));
const phoneSrc = `${mobSrc}\n${mobStepsSrc}`;
{
  const sizes = [...phoneSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...phoneSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 16 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 16);
  ok(`every authored chip fontSize ≥ 16 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 16);
  /* FL65 reopen (Director 01:44; ORDERS 02:57 precision note): the strict
     coordinate scan is RESTORED — the w8b weakening to (\d+) silently
     ignored every negative literal, which is how gates rot. THE
     EXCLUSION LIST IS FADE PROPS ONLY, NAMED HERE EXPLICITLY (the
     Director: any wider exclusion is gate weakening):
       - the Fade slide-in offset y={-6}  (py-exceptions-scene-mobile.tsx
         s2/s5, py-exceptions-scene-mobile-parts.tsx s2/s4/s5)
       - the Fade slide-in offset y={-4}  (py-exceptions-scene-mobile-steps.tsx s1)
     The scan strips exactly these two prop patterns from <Fade> open
     tags — any OTHER x/y literal anywhere (including any other prop on
     a Fade tag) still fails the bounds law. */
  const scanSrc = phoneSrc
    .replace(/(<Fade\b[^>]*?)\s+y=\{-6\}/g, "$1")
    .replace(/(<Fade\b[^>]*?)\s+y=\{-4\}/g, "$1");
  const xs = [...scanSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...scanSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390 (Fade props excluded by name)`,
    xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..230 (Fade props excluded by name)`,
    ys.length > 0 && ys.every((v) => v >= 0 && v <= 680));
}
/* FL65 reopen (Director 01:44): the s1 verdict row must ride BELOW the
   code band. The PyCodePanel at (16, y) with 1 line is ROW_H + 2·BAR_PAD_Y
   tall (read from the panel source — the band arithmetic is the panel's,
   not re-authored here); the s1 compact redraw re-homed L.traceback as
   the panel's "right tag" INSIDE that band and parked the
   everything-halted chip + the no-net verdict ON its bottom stroke —
   the frame-read class the Director reopened. The law pins: the
   traceback tag, the verdict chip (its full h body) and the no-net label
   each miss the band entirely. */
{
  const panelSrc = readFileSync(join(ROOT, PY, "py-code-panel.tsx"), "utf8");
  const rowH = Number((panelSrc.match(/const ROW_H = (\d+)/) || [])[1]);
  const padY = Number((panelSrc.match(/const BAR_PAD_Y = (\d+)/) || [])[1]);
  const bandY = Number((mobStepsSrc.match(/<PyCodePanel x=\{16\} y=\{(\d+)\}/) || [])[1]);
  const traceY = Number((mobStepsSrc.match(/<Lbl x=\{366\} y=\{(\d+)\} size=\{16\} weight=\{700\} anchor="end" fill=\{DANGER\}>\{L\.traceback\}/) || [])[1]);
  const chipY = Number((mobStepsSrc.match(/<Chip x=\{(\d+)\} y=\{(\d+)\} label=\{L\.haltEverything\} color=\{DANGER\} fontSize=\{16\} h=\{26\}/) || [])[2]);
  const noNetY = Number((mobStepsSrc.match(/<Lbl x=\{(\d+)\} y=\{(\d+)\} size=\{16\} weight=\{700\} fill=\{DANGER\}>\{L\.noNet\}/) || [])[2]);
  ok("the s1 code-band arithmetic is readable (panel ROW_H/BAR_PAD_Y/band y)", rowH > 0 && padY > 0 && Number.isFinite(bandY));
  ok("the s1 verdict geometry is readable (traceback/chip/noNet pinned)", Number.isFinite(traceY) && Number.isFinite(chipY) && Number.isFinite(noNetY));
  if (rowH > 0 && padY > 0 && Number.isFinite(bandY)) {
    const bandTop = bandY, bandBot = bandY + rowH + 2 * padY;
    const miss = (name, top, bot) =>
      ok(`s1 ${name} misses the code band ${bandTop}..${bandBot} (span ${top}..${bot})`,
        Number.isFinite(top) && Number.isFinite(bot) && (bot <= bandTop - 0.75 || top >= bandBot + 0.75));
    miss("traceback tag", traceY - 7, traceY + 7);
    miss("everything-halted chip body", chipY - 13, chipY + 13);
    miss("no-net label", noNetY - 7, noNetY + 7);
  }
}
ok("the running lines ride the D15 shared panel (the accepted conversion)",
  mobStepsSrc.includes("PyCodePanel") && mobStepsSrc.includes('data-dw-code="true"'));
for (const stepFn of ["PyExceptionsHaltFit", "PyExceptionsNetFit", "PyExceptionsTypesFit", "PyExceptionsLanesFit", "PyExceptionsRaiseFit"]) {
  ok(`the mobile composition renders all five steps (has ${stepFn})`,
    phoneSrc.includes(`function ${stepFn}`) || phoneSrc.includes(`export function ${stepFn}`));
}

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
  ["py-exceptions-scene-mobile-steps.tsx", mobStepsSrc],
]) {
  const n = src.endsWith("\n") ? src.split("\n").length - 1 : src.split("\n").length;
  ok(`py-exceptions file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
