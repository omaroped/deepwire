/*
 * LAW — dhcp s2 broadcast cone SYMMETRY (Director IM 16:58, sprint
 * item 1: "scale BOTH halves of the broadcast cone the same way so
 * it is symmetric again (no clamp of only the upper rays)").
 *
 *   Run: bun tests/ci/dhcp-s2-cone.test.mjs
 *
 * Born RED on the 2052Z tree (the FL18 dhcp s2 class fix): the upper
 * tips of the r=170/240 rays were pinned FLAT at y=121 u while the
 * lower fan kept the natural 0.62 slope — the cone opened 59 vs
 * 148.8 u at r=240 (2.52:1, asymmetric), and r=170 measured 59 vs
 * 105.4. This law pins the symmetric form:
 *   A. ONE cone factor: the cone block carries a numeric CONE_SCALE
 *      (0 < k < 1 — the shrink that clears the text band) and NO
 *      per-ray clamp special-case survives (no `=== 100 ?` ternary,
 *      no bare `: 121` tip);
 *   B. SYMMETRY: for every r in {100,170,240} the upper tip offset
 *      equals the lower tip offset exactly — |180 − upper| == |lower
 *      − 180| (the ACTUAL source expressions are evaluated, one level
 *      of local-const substitution, so the law reads the real numbers
 *      the scene ships);
 *   C. the FL18 air HOLDS: the LONGEST upper tip stays >= 121 u —
 *      15 u below the discoverHint tight box (Lbl y=100, size 14 →
 *      box bottom y=106) — the 6 retired dhcp s2 frozen keys
 *      (evidence/FL18/w7c/dhcp-s2-red) must stay retired;
 *   D. the fan still nests: the offsets ascend with r, and every tip
 *      stays on the stage (x in 250..760, y in 0..540).
 * Never weaken: k may only move DOWN (more clearance), never up.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/dhcp-scene.tsx", import.meta.url),
  "utf8",
);

/* ---------- the cone block (StepDiscover: from the broadcast-cone
   comment to the dashed axis that closes the fan) ---------- */
const start = SCENE.indexOf("broadcast cone");
ok("the dhcp scene still draws the s2 broadcast cone", start > 0);
const end = SCENE.indexOf('M 250 180 L 690 180', start);
ok("the cone block ends at the dashed axis", end > start);
const BLOCK = SCENE.slice(start, end);

/* ---------- A. the ONE cone factor, no clamp special-case ---------- */
const kMatch = BLOCK.match(/CONE_SCALE\s*=\s*(\d+(?:\.\d+)?)/);
ok("A: the cone block carries ONE numeric CONE_SCALE factor", !!kMatch);
const K = kMatch ? Number(kMatch[1]) : NaN;
ok(`A: CONE_SCALE = ${K} is a real shrink (0 < k < 1)`, K > 0 && K < 1);
ok("A: no per-ray ternary clamp survives in the cone block", !/\?\s*[^:]*:\s*\d/.test(BLOCK.replace(/CONE_SCALE\s*=\s*\d+(?:\.\d+)?/, "")));
ok("A: the flat 121 tip literal is gone (no bare ': 121')", !/:\s*121\b/.test(BLOCK));

/* ---------- the tip expressions, resolved through one level of
   local consts (the map callback's `const NAME = EXPR` lines) ----- */
const pathMatch = BLOCK.match(/d=\{`([^`]+)`\}/);
ok("the cone path template exists", !!pathMatch);
const TPL = pathMatch ? pathMatch[1] : "";
const slots = [...TPL.matchAll(/\$\{([^}]+)\}/g)].map((m) => m[1].trim());
ok("the cone template has 4 slots (x1 y1 x2 y2)", slots.length === 4);
strictEq("the two halves share the x endpoint (the fan is one cone)", slots[0], slots[2]);

const localConsts = {};
for (const m of BLOCK.matchAll(/const\s+([A-Za-z_$][\w$]*)\s*=\s*([^;\n]+);/g)) {
  localConsts[m[1]] = m[2].trim();
}
const resolve = (expr) => {
  let e = expr;
  for (let i = 0; i < 3; i++) {
    for (const [name, body] of Object.entries(localConsts)) {
      e = e.replace(new RegExp(`\\b${name}\\b`, "g"), `( ${body} )`);
    }
  }
  return e;
};
const evalAt = (expr, r) => {
  const e = resolve(expr);
  if (/CONE_SCALE/.test(e) && !kMatch) return NaN;
  return new Function("r", "CONE_SCALE", `"use strict"; return (${e});`)(r, K);
};

/* ---------- B. symmetry: both halves, same scale, every ray ---------- */
for (const r of [100, 170, 240]) {
  const up = evalAt(slots[1], r);
  const lo = evalAt(slots[3], r);
  const upOff = Math.abs(180 - up);
  const loOff = Math.abs(lo - 180);
  ok(
    `B: r=${r} upper offset ${upOff.toFixed(2)} == lower offset ${loOff.toFixed(2)} (symmetric cone)`,
    Math.abs(upOff - loOff) < 1e-9,
  );
}

/* ---------- C. the FL18 air holds (the retired keys stay retired) -- */
const AIR_LINE = 121; /* 15 u below the discoverHint tight box bottom y=106 */
const tips = [100, 170, 240].map((r) => evalAt(slots[1], r));
const worst = Math.min(...tips);
ok(
  `C: the longest upper tip y=${worst.toFixed(2)} stays >= ${AIR_LINE} (15 u below the hint box bottom 106)`,
  worst >= AIR_LINE,
);
ok("C: the discoverHint anchor is still the Lbl at y=100 size 14",
  /discoverHint[\s\S]{0,80}/.test(SCENE) && /<Lbl x=\{480\} y=\{100\} size=\{14\}/.test(SCENE));

/* ---------- D. the fan nests and the tips stay on the stage -------- */
const offs = tips.map((y) => Math.abs(180 - y));
ok(`D: the offsets ascend with r (${offs.map((o) => o.toFixed(1)).join(" < ")})`,
  offs[0] < offs[1] && offs[1] < offs[2]);
for (const r of [100, 170, 240]) {
  const x = evalAt(slots[0], r);
  const y1 = evalAt(slots[1], r);
  const y2 = evalAt(slots[3], r);
  ok(`D: r=${r} tips on stage (x=${x.toFixed(1)}, y ${y1.toFixed(1)}/${y2.toFixed(1)})`,
    x >= 250 && x <= 760 && y1 >= 0 && y1 <= 540 && y2 >= 0 && y2 <= 540);
}

process.exit(failures() === 0 ? 0 : 1);
