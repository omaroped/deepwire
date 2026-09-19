#!/usr/bin/env node
/**
 * release-notes.mjs — provenance in miniature (master plan S061).
 *
 * Generates RELEASE.provenance.json {tag, sha, bunVersion, nodeVersion, date, gates}
 * + prints release notes (commits since last tag + gate outputs). The rc tag embeds
 * the machine-parseable gate summary in its message (S060); this script is the
 * structured companion attached to the GitHub Release (S062).
 *
 * Usage: node scripts/release-notes.mjs [tag]
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const git = (a) => execSync(`git ${a}`, { cwd: ROOT, encoding: "utf8" }).trim();

const tag = process.argv[2] ?? `v0.9.0-rc${process.env.RC_N ?? 1}`;
const sha = git("rev-parse HEAD");
const since = (() => {
  try { return git("describe --tags --abbrev=0 HEAD^"); } catch { return null; }
})();

const commits = since
  ? git(`log --oneline ${since}..HEAD`)
  : git("log --oneline -30");

const bunV = (() => { try { return execSync("bun --version", { encoding: "utf8" }).trim(); } catch { return "n/a"; } })();
const nodeV = process.version;
const date = new Date().toISOString();

/* gate outputs: read from the canonical evidence + counts (never re-run gates here) */
let gates = {};
try { gates = JSON.parse(fs.readFileSync(path.join(ROOT, "docs", "counts.json"), "utf8")); } catch {}

const provenance = {
  tag,
  sha,
  date,
  toolchain: { bun: bunV, node: nodeV },
  gates: {
    auditStates: gates.auditStates ?? null,
    auditViolations: gates.auditViolations ?? null,
    auditDir: gates.auditDir ?? null,
    quizQuestions: gates.quizQuestions ?? null,
    concepts: gates.concepts ?? null,
    contracts: gates.contracts ?? null,
    goldens: gates.goldens ?? null,
    initialJsKb: gates.initialJsKb ?? null,
  },
  commitCount: commits.split("\n").length,
};

fs.writeFileSync(path.join(ROOT, "RELEASE.provenance.json"), JSON.stringify(provenance, null, 2) + "\n");

console.log(`# Release ${tag}`);
console.log(`- commit: ${sha.slice(0, 7)} · ${date} · bun ${bunV} / node ${nodeV}`);
console.log(`\n## Commits since ${since ?? "(start)"}`);
console.log(commits);
console.log(`\n## Gate summary (from docs/counts.json — evidence in tests/audit/reports)`);
for (const [k, v] of Object.entries(provenance.gates)) console.log(`- ${k}: ${v ?? "n/a"}`);
console.log(`\nRELEASE.provenance.json written — attach to the GitHub Release (S062).`);
