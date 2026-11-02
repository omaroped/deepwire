/*
 * PY-LIBRARIES — the s1 SHOULDERS stage truth law (ORDERS 09:17:
 * "the py-libraries s1 stage must draw what the narration says, the
 * lone coder card plus the 3-card staircase up to the high shelf").
 *
 *   Run: bun tests/ci/py-libraries-s1-stage.test.mjs
 *
 * The narration (py-libraries s1, AR+EN) says: a lone coder stands at
 * the bottom, three cards form a staircase of shoulders, and a dot
 * climbs them until it reaches the high shelf. The 08:05 rejection +
 * the r3 pixel reading proved the phone stage DRAWS none of it
 * visibly: the D14-py composition authored s1 on the 390x680 canvas,
 * and the bounded stage frame (approx 184 px @360 / 240 px @390 — the
 * d18-fit lesson) scrolls the 680 u drawing inside itself, so only
 * the top ~270 u shows: the coder card (y 384) and two of the three
 * staircase cards (y 282, 336) never enter the frame — the evidence
 * ledger disclosed it, the Director made it a law row.
 *
 * THE FIX PATTERN IS W7C'S (py-variables FL52 redraw, accepted): the
 * s1 step is re-authored at 390x230 — geometry y <= 184 above the DWG
 * plate, hint <= 2 lines, >= 16 u text, labels by reference — so the
 * WHOLE body fits the bounded frame and the narration's drawing is
 * literally on stage: the lone coder card (CoderGlyph + loneCard),
 * the 3-card staircase (ascending), and the high shelf (destination
 * rect + route Dot + landed Check + reachCap chip + shouldersTag).
 *
 *   A. THE BOUNDED-FIT REDRAW: the mobile composition renders s1
 *      through the steps file's compact Scene (w={390}, h={230}) —
 *      the old 680 canvas never renders s1 again.
 *   B. THE DRAWING MATCHES THE NARRATION: the compact s1 body carries
 *      the lone-coder card (CoderGlyph + L.loneCard), exactly 3
 *      ascending staircase cards, and the high shelf (L.reachCap chip
 *      + Check + route Dot + L.shouldersTag).
 *   C. EVERY LITERAL COORDINATE inside 0..390 x 0..230 (tighter than
 *      the 0..680 phone law — the whole body must fit the frame).
 *   D. TEXT FLOORS: every authored Lbl size / Chip fontSize >= 16 u.
 *   E. LABELS BY REFERENCE: no inline bilingual catalog, no Arabic
 *      literals in the .tsx (the no-arabic-literals rule).
 *
 * Fail-closed: every row reads the real source; a missing file, a
 * missing marker or an out-of-bounds coordinate fails the row.
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const PY = "src/components/animations/python";
const mobPath = join(ROOT, PY, "py-libraries-scene-mobile.tsx");
const stepsPath = join(ROOT, PY, "py-libraries-scene-mobile-steps.tsx");

/* ============================================================
   A. the bounded-fit redraw (w7c pattern)
   ============================================================ */

ok("the mobile composition file exists", existsSync(mobPath));
ok("the compact steps file exists (the 390x230 s1 redraw)", existsSync(stepsPath));

if (existsSync(mobPath) && existsSync(stepsPath)) {
  const mobSrc = readFileSync(mobPath, "utf8");
  const stepsSrc = readFileSync(stepsPath, "utf8");

  ok("the mobile composition imports the compact steps file",
    mobSrc.includes("py-libraries-scene-mobile-steps"));
  ok("step 0 renders the compact steps scene (the old 680 canvas does not draw s1)",
    /step === 0\s*\?\s*<PyLibrariesMobileStepsScene/.test(mobSrc));
  ok("the compact steps scene renders the 390x230 Scene (the bounded-frame fit)",
    stepsSrc.includes("w={390}") && stepsSrc.includes("h={230}"));

  const body = stepsSrc.slice(stepsSrc.indexOf("StepShoulders"));

  /* ============================================================
     B. the drawing matches the narration
     ============================================================ */

  ok("the s1 stage draws the LONE CODER card (CoderGlyph + loneCard label)",
    body.includes("CoderGlyph") && body.includes("L.loneCard"));
  {
    /* probe r2 (FL27 GREEN-time fix, disclosed): the born probe captured
       [^\]* between the opener and the FIRST close bracket, so a correct
       [[x,y],[x,y],[x,y]] array yielded 0 pairs and the row could never
       go green — lazy capture to the closing ]; instead, same intent. */
    const m = body.match(/STAIR_CARDS[^=]*=\s*\[([\s\S]*?)\]\s*;/s);
    const pairs = m ? [...m[1].matchAll(/\[\s*(\d+)\s*,\s*(\d+)\s*\]/g)].map((p) => [Number(p[1]), Number(p[2])]) : [];
    ok(`the s1 stage draws the 3-CARD STAIRCASE (${pairs.length} cards authored)`, pairs.length === 3);
    ok("the staircase ascends toward the high shelf (strictly decreasing y)",
      pairs.length === 3 && pairs[0][1] > pairs[1][1] && pairs[1][1] > pairs[2][1]);
    ok("the staircase .map actually draws the cards (no orphan data)",
      body.includes("STAIR_CARDS.map"));
  }
  ok("the s1 stage draws the HIGH SHELF verdict (reachCap chip + Check + route Dot + shouldersTag)",
    body.includes("L.reachCap") && body.includes("<Check") && body.includes("<Dot") && body.includes("L.shouldersTag"));

  /* ============================================================
     C. coordinates inside the bounded frame (0..390 x 0..230)
     ============================================================ */

  {
    const xs = [...stepsSrc.matchAll(/(?:^|[^.\w])x=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
    const ys = [...stepsSrc.matchAll(/(?:^|[^.\w])y=\{(-?\d+)\}/g)].map((m) => Number(m[1]));
    ok(`all ${xs.length} literal x coordinates inside 0..390`,
      xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
    ok(`all ${ys.length} literal y coordinates inside 0..230 (the whole body fits the frame)`,
      ys.length > 0 && ys.every((v) => v >= 0 && v <= 230));
  }

  /* ============================================================
     D. text floors (>= 16 u)
     ============================================================ */

  {
    const sizes = [...stepsSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
    const fonts = [...stepsSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
    ok(`every authored Lbl size >= 16 u (min ${sizes.length ? Math.min(...sizes) : "n/a"})`,
      sizes.length > 0 && Math.min(...sizes) >= 16);
    ok(`every authored chip fontSize >= 16 u${fonts.length ? ` (min ${Math.min(...fonts)})` : ""}`,
      fonts.length > 0 && Math.min(...fonts) >= 16);
  }

  /* ============================================================
     E. labels by reference
     ============================================================ */

  ok("the steps file carries no inline bilingual catalog and no Arabic literals",
    !stepsSrc.includes('"ar"') && !/[^\x00-\x7F]/.test(stepsSrc.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ")));
} else {
  ok("law rows below need both files (fail-closed: rows not evaluable)", false);
}

process.exit(failures() === 0 ? 0 : 1);
