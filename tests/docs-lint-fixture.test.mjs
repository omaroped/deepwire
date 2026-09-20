/**
 * docs-lint fixture test (S028) — a gate that can't fail is decor.
 * Run: bun test tests/docs-lint-fixture.test.mjs
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const FIXDIR = path.join(ROOT, "tool-results", "docs-lint-fixture");
const LINT = path.join(ROOT, "scripts", "docs-lint.mjs");

function run(fixture) {
  return spawnSync("node", [LINT, fixture], { encoding: "utf8", cwd: ROOT });
}

/* prepare fixtures */
fs.rmSync(FIXDIR, { recursive: true, force: true });
fs.mkdirSync(path.join(FIXDIR, "stale"), { recursive: true });
fs.mkdirSync(path.join(FIXDIR, "fenced"), { recursive: true });
fs.writeFileSync(
  path.join(FIXDIR, "stale", "doc.md"),
  "The platform has 45 concepts.\nAnd 310 quiz questions.\n",
);
fs.writeFileSync(
  path.join(FIXDIR, "fenced", "doc.md"),
  "Example counts in a code fence are NOT claims:\n\n```md\n62 concepts · 298 quiz questions\n```\n\nNothing stale here.\n",
);

/* 1: a doc with one stale number must FAIL */
const stale = run(path.join(FIXDIR, "stale"));
if (stale.status !== 1) {
  console.error(`✗ stale fixture expected exit 1, got ${stale.status}\n${stale.stdout}\n${stale.stderr}`);
  process.exit(1);
}
if (!/Found stale/.test(stale.stderr)) {
  console.error(`✗ linter must teach the fix (error message missing)`);
  process.exit(1);
}

/* 2: a legit number inside a code fence must PASS */
const fenced = run(path.join(FIXDIR, "fenced"));
if (fenced.status !== 0) {
  console.error(`✗ fenced fixture expected exit 0, got ${fenced.status}\n${fenced.stderr}`);
  process.exit(1);
}

console.log("✅ docs-lint fixtures behave: stale fails with teaching message, fenced passes");
