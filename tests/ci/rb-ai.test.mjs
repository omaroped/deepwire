/*
 * RB-AI — the D13 behaviour laws (w5's lane, lane v3 per ORDERS
 * 11:13; the bar: "ai: poses are in metres from the module",
 * ORDERS 09:37 #2, plus the accepted rb-ros pattern).
 *
 *   Run: bun tests/ci/rb-ai.test.mjs
 *
 * A. POSES FROM THE MODULE: the two kit-arm poses (step 3 METAL
 *    waiting, step 4 motion-out) and the link lengths live in the
 *    pure rb-ai-poses module — the scene and the phone composition
 *    import them and pass them straight to the kit's ArmGlyph; no
 *    hand-placed joint or second pose table survives in the lane
 *    files. Every q1 sits inside the kit's joint-1 mount limit
 *    [0, π] (D2b), and each pose's fk tip lands inside its panel's
 *    world bounds (no clipped gripper).
 * B. THE SCRIPTED PICK-PLACE TRUTH: the rep's two dwell poses put
 *    the gripper tip on the pick spot and in the bin through the
 *    kit's fk (the pick ≈ full stretch toward the belt, the place
 *    swings to the bin side); the poses are distinct, and the
 *    quantised angles match their authored degrees.
 * C. ONE TRUTH, RENDERED: the scene owns the SSR-safe narrow
 *    branch; both compositions forward lang to the kit arms (L6);
 *    the EN labels carry no Arabic-Indic digits.
 * D. PHONE 390: the authored composition renders the 390×680
 *    Scene, draws the robots from rb-kit and the poses from the
 *    module, nothing authored under 12 u, literal coordinates
 *    inside the arena, and the phone arm mapping is ONE
 *    translate·scale of the authored desktop base (no hand-placed
 *    phone joints).
 * E. FILE BUDGET: every rb-ai file ≤ 400 lines.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  ARM_LINKS, METAL_Q, VLA_Q, PICK_AT, PLACE_AT, REP_PICK_DEG, REP_PLACE_DEG,
  scriptTipDeg, tipOf, REACH_M,
} from "../../src/components/animations/robotics/rb-ai-poses.ts";
import { fk, Q1_LIMIT } from "../../src/components/animations/robotics/rb-kit/fk.ts";
import { RB_AI_SCENE_LABELS } from "../../src/components/animations/robotics/rb-ai-scene-labels.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

/* ============================================================
   A. POSES FROM THE MODULE
   ============================================================ */

strictEq("the arm has two links (0.3 m + 0.26 m — the audited geometry)",
  ARM_LINKS.join(","), "0.3,0.26");
ok("the link lengths are positive metres", ARM_LINKS.every((l) => l > 0));
ok(`reach = ${REACH_M} m (Σ links)`, near(REACH_M, ARM_LINKS[0] + ARM_LINKS[1]));

for (const [name, q] of [["METAL_Q", METAL_Q], ["VLA_Q", VLA_Q]]) {
  ok(`${name}: q1 inside the kit mount limit [0, π] (D2b)`,
    q[0] >= Q1_LIMIT.min && q[0] <= Q1_LIMIT.max);
  ok(`${name}: two joints, finite`, q.length === 2 && q.every(Number.isFinite));
}

/* the fk tip of each pose lands inside its panel's world bounds */
{
  const metalTip = tipOf(METAL_Q);
  /* the scene's METAL fit: minX −0.35, maxX 0.35, maxY 0.62 */
  ok(`the METAL waiting pose's tip is inside its panel bounds (tip ${metalTip.x}, ${metalTip.y} m)`,
    metalTip.x > -0.35 && metalTip.x < 0.35 && metalTip.y > 0 && metalTip.y < 0.62);
  const vlaTip = tipOf(VLA_Q);
  ok(`the VLA motion-out pose's tip is inside its panel bounds (tip ${vlaTip.x}, ${vlaTip.y} m)`,
    vlaTip.x > -0.35 && vlaTip.x < 0.35 && vlaTip.y > 0 && vlaTip.y < 0.6);
  ok("the two poses are DISTINCT (waiting ≠ motion-out)",
    Math.abs(METAL_Q[0] - VLA_Q[0]) > 0.02 && Math.abs(METAL_Q[1] - VLA_Q[1]) > 0.02);
  /* independent fk recompute for the METAL pose (naive chain, the
     accepted rb-kit pattern) */
  let a = 0, x = 0, y = 0;
  for (let i = 0; i < ARM_LINKS.length; i++) {
    a += METAL_Q[i];
    x += ARM_LINKS[i] * Math.cos(a);
    y += ARM_LINKS[i] * Math.sin(a);
  }
  const naive = { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
  strictEq("tipOf(METAL_Q) == the naive FK recompute (hydration quantisation)",
    JSON.stringify(tipOf(METAL_Q)), JSON.stringify(naive));
}

/* ============================================================
   B. THE SCRIPTED PICK-PLACE TRUTH
   ============================================================ */

{
  /* the drawn pick: the chain lands ON the scripted box at (349, 335)
     — the scene's pick spot — through the independent recompute */
  const want = scriptTipDeg(...REP_PICK_DEG);
  strictEq("the drawn gripper lands ON the pick spot (349, 335)",
    JSON.stringify(PICK_AT), JSON.stringify(want));
  ok(`the pick landing is the box (${want.x}, ${want.y} ≈ 349, 335)`,
    Math.abs(want.x - 349) <= 1 && Math.abs(want.y - 335) <= 6);
  /* the place: the release hovers over the bin (611, 335) */
  ok(`the place release hovers at the bin column (${PLACE_AT.x} ≈ 611±60, above the belt)`,
    Math.abs(PLACE_AT.x - 611) <= 60 && PLACE_AT.y < 335);
  ok("the two dwell landings are distinct",
    Math.abs(PICK_AT.x - PLACE_AT.x) > 100);
  /* independent recompute of the pick landing (nested SVG chain) */
  const r1 = (118 * Math.PI) / 180, r2 = ((118 + 46) * Math.PI) / 180;
  const naive = {
    x: Math.round((480 + 100 * Math.cos(r1) + 88 * Math.cos(r2)) * 100) / 100,
    y: Math.round((218 + 100 * Math.sin(r1) + 88 * Math.sin(r2)) * 100) / 100,
  };
  strictEq("PICK_AT == the naive nested-chain recompute", JSON.stringify(PICK_AT), JSON.stringify(naive));
}

/* ============================================================
   C. ONE TRUTH, RENDERED
   ============================================================ */

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
const sceneSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-ai-scene.tsx"), "utf8"));
const tlSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-ai-scene-timeline.tsx"), "utf8"));
const mobSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-ai-scene-mobile.tsx"), "utf8"));

ok("the scene imports the poses module (one pose table)",
  sceneSrc.includes('from "./rb-ai-poses"'));
ok("NO second pose table in the lane files (the angles live only in the module)",
  !/68 \* Math\.PI/.test(sceneSrc + tlSrc + mobSrc) && !/64 \* Math\.PI/.test(sceneSrc + tlSrc + mobSrc));
ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("RbAiMobileScene"));
ok("both compositions forward lang to the kit arms (L6: EN gets Latin badges)",
  sceneSrc.includes("lang={L.lang}") && tlSrc.includes("lang={L.lang}") && mobSrc.includes("lang={L.lang}"));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(RB_AI_SCENE_LABELS.en)) {
    ok(`rb-ai EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
  ok("the EN labels carry the lang field the arms read", "lang" in RB_AI_SCENE_LABELS.en);
}

/* ============================================================
   D. PHONE 390
   ============================================================ */

ok("the mobile composition renders the 390×680 Scene",
  mobSrc.includes("w={390}") && mobSrc.includes("h={680}"));
ok("the phone robots are the rb-kit glyphs (one kit)",
  mobSrc.includes('from "./rb-kit"'));
ok("the phone arms read the module's poses",
  mobSrc.includes("METAL_Q") && mobSrc.includes("VLA_Q"));
ok("the phone scripted arm is ONE translate·scale of the authored base (no hand-placed joints)",
  /translate\(\$\{M_ARM_TX\} \$\{M_ARM_TY\}\) scale\(\$\{M_ARM_SCALE\}\)/.test(mobSrc)
  && mobSrc.includes("M_ARM_TX = 130 - 480 * M_ARM_SCALE"));
{
  const sizes = [...mobSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobSrc.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  ok(`every authored Lbl size ≥ 12 u (min ${Math.min(...sizes)})`, sizes.length > 0 && Math.min(...sizes) >= 12);
  ok(`every authored chip fontSize ≥ 12 u (min ${Math.min(...fonts)})`, fonts.length > 0 && Math.min(...fonts) >= 12);
  const xs = [...mobSrc.matchAll(/(?:^|[^.\w])x=\{(\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobSrc.matchAll(/(?:^|[^.\w])y=\{(\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..390`, xs.length > 0 && xs.every((v) => v >= 0 && v <= 390));
  ok(`all ${ys.length} literal y coordinates inside 0..680`, ys.length > 0 && ys.every((v) => v >= 0 && v <= 680));
}

/* ============================================================
   E. FILE BUDGET
   ============================================================ */

for (const f of [
  "rb-ai-poses.ts", "rb-ai-kit.tsx", "rb-ai-scene.tsx", "rb-ai-scene-timeline.tsx",
  "rb-ai-scene-mobile.tsx", "rb-ai-scene-labels.ts",
]) {
  const p = join(ROOT, "src/components/animations/robotics", f);
  const s = readFileSync(p, "utf8");
  const n = s.endsWith("\n") ? s.split("\n").length - 1 : s.split("\n").length;
  ok(`rb-ai file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
