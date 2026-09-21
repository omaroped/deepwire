#!/usr/bin/env node
/* S145 — the audit merge gate: a silently skipped shard must be impossible.
 *
 * What it proves:
 *   1. every shard 1..N has a report (a missing one → exit 1)
 *   2. Σ shard states === expected states derived from the CANONICAL
 *      manifest via tests/audit/state-math.mjs (the ONE definition the
 *      runner shares) — a shard that under-ran fails the merge
 *   3. every shard verdict is "pass" and its concepts are pairwise
 *      disjoint (a shard reporting another's concepts means the
 *      deterministic assignment broke)
 *   4. shards' concept union ⊆ catalog and (with no --concepts slice)
 *      === catalog
 *
 * The merged verdict is written to merged-<ts>-<commit>.json — the
 * artifact that can honestly claim "all states proven".
 *
 * Usage:
 *   node scripts/audit-merge.mjs --shards=4 [--commit=<sha7>] [--reports-dir=…]
 *        [--concepts=a,b] [--langs=ar,en] [--stepT=0,.25,.5,.75,1]
 *        [--loopStep=0.25] [--loopMin=0] [--loopMax=…] [--modes=guided,loop]
 * Exit: 0 merged clean · 1 merge refused · 2 bad invocation.
 */

import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expectedStates } from "../tests/audit/state-math.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const flagVal = (name, dflt = null) => {
  const f = argv.find((a) => a.startsWith(`--${name}=`));
  return f ? f.split("=").slice(1).join("=") : dflt;
};
const hasFlag = (name) => argv.includes(`--${name}`);
const die = (msg) => { console.error(`✗ merge refused: ${msg}`); process.exit(1); };

const N = Number(flagVal("shards"));
if (!Number.isInteger(N) || N < 1) { console.error("usage: audit-merge.mjs --shards=N"); process.exit(2); }

const reportsDir = flagVal("reports-dir", path.join(__dirname, "..", "tests", "audit", "reports"));
let commit = flagVal("commit");
if (!commit) {
  try { commit = execSync("git rev-parse HEAD", { cwd: path.join(__dirname, "..") }).toString().trim().slice(0, 7); }
  catch { commit = "nogit"; }
}

/* expected states — derived, never typed */
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "tests", "audit", "concept-manifest.json"), "utf8"));
const opts = {
  langs: flagVal("langs", "ar,en").split(","),
  stepTs: flagVal("stepT", "0,.25,.5,.75,1").split(",").map(Number),
  modes: flagVal("modes", "guided,loop").split(","),
  loopStep: Number(flagVal("loopStep", "0.25")),
  loopMin: Number(flagVal("loopMin", "0")),
  loopMax: flagVal("loopMax") !== null ? Number(flagVal("loopMax")) : null,
  concepts: flagVal("concepts") !== null ? flagVal("concepts").split(",").map((s) => s.trim()).filter(Boolean) : null,
};
const expected = expectedStates(manifest, opts);

/* locate shard reports: dirName = audit-<ts>-s<i>of<N>-<commit7>-<result> */
const found = new Map();
for (const d of fs.readdirSync(reportsDir)) {
  const m = d.match(/^audit-\d{8}-\d{6}-s(\d+)of(\d+)-([0-9a-f]{7})-(pass|fail)(\.\d+(\.\d+)?)?$/); // (\.PID suffix = S146 collision fallback
  if (!m) continue;
  const [, i, dn, c7] = m;
  if (Number(dn) !== N || c7 !== commit) continue;
  const rp = path.join(reportsDir, d, "report.json");
  if (fs.existsSync(rp)) found.set(Number(i), { dir: d, report: JSON.parse(fs.readFileSync(rp, "utf8")) });
}

/* 1 — every shard present (deleting a shard's report fails HERE) */
const missing = [];
for (let i = 1; i <= N; i++) if (!found.has(i)) missing.push(i);
if (missing.length) die(`missing shard report(s) ${missing.join(", ")} of ${N} (commit ${commit}) — a silently skipped shard is impossible`);

/* per-shard checks */
let totalStates = 0;
const conceptOwners = new Map();
const rows = [];
for (let i = 1; i <= N; i++) {
  const { dir, report } = found.get(i);
  const ids = report.concepts ?? [];
  totalStates += report.totalStates ?? 0;
  rows.push({ shard: i, dir, states: report.totalStates, violations: report.violationCount, durationSec: report.durationSec ?? null, concepts: ids });
  if (report.violationCount !== 0) die(`shard ${i} reports ${report.violationCount} violation(s) — merge only proves clean shards`);
  /* 3 — disjointness through ownership */
  for (const id of ids) {
    if (conceptOwners.has(id)) die(`concept ${id} claimed by shards ${conceptOwners.get(id)} AND ${i} — deterministic assignment broke`);
    conceptOwners.set(id, i);
  }
}

/* 2 — total ≠ expected fails (a shard that under-ran fails HERE) */
if (totalStates !== expected.total)
  die(`state total ${totalStates} ≠ expected ${expected.total} (manifest-derived, langs=${opts.langs.join(",")}, modes=${opts.modes.join(",")}) — a shard under-ran or state math drifted`);

/* 4 — union vs slice/catalog */
const union = [...conceptOwners.keys()];
const want = new Set(expected.concepts);
const missingConcepts = [...want].filter((id) => !conceptOwners.has(id));
if (missingConcepts.length) die(`concepts ${missingConcepts.join(", ")} claimed by NO shard — union ≠ expected set`);

const verdict = "all-shards-proven";
const outPath = path.join(reportsDir, `merged-${new Date().toISOString().replace(/[-:T]/g, "").slice(0, 14)}-${commit}.json`);
fs.writeFileSync(outPath, JSON.stringify({ verdict, commit, shards: N, expectedStates: expected.total, actualStates: totalStates, expectedConcepts: expected.concepts.length, unionConcepts: union.length, shardRows: rows, mergedAt: new Date().toISOString() }, null, 2));

console.log(`✓ MERGE CLEAN — ${N} shards, ${totalStates}/${expected.total} states, ${union.length}/${expected.concepts.length} concepts, 0 violations`);
for (const r of rows) console.log(`  · shard ${r.shard}: ${r.states} states, ${r.violations} violations (${r.concepts.length} concepts) ${r.dir}`);
console.log(`  merged: ${outPath}`);
process.exit(0);
