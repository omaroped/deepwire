#!/usr/bin/env node
/**
 * D21b (ORDERS 2026-10-25) — the local twin of the dev-gates.yml checks.
 * Wired into gates:commit (pre-push) by the lead via
 * kind: request-hotspot-change (TEAM §4 — package.json scripts are a
 * hotspot file); this script itself is a new file in the w4 lane.
 *
 * Checks, over the push range (origin/dev..HEAD after the §5
 * pull --rebase; falls back to HEAD~1..HEAD):
 *   1. author — every commit is authored Omar <omaroped1@gmail.com> (L8);
 *   2. token grep — no GitHub token prefix in the ADDED lines of the
 *      range diff. The pattern is built from split strings (ORDERS
 *      13:20 MF#2) so this file can never trip the gate it guards.
 * Fails closed: if the range cannot be resolved, it checks HEAD only.
 *
 * Usage: node scripts/gate-author-token.mjs   (exit 0 clean · 1 breach)
 */
import { execFileSync } from "node:child_process";

const AUTHOR = "omaroped1@gmail.com";
/* split strings — ORDERS 13:20 MF#2: the source must not contain the literal */
const TOKEN_RE = new RegExp(["gh" + "p_", "github_" + "pat_", "gh" + "o_"].join("|"));
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

/* execFileSync + a 64 MB buffer: the diff range can carry embedded-font
 * CSS and binary evidence. A truncated or failed read must FAIL the gate
 * (fail closed), never pass silently — the maxBuffer default would. */
function git(args, { fatal = false } = {}) {
  try {
    return execFileSync("git", args.split(/\s+/), { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).trim();
  } catch (e) {
    if (fatal) {
      console.error(`✗ git ${args} failed: ${String(e).slice(0, 160)}`);
      process.exit(1);
    }
    return null;
  }
}

let range = null;
if (git("rev-parse -q --verify origin/dev")) {
  const ahead = git("rev-list --count origin/dev..HEAD");
  if (ahead && Number(ahead) > 0) range = `origin/dev..HEAD`;
}
if (!range && git("rev-parse HEAD~1")) range = `HEAD~1..HEAD`;
if (!range) range = "HEAD";

const commits = git(`rev-list ${range}`) ?? git("rev-parse HEAD");
const shas = (commits ?? "").split("\n").filter(Boolean);

/* 1 — author (L8) */
for (const sha of shas) {
  const email = git(`log -1 --format=%ae ${sha}`) ?? "?";
  expect(`author ${sha.slice(0, 8)} is ${AUTHOR}`, email === AUTHOR, `got ${email}`);
}

/* 2 — token grep over the range diff, ADDED lines only (a push that removes
 * a historical line which carried the literal is a fix, not a breach) */
const diff = git(`diff ${range === "HEAD" ? "HEAD" : range}`, { fatal: true });
const added = diff.split("\n").filter((l) => l.startsWith("+"));
const tokenHits = added.filter((l) => TOKEN_RE.test(l));
expect(`no token pattern in ${range} diff (${added.length} added lines scanned)`, tokenHits.length === 0, tokenHits.slice(0, 2).join(" | ").slice(0, 120));

console.log(failures === 0 ? "author-token gate: PASS" : `author-token gate: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
