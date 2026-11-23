#!/usr/bin/env node
/* S148 — concept-of-path unit tests.
 *
 * The load-bearing assertion class: a shared-toolkit change MUST escalate to
 * the full catalog. "A toolkit change that fails to escalate is the silent
 * killer this system exists to prevent." The tests therefore pin BOTH the
 * behavior (mapping results) AND the data (the map file itself still carries
 * the escalation rules) — deleting the rule from path-map.json fails here
 * before it can ever produce a lying green slice in CI.
 *
 * Run: node tests/ci/concept-of-path.test.mjs   (exit 0 = all green)
 */

import assert from "node:assert/strict"; // S148 lesson: node:console.assert LOGS instead of throwing — a harness must throw
import { mapPaths, loadMap, MAP_PATH, MANIFEST_PATH } from "../../scripts/concept-of-path.mjs";
import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
const ALL = manifest.concepts.map((c) => c.id);
const N = ALL.length;
let pass = 0;
function ok(label, fn) {
  try {
    fn();
    pass++;
    console.log(`  ✓ ${label}`);
  } catch (e) {
    console.error(`  ✗ ${label}\n    ${e.message}`);
    process.exitCode = 1;
  }
}

console.log("S148 concept-of-path");

/* ---------- 1. THE escalation law ---------- */

ok("shared guided toolkit → FULL catalog (all 62)", () => {
  const r = mapPaths(["src/components/animations/shared.tsx"]);
  assert(r.mode === "full", `mode=${r.mode}`);
  assert(r.concepts.length === N && r.estimatedStates > 0, `concepts=${r.concepts.length}`);
});
ok("shared ambient toolkit → FULL catalog", () => {
  const r = mapPaths(["src/components/animations/ambient/shared.tsx"]);
  assert(r.mode === "full", `mode=${r.mode}`);
});
ok("player clock → FULL catalog", () => {
  const r = mapPaths(["src/hooks/usePlayer.ts"]);
  assert(r.mode === "full", `mode=${r.mode}`);
});
ok("search-index regeneration → FULL catalog (glossary/search touches everything by definition)", () => {
  const r = mapPaths(["src/lib/search-index.ts"]);
  assert(r.mode === "full", `mode=${r.mode}`);
});
ok("audit machinery → FULL catalog", () => {
  const r = mapPaths(["tests/audit/run-audit.mjs"]);
  assert(r.mode === "full", `mode=${r.mode}`);
});
ok("THE MUTATION GUARD: path-map.json still carries an escalation rule for the shared toolkit", () => {
  const map = loadMap();
  const escalateRules = map.rules.filter(
    (r) => r.scope === "all" && /animations\/(ambient\/)?shared\./.test(r.glob)
  );
  assert(
    escalateRules.length >= 2,
    `expected ≥2 toolkit-escalation rules (guided+ambient), found ${escalateRules.length} — the map lost its load-bearing beams`
  );
});

/* ---------- 2. concept-scoped mapping (manifest-validated) ---------- */

ok("guided scene → exactly its concept", () => {
  const r = mapPaths(["src/components/animations/networking/nat-scene.tsx"]);
  assert(r.mode === "slice" && r.concepts.length === 1 && r.concepts[0] === "nat", JSON.stringify(r.concepts));
});
ok("ambient loop → exactly its concept", () => {
  const r = mapPaths(["src/components/animations/ambient/networking/dns-loop.tsx"]);
  assert(r.mode === "slice" && r.concepts.join(",") === "dns", JSON.stringify(r.concepts));
});
ok("label pack → exactly its concept", () => {
  const r = mapPaths(["src/components/animations/python/py-lists-labels.ts"]);
  assert(r.concepts.join(",") === "py-lists", JSON.stringify(r.concepts));
});
ok("content record → its concept, module capture cross-checked", () => {
  const r = mapPaths(["src/content/networking/nat.ts"]);
  assert(r.concepts.join(",") === "nat", JSON.stringify(r.concepts));
});
ok("teaching contract → its concept", () => {
  const r = mapPaths(["contracts/tls.json"]);
  assert(r.concepts.join(",") === "tls", JSON.stringify(r.concepts));
});
ok("scene file naming an unknown concept → falls through to the module sweep (over-approximation, safe direction)", () => {
  const r = mapPaths(["src/components/animations/networking/no-such-concept-scene.tsx"]);
  const netIds = manifest.concepts.filter((c) => c.module === "networking").map((c) => c.id).sort();
  assert(r.mode === "slice" && r.concepts.join(",") === netIds.join(","), `mode=${r.mode} n=${r.concepts.length}`);
  assert(r.matches[0].glob.endsWith(":module/**"), JSON.stringify(r.matches[0]));
});
ok("scene file with a LYING module directory (id exists elsewhere) → sweep catches it, safe direction", () => {
  // py-lists lives under python/ — placing it under networking/ must not produce a false 1-concept slice
  const r = mapPaths(["src/components/animations/networking/py-lists-scene.tsx"]);
  const netIdsHere = manifest.concepts.filter((c) => c.module === "networking").map((c) => c.id).sort();
  assert(r.mode === "slice" && r.concepts.join(",") === netIdsHere.join(","), `mode=${r.mode} n=${r.concepts.length}`);
});

/* ---------- 3. module-scope mapping ---------- */

ok("quiz bank → whole module (documented over-approximation)", () => {
  const r = mapPaths(["src/content/quizzes/python-b.ts"]);
  const pyIds2 = manifest.concepts.filter((c) => c.module === "python").map((c) => c.id);
  assert(r.mode === "slice" && r.concepts.join(",") === [...pyIds2].sort().join(","), `got ${r.concepts.length}, want ${pyIds2.length}`);
});
ok("module animation directory sweep → that module", () => {
  const r = mapPaths(["src/components/animations/robotics/README.md"]);
  const rbIds = manifest.concepts.filter((c) => c.module === "robotics").map((c) => c.id).sort();
  assert(r.mode === "slice" && r.concepts.join(",") === rbIds.join(","), `got ${r.concepts.length}`);
});

/* ---------- 4. union + none + unknown ---------- */

ok("mixed paths union into one slice", () => {
  const r = mapPaths(["contracts/dns.json", "src/components/animations/ambient/networking/dns-loop.tsx"]);
  assert(r.mode === "slice" && r.concepts.join(",") === "dns", JSON.stringify(r.concepts));
});
ok("docs-only → none (explicitly mapped, audit skipped)", () => {
  const r = mapPaths(["docs/architecture.md"]);
  assert(r.mode === "none" && r.concepts.length === 0, `mode=${r.mode}`);
});
ok("unknown path outside any rule → FULL (fail-open direction)", () => {
  const r = mapPaths(["some/brand/new/dir/thing.xyz"]);
  assert(r.mode === "full" && r.unknownPaths[0] === "some/brand/new/dir/thing.xyz", JSON.stringify(r.unknownPaths));
});
ok("mixed known+unknown → FULL (one unknown poisons the slice toward safety)", () => {
  const r = mapPaths(["contracts/dns.json", "mystery.txt"]);
  assert(r.mode === "full", `mode=${r.mode}`);
});
ok("state estimate equals the canonical state math for the full catalog", () => {
  const r = mapPaths(["src/components/animations/shared.tsx"]);
  // canonical proof anchor: the full-catalog run (45 concepts, current scene mix —
  // PY2: py-libraries bespoke scene + 12s loop raised 6436 → 6444;
  // D4: rb-ik loop rebuilt on the kit solver (61 keyTimes, 24s, singular chip) raised 6444 → 6540;
  // D5: rb-kinematics rebuilt on the kit (chain-of-rotations step added, 24s one-joint loop) raised 6540 → 6636;
  // D5 correction: Director's manifest regen 509a959 counted the new rb-kinematics
  // chain-of-rotations step (steps 5 → 6), guided states 2 langs × 6 steps × 5 ts = 60 not 50,
  // so the true full-catalog value is 6636 → 6646; motion-map ratchet verified not loosened (1422 known, 0 new))
  // D6: rb-localization rebuilt on the pure filter (room + 200-tick cloud + 5 re-authored steps,
  // loop rebuilt 12s → 32s with 65-keyTimes 4-cycle kidnap clock + 390 composition) raised 6646 → 6806;
  // motion-map ratchet TIGHTENED: 1422 → 1405 known, 0 new (5 movers claimed via declared
  // motionIdeas filter-cycle/cloud-morph; the rest of the old scene's fades retired with the rewrite))
  // D7: rb-slam rebuilt per §5 (grid + drift + pose-graph closure; loop rebuilt 12s → 24s:
  // loop states 2 langs × 97 ticks vs 49) raised 6806 → 6902 (+96 = 2 langs × 48 ticks);
  // motion-map ratchet TIGHTENED: 1405 → 1386 known, 0 new (rover translate+rotate, node snap
  // and chord dash claimed via declared motionIdeas patrol-drive/loop-snap/drift-bend;
  // the refresh drops the old rb-slam scene's retired entries)
  // D8: rb-frames rebuilt on the kit (SE2 transform chain + live P readouts, 24s closed-lap loop) raised 6902 → 6998)
  // D9: rb-planning rebuilt on the pure A* (frontier replay scene, generated 24s
  // loop, 390 composition) raised 6998 → 7094 (+96); motion-map ratchet TIGHTENED:
  // 1386 → 1368 known, 0 new, 0 tombstones (8 movers claimed via declared
  // astar-cycle ideas; D6's two tombstoned claims relocated to lawful parents))
  // D10: rb-sensors rebuilt on the pure module (5 sensors with live geometric
  // readings + noise scatter, loop rebuilt 12s → 28s: loop states 2 langs ×
  // 113 ticks vs 49) raised 7094 → 7222 (+128 = 2 langs × 64 ticks) — w2, cd4d823)
  // D12: rb-pid rebuilt on the real plant sim (400-step series in the scene, stacked
  // contribution traces, 24s settle loop with 28 keyTimes) raised 7222 → 7318 (+96))
  // D11: rb-actuators rebuilt on the pure signal mappings (cutaway scene with
  // synced scopes, generated 24s three-panel loop, 390 composition) raised 7318 → 7414 (+96);
  // motion-map ratchet: the loop's caption Timeds baselined, movers claimed via signal-drive)
  // D16-nat: the translation-table scene (per-flow rows + inverse lookup) + the 24s
  // table loop raised 7414 → 7510 (+96))
  // D14-py: the py-loops/py-functions/py-tuples/py-dicts/py-oop loops rebuilt
  // on the §6 24 s standard (one clock each, pure src/lib/python/*-clock
  // modules; gen-concept-manifest now chases the period through the clock
  // modules' import chain — the D14 extractor fix) raised 7510 → 8246
  // (+736 = the five loops' full-cycle guided states at 24 s))
  // D14-py batch 2: the remaining eight python loops rebuilt on the same
  // 24 s standard (conditions, exceptions, files, lists, modules, sets,
  // types, operators — each with its pure clock module + law test wired
  // into test:ci) raised 8246 → 9798 (+1552 = the eight full-cycle
  // guided states at 24 s))
  // w3 firewall moved to the 24 s standard (director 1cd4ac7 regenerated
  // the concept-manifest) raised 9798 → 9990 (+192, one 24 s loop))
  // D14-py: py-libraries rebuilt on the need→import→call→answer cycle
  // (its period was already 24 s — the manifest reconciled, no bump)
  // D14-py: py-variables rebuilt on the §6 24 s standard (bind→rebind
  // lifecycle with its pure variables-clock module + law test wired
  // into test:ci) raised 10086 → 10198 (+112 = 2 langs × 56 ticks,
  // 10 s → 24 s))
  // Director merge of D15/D17/D18/D19 lanes + loop rebuilds raised 10198 → 11110 (+912); full test:ci run on int verified the new value
  assert(r.estimatedStates === 11110, `estimatedStates=${r.estimatedStates}`);
});

/* ---------- 5. first-match-wins determinism ---------- */

ok("specific rule beats the general src/** sweep (scene file does NOT escalate)", () => {
  const map = JSON.parse(readFileSync(MAP_PATH, "utf8"));
  const iScene = map.rules.findIndex((r) => r.glob.includes(":id-scene.tsx"));
  const iAll = map.rules.findIndex((r) => r.glob === "src/**");
  assert(iScene !== -1 && iAll !== -1 && iScene < iAll, "map order broken: :id-scene rule must precede src/**");
});
ok("multi-capture segment: `:id-loop.tsx` captures hyphenated ids correctly (py-lists)", () => {
  const r = mapPaths(["src/components/animations/ambient/python/py-lists-loop.tsx"]);
  assert(r.concepts.join(",") === "py-lists", JSON.stringify(r.concepts));
});
ok("engine honors first-match-wins regardless of array order", () => {
  const r = mapPaths(["src/components/animations/networking/nat-scene.tsx"]);
  assert(r.matches[0].glob.includes(":id-scene"), JSON.stringify(r.matches[0]));
});

console.log(`\n${pass} assertions green${process.exitCode ? " — FAILURES ABOVE" : ""}`);
process.exit(process.exitCode ?? 0);
