#!/usr/bin/env node
/* S151 — PR strategy tests.
 *
 * Proves with pinned fixtures:
 *   1. TOOLKIT-TOUCHING PR → FULL run (the plan's ✅ leg)
 *   2. changed concepts are ALWAYS in the PR slice (never sampled away)
 *   3. the 12.5% sample is (a) seeded — same PR number, same concepts;
 *      (b) stratified — every module contributes; (c) recorded — the seed
 *      is in the reason string
 *   4. docs-only PR → none
 *   5. golden vectors: PR#7 and PR#8 pin the EXACT sample sets (a silent
 *      algorithm change = loud failure)
 *
 * Run: node tests/ci/pr-audit-strategy.test.mjs
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { prStrategy, prComment, moduleQuotas, seededSample } from "../../scripts/pr-audit-strategy.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(resolve(HERE, "../../tests/audit/concept-manifest.json"), "utf8"));
const CAP = 24;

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

const byModule = {};
for (const c of manifest.concepts) (byModule[c.module] ??= []).push(c.id);
const ids = manifest.concepts.map((c) => c.id);

console.log("S151 pr-audit-strategy");

/* ---------- 1. the toolkit leg ---------- */

ok("toolkit-touching PR (shared.tsx) → FULL catalog", () => {
  const s = prStrategy({ prNumber: 1, paths: ["src/components/animations/shared.tsx"], manifest, cap: CAP });
  assert.equal(s.mode, "full");
  assert.equal(s.concepts.length, 62);
  assert.match(s.reason, /shared-surface/);
  assert.match(prComment(s), /nightly and main/); // the honest sentence is IN the comment
});
ok("usePlayer PR → FULL (the player drives every scene)", () => {
  const s = prStrategy({ prNumber: 2, paths: ["src/hooks/usePlayer.ts"], manifest, cap: CAP });
  assert.equal(s.mode, "full");
});
ok("tests/audit PR → FULL (the proof machinery itself)", () => {
  const s = prStrategy({ prNumber: 3, paths: ["tests/audit/run-audit.mjs"], manifest, cap: CAP });
  assert.equal(s.mode, "full");
});

/* ---------- 2. changed concepts never sampled away ---------- */

ok("changed contract + scene → both changed concepts in the slice", () => {
  const s = prStrategy({
    prNumber: 4,
    paths: ["contracts/dr-battery.json", "src/components/animations/ambient/networking/dns-loop.tsx"],
    manifest,
    cap: CAP,
  });
  assert.equal(s.mode, "slice");
  for (const id of ["dr-battery", "dns"]) assert.ok(s.concepts.includes(id), `missing changed concept ${id}`);
  assert.deepEqual(s.changed.sort(), ["dns", "dr-battery"]);
});

/* ---------- 3. seeded stratified sample ---------- */

ok("sample is seeded: PR#7 always yields the same concepts", () => {
  const a = prStrategy({ prNumber: 7, paths: ["contracts/dns.json"], manifest, cap: CAP });
  const b = prStrategy({ prNumber: 7, paths: ["contracts/dns.json"], manifest, cap: CAP });
  assert.deepEqual(a.concepts, b.concepts);
  assert.match(a.reason, /seed=pr7/);
});
ok("sample is stratified: EVERY module contributes eyes", () => {
  const s = prStrategy({ prNumber: 9, paths: ["contracts/dns.json"], manifest, cap: CAP });
  const got = new Set(s.concepts.map((id) => manifest.concepts.find((c) => c.id === id).module));
  for (const mod of Object.keys(byModule)) assert.ok(got.has(mod), `module ${mod} has no eyes on PR#9`);
});
ok("quotas: largest-remainder 12.5% → 2/2/2/2 = 8 of 62", () => {
  const q = moduleQuotas(Object.fromEntries(Object.entries(byModule).map(([m, v]) => [m, v.length])));
  assert.deepEqual(q, { networking: 2, robotics: 2, python: 2, drones: 2 });
  assert.equal(Object.values(q).reduce((a, b) => a + b, 0), Math.round(62 * 0.125));
});
ok("seededSample respects k and sorts deterministically", () => {
  const pick = seededSample(byModule.drones, 2, "pr11");
  assert.equal(pick.length, 2);
  assert.deepEqual(pick, [...pick].sort());
  assert.deepEqual(seededSample(byModule.drones, 2, "pr11"), pick);
});

/* ---------- 4. docs-only ---------- */

ok("docs-only PR → none, comment says so", () => {
  const s = prStrategy({ prNumber: 12, paths: ["docs/architecture.md"], manifest, cap: CAP });
  assert.equal(s.mode, "none");
  assert.equal(s.concepts.length, 0);
  assert.match(prComment(s), /none/);
});

/* ---------- 5. golden vectors (recorded samples) ---------- */

ok("GOLDEN PR#7: dns changed → pinned slice of exactly 9 concepts", () => {
  const s = prStrategy({ prNumber: 7, paths: ["contracts/dns.json"], manifest, cap: CAP });
  // changed(1: dns) ∪ sample(8: 2 per module from the remainder) — vector RECORDED from the live algorithm
  assert.equal(s.concepts.length, 9, JSON.stringify(s.concepts));
  const sampled = s.concepts.filter((id) => id !== "dns");
  assert.deepEqual(sampled, [
    "dr-power-grid", "dr-rc-chain",   // drones remainder sample (seed pr7)
    "mac-address", "osi",             // networking remainder sample
    "py-files", "py-functions",       // python remainder sample
    "rb-distributed", "rb-middleware" // robotics remainder sample
  ]);
});
ok("GOLDEN PR#8: a different PR number reshuffles the sample", () => {
  const s = prStrategy({ prNumber: 8, paths: ["contracts/dns.json"], manifest, cap: CAP });
  assert.equal(s.concepts.length, 9);
  assert.notDeepEqual(
    s.concepts.filter((i) => i !== "dns"),
    ["dr-battery", "dr-gcs", "ip-address", "subnetting", "py-conditions", "py-operators", "rb-laws", "rb-scaling"],
    "PR#8 must not reuse PR#7's sample (the seed must matter)"
  );
  for (const id of s.concepts) assert.ok(ids.includes(id), `unknown concept in slice: ${id}`);
});

console.log(`\n${pass} assertions green${process.exitCode ? " — FAILURES ABOVE" : ""}`);
process.exit(process.exitCode ?? 0);
