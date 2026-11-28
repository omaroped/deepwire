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
 * D. PHONE (RE-PINNED for the FL63-AI phone-fit redo, Director
 *    IM 01:18 — the old 390×680 portrait composition clipped the
 *    first view on 20/20 surfaces, born RED in
 *    tests/ci/rb-ai-phone-fit.test.mjs): the phone composition is
 *    the accepted rb-frames/rb-fsm pattern — ONE MStage svg at the
 *    desktop 960×540 viewBox per step (the stage OWNS the
 *    first-view band) + the teaching prose in the shared HTML
 *    MPanel that portals to the narration card; in-svg text
 *    authored ≥ 38 u (≥ 12 css px at the 360 render scale 0.325);
 *    literal coordinates inside the 960×540 stage; the scripted
 *    arm rides the kit's ScriptArm at its AUTHORED desktop base
 *    (no transform, no hand-placed phone joints); the arms read
 *    the module's poses and forward lang.
 * E. FILE BUDGET: every rb-ai file ≤ 400 lines.
 * F. THE S2 ONE-CLOCK LAW + THE S3 SIM FIELD (ORDERS 12:24):
 *    the trails and the counter render ONE `drawn` state — the
 *    counter equals the count of attempts drawn at every instant
 *    and is > 0 by the evidence-shot settle; the sim grid draws
 *    the module's light/shadow/friction field (never an empty
 *    table); no label in the pack is a placeholder "?" (L14).
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  ARM_LINKS, METAL_Q, VLA_Q, PICK_AT, PLACE_AT, REP_PICK_DEG, REP_PLACE_DEG,
  scriptTipDeg, tipOf, REACH_M,
} from "../../src/components/animations/robotics/rb-ai-poses.ts";
import { fk, Q1_LIMIT } from "../../src/components/animations/robotics/rb-kit/fk.ts";
import { RB_AI_SCENE_LABELS } from "../../src/components/animations/robotics/rb-ai-scene-labels.ts";
import {
  ATTEMPT_DELAYS, attemptsDrawn, simCondAt,
} from "../../src/components/animations/robotics/rb-ai-clock.ts";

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
const panelsPath = join(ROOT, "src/components/animations/robotics/rb-ai-mobile-panels.tsx");
const panelsSrc = strip(existsSync(panelsPath) ? readFileSync(panelsPath, "utf8") : "");
const mobUnion = mobSrc + panelsSrc;

ok("the scene imports the poses module (one pose table)",
  sceneSrc.includes('from "./rb-ai-poses"'));
ok("NO second pose table in the lane files (the angles live only in the module)",
  !/68 \* Math\.PI/.test(sceneSrc + tlSrc + mobSrc) && !/64 \* Math\.PI/.test(sceneSrc + tlSrc + mobSrc));
ok("the scene owns the SSR-safe narrow branch (useNarrowViewport 640)",
  sceneSrc.includes("useNarrowViewport(640)") && sceneSrc.includes("RbAiMobileScene"));
ok("both compositions forward lang to the kit arms (L6: EN gets Latin badges)",
  sceneSrc.includes("lang={L.lang}") && tlSrc.includes("lang={L.lang}") && mobUnion.includes("lang={L.lang}"));
{
  const noArabicDigits = (s) => ![...s].some((ch) => ch >= "\u0660" && ch <= "\u0669");
  for (const [name, L] of Object.entries(RB_AI_SCENE_LABELS.en)) {
    ok(`rb-ai EN label ${name} carries no Arabic-Indic digits`, noArabicDigits(L));
  }
  ok("the EN labels carry the lang field the arms read", "lang" in RB_AI_SCENE_LABELS.en);
}

/* ============================================================
   D. PHONE (re-pinned: the accepted 960×540 MStage pattern)
   ============================================================ */

ok("the phone stage is the SHARED MStage 960×540 (the stage OWNS the first-view band)",
  mobUnion.includes("<MStage") && mobUnion.includes("StageBg"));
ok("the OLD 390×680 portrait Scene is GONE (the clip class the phone-fit law born-REDded)",
  !mobUnion.includes("w={390}") && !mobUnion.includes("h={680}"));
ok("the phone robots are the rb-kit glyphs (one kit)",
  mobUnion.includes('from "./rb-kit"'));
ok("the phone arms read the module's poses (one pose table, group A)",
  mobUnion.includes("METAL_Q") && mobUnion.includes("VLA_Q"));
ok("the phone scripted arm is the kit's ScriptArm at its AUTHORED desktop base (no transform, no hand-placed phone joints)",
  mobUnion.includes("<ScriptArm") && !mobUnion.includes("M_ARM_SCALE") && !/translate\(\$\{M_ARM/.test(mobUnion));
{
  /* TEXT sizes only: the 12 px floor is a typography law — the
     glyph prims (Cross/Check size) are icons, not text */
  const sizes = [...mobUnion.matchAll(/<Lbl\b[^>]*?size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const fonts = [...mobUnion.matchAll(/fontSize=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
  const sym = (mobUnion.match(/size=\{M_TXT_U\}/g) ?? []).length + (mobUnion.match(/fontSize=\{M_CAP_U\}/g) ?? []).length;
  ok(`every authored numeric Lbl size ≥ 38 u (min ${sizes.length ? Math.min(...sizes) : "n/a"}, +${sym} symbolic M_TXT_U/M_CAP_U)`,
    sizes.length === 0 || Math.min(...sizes) >= 38);
  ok(`every authored numeric chip fontSize ≥ 38 u (min ${fonts.length ? Math.min(...fonts) : "n/a"})`,
    fonts.length === 0 || Math.min(...fonts) >= 38);
  ok(`the stage labels ride the exported floor symbols (${sym} M_TXT_U/M_CAP_U sites — the numeric literals above are the exceptions)`,
    sym >= 8);
}
{
  const xs = [...mobUnion.matchAll(/(?:^|[^.\w])x=\{(\d+)\}/g)].map((m) => Number(m[1]));
  const ys = [...mobUnion.matchAll(/(?:^|[^.\w])y=\{(\d+)\}/g)].map((m) => Number(m[1]));
  ok(`all ${xs.length} literal x coordinates inside 0..960 (the MStage box)`,
    xs.length > 0 && xs.every((v) => v >= 0 && v <= 960));
  ok(`all ${ys.length} literal y coordinates inside 0..540 (the MStage box)`,
    ys.length > 0 && ys.every((v) => v >= 0 && v <= 540));
}
{
  const mtu = Number(mobSrc.match(/export const M_TXT_U = (\d+)/)?.[1] ?? 0);
  const mcu = Number(mobSrc.match(/export const M_CAP_U = (\d+)/)?.[1] ?? 0);
  ok(`the authored text floor exports hold (M_TXT_U ${mtu} / M_CAP_U ${mcu} ≥ 38 — ≥ 12 css px at the 0.325 render scale)`,
    mtu >= 38 && mcu >= 38);
}

/* ============================================================
   F. THE S2 ONE-CLOCK LAW + THE S3 SIM FIELD (ORDERS 12:24)
   ============================================================ */

/* the schedule: every attempt lands inside the shot settle (≤ 2 s),
   and attemptsDrawn(2.3) > 0 — the director's law at the shot time */
ok("the attempt schedule is non-empty and lands inside the shot settle (≤ 2.0 s)",
  ATTEMPT_DELAYS.length >= 1 && ATTEMPT_DELAYS.every((d) => d > 0 && d <= 2.0));
ok("attemptsDrawn(0) == 0 (the honest paused/SSR state)", attemptsDrawn(0) === 0);
ok(`attemptsDrawn(2.3) == ${ATTEMPT_DELAYS.length} > 0 (counter == attempts drawn at the shot)`,
  attemptsDrawn(2.3) === ATTEMPT_DELAYS.length);
{
  let mono = true;
  for (let t = 0; t <= 2.4; t += 0.1) {
    if (!(attemptsDrawn(t) <= attemptsDrawn(t + 0.1))) mono = false;
  }
  ok("attemptsDrawn is monotone non-decreasing", mono);
}

/* ONE clock: both compositions feed the trails AND the counter from
   the same drawn state (the retired design raced framer delays
   against the paused stepT clock — the two-clock defect class) */
ok("both compositions read the module's schedule through the kit's hook (one table, no second schedule)",
  sceneSrc.includes("useDrawnAttempts(ATTEMPT_DELAYS)") && mobUnion.includes("useDrawnAttempts(ATTEMPT_DELAYS)"));
ok("the trails render only when drawn (the drawn state gates them)",
  /i < drawn \? \(/.test(sceneSrc) && /i < drawn \? \(/.test(mobUnion));
ok("the counter renders the SAME drawn state (counter == attempts drawn, every instant)",
  /\{`\$\{drawn\}`\}/.test(sceneSrc) && /\{`\$\{drawn\}`\}/.test(mobUnion));
ok("the panel labels the attempts (the policy is the drawn PATH, not the counter)",
  sceneSrc.includes("L.attemptsLabel") && mobUnion.includes("L.attemptsLabel"));
strictEq("AR attemptsLabel mirrors the yaml's word (المحاولات)", RB_AI_SCENE_LABELS.ar.attemptsLabel, "محاولات");
strictEq("EN attemptsLabel", RB_AI_SCENE_LABELS.en.attemptsLabel, "attempts");

/* the s3 sim field: the grid draws the module's conditions — an empty
   3×3 table would contradict the caption (ORDERS 12:24) */
const kitSrc = strip(readFileSync(join(ROOT, "src/components/animations/robotics/rb-ai-kit.tsx"), "utf8"));
ok("the kit's SimGrid draws the module's condition field (never an empty table)",
  kitSrc.includes("simCondAt"));
{
  const conds = new Set(Array.from({ length: 20 }, (_, i) => simCondAt(i)));
  ok("the field covers light, shadow AND friction over the desktop 5×4",
    conds.has("light") && conds.has("shadow") && conds.has("friction"));
  ok("the field keeps the spawn cell calm (the phone arm's centre)", conds.has("calm"));
  ok("the field is deterministic (same cell, same condition)",
    simCondAt(7) === simCondAt(7) && simCondAt(13) === simCondAt(13));
}
ok("the phone legend names all three conditions the cells draw",
  mobUnion.includes("L.texLight") && mobUnion.includes("L.texShadow") && mobUnion.includes("L.texFriction"));

/* L14 sweep: no placeholder "?" / "؟" label in the ai pack */
{
  const PLACEHOLDERS = new Set(["?", "؟"]);
  for (const lang of ["ar", "en"]) {
    for (const [name, v] of Object.entries(RB_AI_SCENE_LABELS[lang])) {
      ok(`rb-ai ${lang} label ${name} is not a placeholder ?`, !PLACEHOLDERS.has(String(v)));
    }
  }
}

/* ============================================================
   E. FILE BUDGET
   ============================================================ */

for (const f of [
  "rb-ai-poses.ts", "rb-ai-clock.ts", "rb-ai-kit.tsx", "rb-ai-scene.tsx", "rb-ai-scene-timeline.tsx",
  "rb-ai-scene-mobile.tsx", "rb-ai-mobile-panels.tsx", "rb-ai-scene-labels.ts",
]) {
  const p = join(ROOT, "src/components/animations/robotics", f);
  const s = readFileSync(p, "utf8");
  const n = s.endsWith("\n") ? s.split("\n").length - 1 : s.split("\n").length;
  ok(`rb-ai file ${f} ≤ 400 lines (${n})`, n <= 400);
}

process.exit(failures() === 0 ? 0 : 1);
