#!/usr/bin/env node
/**
 * session-guard.mjs — the last action of every session (master plan S059).
 *
 * Fails (exit 1) when:
 *   - the working tree is dirty (uncommitted changes), or
 *   - there are unpushed commits AND a remote is configured.
 * With no remote configured (S041 pending), unpushed is a WARN, not a fail —
 * the plan's clean-tree law is enforced; the push law activates with the origin.
 *
 * Usage: node scripts/session-guard.mjs   (documented in AGENTS/PROGRESS)
 */
import { execSync } from "node:child_process";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const git = (args) => execSync(`git ${args}`, { cwd: ROOT, encoding: "utf8" }).trim();

let failures = 0;
const warn = (m) => console.warn(`  ⚠ ${m}`);
const fail = (m) => { console.error(`  ✗ ${m}`); failures++; };

console.log("session-guard — verifying session end state");

/* 1. clean tree */
const status = git("status --porcelain=v1 -uall");
if (status.length > 0) {
  const lines = status.split("\n");
  fail(`working tree is DIRTY — ${lines.length} path(s), commit or stash before leaving:`);
  for (const l of lines.slice(0, 20)) console.error(`    ${l}`);
  if (lines.length > 20) console.error(`    … ${lines.length - 20} more`);
} else {
  console.log("  ✓ working tree clean");
}

/* 2. unpushed commits */
const remotes = git("remote").length;
const head = git("rev-parse --short HEAD");
const branch = git("rev-parse --abbrev-ref HEAD");
if (remotes === 0) {
  warn(`no remote configured yet (S041) — ${head} on ${branch} is committed locally only; create the origin and push`);
} else {
  try {
    git(`fetch --quiet`);
    const unpushed = git(`rev-list --count origin/${branch}..${branch}`);
    if (Number(unpushed) > 0) fail(`${unpushed} unpushed commit(s) on ${branch} — push before leaving`);
    else console.log(`  ✓ ${branch} pushed (origin up to date)`);
  } catch (e) {
    fail(`could not verify push state: ${e.message.split("\n")[0]}`);
  }
}

/* 3. uncommitted generated files (stale-manifest class, S058) */
try {
  const diff = git("diff --stat");
  if (diff.length > 0) fail(`generated-file drift (run manifest:gen/search:gen and commit): ${diff.split("\n")[0]}`);
} catch { /* covered by clean-tree check */ }

/* 4. tags reachable? informational */
const tags = git("tag --points-at HEAD");
if (tags) console.log(`  ℹ HEAD carries tag(s): ${tags.split("\n").join(", ")}`);

if (failures > 0) {
  console.error(`\nsession-guard: ${failures} failure(s) — the session is NOT closed.`);
  process.exit(1);
}
console.log(`\nsession-guard: PASS — HEAD ${head} on ${branch} is committed${remotes ? " and pushed" : " (push pending S041)"}.`);
