#!/usr/bin/env node
/* S150 — provable slicing: a slice must be PROVABLY the slice.
 *
 * Runs the real audit on TWO pinned concepts and asserts, against the
 * canonical state math (tests/audit/state-math.mjs — the ONE definition),
 * that the produced report is EXACTLY the requested subset:
 *
 *   1. report.concepts                === the requested ids (set equality)
 *   2. report.coverage.mode           === "slice"          (S149 confession)
 *   3. report.coverage.proven         === "slice (2/<catalog>)"
 *   4. report.totalStates             === expectedStates({concepts}).total
 *   5. report.coverage.conceptCount   === 2
 *
 * If a slice could silently audit more (wasted minutes) or fewer (a LYING
 * green fast path), assertion 4 catches it: the logged state count must be
 * the manifest-derived number, not an approximation.
 *
 * Usage:
 *   AUDIT_BASE_URL=http://localhost:3100 node scripts/audit-slice-proof.mjs
 *   node scripts/audit-slice-proof.mjs --concepts=dns,tls [--keep]   (default: dns,tls)
 * Exit: 0 = proof holds, 1 = any assertion failed, 2 = setup error.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, rmSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve, join } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const RUNNER = join(ROOT, "tests/audit/run-audit.mjs");
const MANIFEST_PATH = join(ROOT, "tests/audit/concept-manifest.json");
const REPORTS = join(ROOT, "tests/audit/reports");

const argv = process.argv.slice(2);
const get = (name, dflt = null) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : dflt;
};
const keep = argv.includes("--keep");
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3000";

const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
const CATALOG = manifest.concepts.map((c) => c.id);

/* pinned deterministic pair — recorded here so every run proves the same
   slice (dns = long loop period, tls = standard; different state weights) */
const PAIR = get("--concepts", "dns,tls").split(",").map((s) => s.trim()).filter(Boolean);
if (PAIR.length !== 2) {
  console.error(`✗ slice proof needs exactly 2 concepts (got ${PAIR.length})`);
  process.exit(2);
}
const unknown = PAIR.filter((id) => !CATALOG.includes(id));
if (unknown.length) {
  console.error(`✗ unknown concepts: ${unknown.join(", ")}`);
  process.exit(2);
}

/* canonical expectation — imported, never re-derived by hand */
const { expectedStates } = await import(join(ROOT, "tests/audit/state-math.mjs"));
const expected = expectedStates(manifest, { concepts: PAIR });

const before = existsSync(REPORTS) ? new Set(readdirSync(REPORTS)) : new Set();
console.log(`▶ S150 slice proof — concepts=${PAIR.join(",")} expected=${expected.total} states @ ${BASE_URL}`);
let reportDir;
try {
  execFileSync("node", [RUNNER, `--concepts=${PAIR.join(",")}`], {
    stdio: ["ignore", "ignore", "inherit"], // runner's stderr carries harness errors
    env: { ...process.env, AUDIT_BASE_URL: BASE_URL },
    cwd: ROOT,
    timeout: 20 * 60 * 1000,
  });
} catch (e) {
  console.error(`✗ audit run failed: ${e.message}`);
  process.exit(1);
}

const fresh = readdirSync(REPORTS, { withFileTypes: true })
  .filter((e) => e.isDirectory() && !before.has(e.name))
  .map((e) => e.name); // ROTATION.json is a FILE the runner rewrites each run — directories are reports
if (fresh.length !== 1) {
  console.error(`✗ expected exactly 1 new report dir, got ${fresh.length}: ${fresh.join(", ")}`);
  process.exit(1);
}
reportDir = join(REPORTS, fresh[0]);
const report = JSON.parse(readFileSync(join(reportDir, "report.json"), "utf8"));

let fail = 0;
const check = (label, cond, detail) => {
  if (cond) console.log(`  ✓ ${label}${detail ? ` — ${detail}` : ""}`);
  else {
    fail++;
    console.error(`  ✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
};

check("report.concepts is exactly the requested slice", JSON.stringify([...report.concepts].sort()) === JSON.stringify([...PAIR].sort()), report.concepts.join(","));
check("coverage.mode = slice (the S149 confession exists)", report.coverage?.mode === "slice", report.coverage?.mode);
check(`coverage.proven = slice (2/${CATALOG.length})`, report.coverage?.proven === `slice (2/${CATALOG.length})`, report.coverage?.proven);
check("coverage.conceptCount = 2", report.coverage?.conceptCount === 2, String(report.coverage?.conceptCount));
check(`totalStates = manifest-derived ${expected.total} (the fast path is not a lie)`, report.totalStates === expected.total, `report=${report.totalStates} expected=${expected.total}`);
check("violationCount is a number (the run completed reporting)", Number.isInteger(report.violationCount), String(report.violationCount));
check("no shard metadata (unsliced run)", report.shard === null || report.shard === undefined, String(report.shard));

if (!keep) rmSync(reportDir, { recursive: true, force: true });

if (fail) {
  console.error(`\n✗ S50 PROOF FAILED — ${fail} assertion(s)`);
  process.exit(1);
}
console.log(`\n✓ SLICE PROOF: --concepts=${PAIR.join(",")} produced EXACTLY ${report.totalStates} states (${expected.perConcept[PAIR[0]]}+${expected.perConcept[PAIR[1]]}) — the slice is provably the slice`);
