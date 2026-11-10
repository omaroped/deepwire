/*
 * RB-D13 — the kit-swap laws as one test (master contract: the six D13
 * worklog entries, commits dd5469f..a6cc9435 on dev).
 *
 *   Run: bun tests/ci/rb-d13.test.mjs   (bun imports TS/TSX natively)
 *
 * The six robotics concepts (rb-fsm, rb-see-think-act, rb-safety, rb-ros,
 * rb-vision, rb-ai) swapped their retired hand-drawn robots for the
 * rb-kit glyphs and compute every teaching number from pure modules.
 * These asserts pin the swap where the worklogs audited it:
 *   - RETIRED-GLYPH HYGIENE: zero CODE occurrences of the retired
 *     glyphs (MiniArm, RoverMini, BoxRover, RoverGlyph, VacuumGlyph,
 *     CobotGlyph, RoverReal, RoverFake, GridWorld) across every file of
 *     the six concepts (scenes, kits, loops, labels). Names come from
 *     git history of the D13 commits (BoxRover never existed as a
 *     component — the "box rovers" were the inline RoverReal/RoverFake —
 *     asserted absent regardless). Comments that DOCUMENT the retirement
 *     are stripped before the grep: the law is zero live code, not
 *     zero history notes.
 *   - KIT USAGE: each scene imports its glyphs from a kit module —
 *     "./rb-kit" for the five robot-swap scenes, "./rb-vision-kit" for
 *     rb-vision (whose through-line is the pixel chain, not a robot;
 *     its numbers/glyphs come from its own pure kit). §8 UPDATE (w8,
 *     ORDERS 03:55): the old "imports nothing from rb-kit" audited
 *     deviation is NARROWED — the scene's local fk2 robot FK moved into
 *     the shared kit (visionFk2, implemented on the kit's one fk), so
 *     rb-vision now imports its robot FK from "./rb-kit" too; the
 *     pixel-chain glyphs/numbers stay rb-vision-kit-local. Re-audit at
 *     the next Director review.
 *   - VISION TRUTH (the pure module, imported here): sobelEdges() is
 *     deterministic (two calls deep-equal) with length PIX_COLS·PIX_ROWS;
 *     detectBox() deep-equals the audited rect {396,188,186,186} AND an
 *     independent recompute of the PIX ≥ 3 cluster bbox; the scene's
 *     SAMPLES values are the PIX cells themselves (pairs parsed from the
 *     scene source, printed via `${PIX[r * PIX_COLS + c]}`, audited
 *     1/0/2).
 *   - METRE-VIEW PATTERN: every swapped scene derives its view(s) via
 *     fitView at module scope — fsm 1, ros 1, safety 2 (arm + yard),
 *     ai 2 (one per ArmGlyph panel), see-think-act through its kit pair
 *     (scene 0 + kit 2, derived by fitBand/IIFE at module scope);
 *     audited exact counts pinned (the task brief guessed "exactly
 *     once" everywhere — the tree's audited truth is pinned instead).
 *   - LOOP CLOCKS: the six ambient loops keep a module-local `const DUR`
 *     (none export it — the parse below is the only access); values
 *     pinned EXACTLY as read: fsm 24, see-think-act 27, safety 24,
 *     ros 24, vision 24, ai 24 (D14b retime into the L6 20-40 s band). The brief's assumed 12..28 band is
 *     NOT asserted: see-think-act's DUR 9 predates D13 (loop untouched
 *     by the swap) — flagged for the parent instead of inventing a law.
 *   - FILE BUDGET: every file of the six concepts ≤ 400 lines by direct
 *     count (defence in depth — the global ratchet also covers it).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import { PIX, PIX_COLS, PIX_ROWS, sobelEdges, detectBox } from "../../src/components/animations/robotics/rb-vision-kit.tsx";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SCENE_DIR = join(ROOT, "src/components/animations/robotics");
const LOOP_DIR = join(ROOT, "src/components/animations/ambient/robotics");
const SIX = ["rb-fsm", "rb-see-think-act", "rb-safety", "rb-ros", "rb-vision", "rb-ai"];
const src = (f) => (existsSync(f) ? readFileSync(f, "utf8") : null);

/* every file of the six concepts, by name prefix, both directories */
const files = [];
for (const dir of [SCENE_DIR, LOOP_DIR]) {
  for (const f of readdirSync(dir)) {
    if (SIX.some((p) => f.startsWith(`${p}-`)) && /\.(tsx|ts)$/.test(f)) files.push(join(dir, f));
  }
}
files.sort();

/* comment-stripped source: block comments (incl. JSX brace-comments) and
   line comments. No scanned file carries "http:" outside comments (checked),
   so a bare line-comment strip cannot hide code. */
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
const codeOf = new Map(files.map((f) => [f, stripComments(readFileSync(f, "utf8"))]));

/* ---------- A. RETIRED-GLYPH HYGIENE: zero live code occurrences ---------- */
const RETIRED = ["MiniArm", "RoverMini", "BoxRover", "RoverGlyph", "VacuumGlyph",
  "CobotGlyph", "RoverReal", "RoverFake", "GridWorld"];
ok(`six-concept file set found in the tree (scenes+kits+loops+labels; ${files.length} files, the sta scene family split into barrel+parts+steps)`, files.length >= 29 && files.length <= 60);
for (const name of RETIRED) {
  const hits = [...codeOf.values()].reduce((n, s) => n + (s.match(new RegExp(`\\b${name}\\b`, "g")) ?? []).length, 0);
  strictEq(`retired glyph "${name}" → 0 code occurrences across the ${files.length} six-concept files`, hits, 0);
}

/* ---------- B. KIT USAGE: every scene draws from a kit module ---------- */
for (const p of ["rb-fsm", "rb-see-think-act", "rb-safety", "rb-ros", "rb-ai"]) {
  const s = src(join(SCENE_DIR, `${p}-scene.tsx`));
  ok(`${p}-scene imports glyphs from "./rb-kit"`, !!s && s.includes('from "./rb-kit"'));
}
{
  const s = src(join(SCENE_DIR, "rb-vision-scene.tsx"));
  ok(`rb-vision-scene imports its glyphs+numbers from "./rb-vision-kit"`,
    !!s && s.includes('from "./rb-vision-kit"'));
  ok(`rb-vision-scene imports its robot FK from "./rb-kit" (§8: one FK repo-wide, visionFk2)`,
    !!s && s.includes("visionFk2") && s.includes('from "./rb-kit"'));
}

/* ---------- C. VISION TRUTH: the printed numbers ARE the computation ---------- */
strictEq("PIX is the audited 10×7 grid (PIX_COLS × PIX_ROWS cells)", PIX_COLS * PIX_ROWS, 70);
strictEq("PIX.length == PIX_COLS·PIX_ROWS", PIX.length, PIX_COLS * PIX_ROWS);
{
  const e1 = sobelEdges();
  const e2 = sobelEdges();
  ok("sobelEdges() is deterministic: two calls deep-equal", JSON.stringify(e1) === JSON.stringify(e2));
  strictEq("sobelEdges().length == PIX_COLS·PIX_ROWS", e1.length, PIX_COLS * PIX_ROWS);
  ok(`sobelEdges() values sit on the 0..6 display scale (min ${Math.min(...e1)}, max ${Math.max(...e1)})`,
    e1.every((v) => Number.isInteger(v) && v >= 0 && v <= 6) && Math.max(...e1) > 0);
}
strictEq("detectBox() deep-equals the audited rect {x:396, y:188, w:186, h:186}",
  JSON.stringify(detectBox()), JSON.stringify({ x: 396, y: 188, w: 186, h: 186 }));
{
  /* independent recompute: bbox of the PIX ≥ 3 cluster (the kit's own
     mug-level legend: wall + handle + highlights) — never via detectBox */
  let c0 = PIX_COLS, r0 = PIX_ROWS, c1 = -1, r1 = -1;
  for (let r = 0; r < PIX_ROWS; r++) {
    for (let c = 0; c < PIX_COLS; c++) {
      if (PIX[r * PIX_COLS + c] < 3) continue;
      if (c < c0) c0 = c;
      if (c > c1) c1 = c;
      if (r < r0) r0 = r;
      if (r > r1) r1 = r;
    }
  }
  ok(`independent PIX≥3 cluster bbox = cols ${c0}..${c1} × rows ${r0}..${r1} and matches detectBox()`,
    c0 === 2 && c1 === 6 && r0 === 1 && r1 === 5
    && JSON.stringify(detectBox()) === JSON.stringify({ x: 320 + c0 * 38, y: 150 + r0 * 38, w: (c1 - c0) * 38 + 34, h: (r1 - r0) * 38 + 34 }));
}
{
  /* SAMPLES is not exported — parse the pairs from the scene source and
     index PIX exactly the way the scene's own label expression does */
  const s = src(join(SCENE_DIR, "rb-vision-scene.tsx")) ?? "";
  const line = s.split("\n").find((l) => l.includes("const SAMPLES")) ?? "";
  const pairs = [...line.matchAll(/\[\s*(\d+)\s*,\s*(\d+)\s*\]/g)].map((m) => [Number(m[1]), Number(m[2])]);
  strictEq("rb-vision-scene SAMPLES pairs (parsed from source)", JSON.stringify(pairs), JSON.stringify([[0, 0], [9, 3], [5, 6]]));
  ok("the scene prints each sample as PIX[r·PIX_COLS + c] (computed, not authored)",
    s.includes("{`${PIX[r * PIX_COLS + c]}`}") && pairs.length === 3);
  strictEq("the printed sample values ARE the PIX cells (audited 1/0/2)",
    JSON.stringify(pairs.map(([c, r]) => PIX[r * PIX_COLS + c])), JSON.stringify([1, 0, 2]));
}

/* ---------- D. METRE-VIEW PATTERN: fitView derives every robot view ---------- */
{
  const count = (f) => { const s = src(f); return s ? (s.match(/fitView\(/g) ?? []).length : -1; };
  strictEq("rb-fsm-scene: fitView( called exactly once (module-scope view)", count(join(SCENE_DIR, "rb-fsm-scene.tsx")), 1);
  strictEq("rb-ros-scene: fitView( called exactly once (module-scope view)", count(join(SCENE_DIR, "rb-ros-scene.tsx")), 1);
  strictEq("rb-safety-scene: fitView( called exactly twice (arm view + yard view, audited)", count(join(SCENE_DIR, "rb-safety-scene.tsx")), 2);
  strictEq("rb-ai-scene: fitView( called exactly twice (one per ArmGlyph panel, audited)", count(join(SCENE_DIR, "rb-ai-scene.tsx")), 2);
  strictEq("rb-see-think-act-scene: fitView( live in its kit pair (scene 0 + kit 2, audited)",
    count(join(SCENE_DIR, "rb-see-think-act-scene.tsx")) + count(join(SCENE_DIR, "rb-see-think-act-kit.tsx")), 2);
  for (const p of ["rb-fsm", "rb-see-think-act", "rb-safety", "rb-ros", "rb-ai"]) {
    const s = src(join(SCENE_DIR, `${p}-scene.tsx`)) ?? "";
    ok(`${p}-scene passes view={...} to its kit glyphs (the metre view reaches the draw)`, s.includes("view={"));
  }
}

/* ---------- E. LOOP CLOCKS: the six ambient DURs, pinned exactly ---------- */
const DUR_PINNED = { "rb-fsm": 24, "rb-see-think-act": 27, "rb-safety": 24, "rb-ros": 24, "rb-vision": 24, "rb-ai": 24 };
for (const [p, want] of Object.entries(DUR_PINNED)) {
  const s = src(join(LOOP_DIR, `${p}-loop.tsx`)) ?? "";
  const m = s.match(/const DUR = (\d+(?:\.\d+)?)/);
  ok(`${p}-loop: const DUR parses to a finite number`, !!m && Number.isFinite(Number(m[1])));
  if (m) strictEq(`${p}-loop: DUR == ${want} (pinned exactly as read from the tree)`, Number(m[1]), want);
}

/* ---------- F. FILE BUDGET: every six-concept file ≤ 400 lines ---------- */
let worst = { n: 0, f: "" };
for (const f of files) {
  const s = readFileSync(f, "utf8");
  const n = s.endsWith("\n") ? s.split("\n").length - 1 : s.split("\n").length; /* wc -l semantics */
  if (n > worst.n) worst = { n, f };
  ok(`${f.replace(`${ROOT}/`, "")} ≤ 400 lines (${n})`, n <= 400);
}
console.log(`— file budget: worst ${worst.n} lines (${worst.f.replace(`${ROOT}/`, "")}), ${files.length} files ≤ 400 —`);

process.exit(failures() === 0 ? 0 : 1);
