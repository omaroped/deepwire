#!/usr/bin/env node
/* Publish the canonical audit report from an audit-merge verdict (S181/S145):
 *   - canonical/<sha>/report.json rebuilt from merged-<ts>-<sha>.json
 *     (the shard run dirs rotate away — the merge verdict is the evidence)
 *   - report.md + summary.json following the canonical/701205c shape
 *   - repoints reports/LATEST.json at canonical/<sha> (gate-matrix source)
 * Usage: node scripts/w1-publish-canonical.mjs --commit=d6cb19b --shards=9
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const REPORTS = path.join(ROOT, "tests", "audit", "reports");

const argv = process.argv.slice(2);
const flag = (n) => argv.find((a) => a.startsWith(`--${n}=`));
const val = (n, d) => (flag(n) ? flag(n).split("=").slice(1).join("=") : d);
const COMMIT = val("commit", "");
if (!COMMIT) { console.error("✗ --commit=<short-sha> required"); process.exit(2); }

const mergedFiles = fs.readdirSync(REPORTS).filter((f) => f.startsWith(`merged-`) && f.endsWith(`-${COMMIT}.json`));
if (mergedFiles.length !== 1) {
  console.error(`✗ expected 1 merged verdict for ${COMMIT}, found: ${mergedFiles.join(", ")}`);
  process.exit(1);
}
const m = JSON.parse(fs.readFileSync(path.join(REPORTS, mergedFiles[0]), "utf8"));
if (m.verdict !== "all-shards-proven") {
  console.error(`✗ merged verdict is "${m.verdict}" — refusing to publish`);
  process.exit(1);
}
const unionConcepts = [...new Set(m.shardRows.flatMap((r) => r.concepts ?? []))].sort();
if (unionConcepts.length !== m.expectedConcepts || m.unionConcepts !== m.expectedConcepts) {
  console.error(`✗ union ${unionConcepts.length}/${m.unionConcepts} ≠ catalog ${m.expectedConcepts}`);
  process.exit(1);
}

const canonical = {
  generatedAt: new Date().toISOString(),
  commit: m.commit,
  mergeEvidence: mergedFiles[0],
  conceptsTotal: m.expectedConcepts,
  concepts: unionConcepts,
  langs: ["ar", "en"],
  stepT: [0, 0.25, 0.5, 0.75, 1],
  loopPhases: "0.25s×full-period",
  shards: m.shardRows.map((r) => ({ shard: r.shard, dir: r.dir, states: r.states, violations: r.violations })),
  totalStates: m.actualStates,
  violations: [],
  durationSec: Number(m.shardRows.reduce((a, r) => a + (r.durationSec ?? 0), 0).toFixed(1)),
};

const canonDir = path.join(REPORTS, "canonical", COMMIT);
fs.mkdirSync(canonDir, { recursive: true });
fs.writeFileSync(path.join(canonDir, "report.json"), JSON.stringify(canonical, null, 2));

const md = [];
md.push(`# Canonical Audit — ${COMMIT} (sharded full catalog)`);
md.push("");
md.push(`- generated: ${canonical.generatedAt}`);
md.push(`- states: ${m.actualStates} · violations: 0 · concepts: ${unionConcepts.length}/45`);
md.push(`- state space: guided steps × stepT ∈ {0, 0.25, 0.5, 0.75, 1} + loop phases (0.25s×full-period) × ar,en`);
md.push(`- shards (S144 deterministic, S145 merge-verified "${m.verdict}"): ${m.shardRows.map((r) => `s${r.shard}=${r.states}`).join(" ")}`);
md.push(`- merge evidence: ${mergedFiles[0]} (Σ states === state-math, union === catalog)`);
md.push("");
fs.writeFileSync(path.join(canonDir, "report.md"), md.join("\n") + "\n");

fs.writeFileSync(path.join(canonDir, "summary.json"), JSON.stringify({
  gate: "audit", status: "VERIFIED", commit: m.commit, date: canonical.generatedAt,
  states: m.actualStates, violations: 0, durationSec: canonical.durationSec,
  concepts: unionConcepts.length, langs: canonical.langs,
  evidence: `canonical/${COMMIT}/report.json (+ report.md), merge verdict ${mergedFiles[0]}`,
  notes: "W1 refresh: sharded full-catalog audit at the 45-concept catalog; 0 violations across all 9 shards",
}, null, 2));

fs.writeFileSync(path.join(REPORTS, "LATEST.json"), JSON.stringify({
  type: "audit", dir: `canonical/${COMMIT}`, commit: m.commit, shard: null,
  states: m.actualStates, violations: 0, durationSec: canonical.durationSec,
  generatedAt: canonical.generatedAt,
}, null, 2));

console.log(`✓ canonical/${COMMIT}: ${m.actualStates} states, 0 violations, ${unionConcepts.length} concepts`);
console.log(`✓ LATEST.json → canonical/${COMMIT}`);
