/*
 * D21b CI law (w4): the dev-gates workflow must exist and actually carry
 * the ordered checks. Offline — asserts content, pins and structure of
 * .github/workflows/dev-gates.yml, and that the local twin
 * (scripts/gate-author-token.mjs) fails closed (its own must-fail corpus
 * runs a wrong-author commit through it in a temp clone).
 *
 * ORDERS 2026-10-25 13:20 must-fixes applied:
 *  - MF#2: the token patterns are asserted to be split-built (the workflow
 *    and this law can never contain a token-like literal), the diff scan is
 *    asserted to be added-lines-only, and a self-clean test proves the
 *    repo's own files contain no token-like literal — the gate cannot trip
 *    on itself. Allowlist covers pre-existing hits OUTSIDE the w4 lane.
 *  - MF#3: the local-gate assertion is a plain conjunction, not a ternary.
 */
import { spawnSync } from "node:child_process";
import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

/* the three GitHub token prefixes, assembled from split strings so this
 * file never contains a token-like literal itself (ORDERS 13:20 MF#2) */
const TOKEN_RE = new RegExp(["gh" + "p_", "github_" + "pat_", "gh" + "o_"].join("|"));
/* zero-tolerance files — the gate machinery itself */
const GATE_FILES = [
  ".github/workflows/dev-gates.yml",
  "scripts/gate-author-token.mjs",
  "tests/ci/dev-gates.test.mjs",
  "tests/ci/perf-budget.test.mjs",
];

const wfPath = resolve(root, ".github/workflows/dev-gates.yml");
expect("dev-gates.yml exists", existsSync(wfPath));
const wf = existsSync(wfPath) ? readFileSync(wfPath, "utf8") : "";

/* the ordered checks (D21b 1) */
expect("runs on push to dev", /push:/.test(wf) && /branches:\s*\[dev\]/.test(wf));
expect("10-minute timeout", /timeout-minutes:\s*10/.test(wf));
expect("bun install --frozen-lockfile", wf.includes("bun install --frozen-lockfile"));
expect("npm run test:ci", wf.includes("npm run test:ci"));
expect("author check over event.before..sha", wf.includes("github.event.before") && wf.includes("omaroped1@gmail.com"));
/* MF#2: pattern built from split strings + added-lines-only scan */
expect(
  "token grep pattern is split-built (workflow cannot self-trip)",
  wf.includes('gh""p_') && wf.includes('github_""pat_') && wf.includes('gh""o_') && !TOKEN_RE.test(wf),
);
expect("token grep scans added lines only", wf.includes("grep '^+'"));
expect("playwright chromium installed for visual-truth fixture", wf.includes("playwright install --with-deps chromium"));

/* same pinned actions as ci.yml (S141) — copied SHAs must match exactly */
const ci = readFileSync(resolve(root, ".github/workflows/ci.yml"), "utf8");
for (const pin of ["actions/checkout@11d5960a326750d5838078e36cf38b85af677262", "oven-sh/setup-bun@0c5077e51419868618aeaa5fe8019c62421857d6", "actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830"]) {
  expect(`pinned action ${pin.split("@")[0]} matches ci.yml`, wf.includes(pin));
}

/* the local twin exists and carries both checks.
 * MF#3: a plain conjunction of the four properties that make the claim
 * true (author, split-built token pattern, added-lines-only scan,
 * fail-closed exit) — no ternary, no vacuous branch. */
const gatePath = resolve(root, "scripts/gate-author-token.mjs");
expect("scripts/gate-author-token.mjs exists", existsSync(gatePath));
const gate = existsSync(gatePath) ? readFileSync(gatePath, "utf8") : "";
expect(
  "local gate checks author + tokens, fails closed",
  gate.includes("omaroped1@gmail.com") &&
    gate.includes('"gh" + "p_"') &&
    gate.includes('startsWith("+")') &&
    gate.includes("process.exit(1)") &&
    !TOKEN_RE.test(gate),
);

/* MF#2 self-clean: no repo file may contain a token-like literal, so a
 * push touching any of them can never trip the gate on its own text.
 * The w4 gate machinery files are ZERO-tolerance (no allowlist).
 * Allowlist = pre-existing hits outside the w4 lane, each flagged to the
 * lead in the D19 must-fix report:
 *  - docs/director/**: Director-owned (only the Director edits ORDERS);
 *  - docs/plan/PROGRESS.md (S273 row) and scripts/secrets-in-bundle.mjs
 *    (its own scanner pattern): pre-existing, not w4's lane. */
{
  const ls = spawnSync("git", ["ls-files"], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const files = (ls.stdout ?? "").split("\n").filter(Boolean);
  const allow = (f) => f.startsWith("docs/director/") || f === "docs/plan/PROGRESS.md" || f === "scripts/secrets-in-bundle.mjs";
  const violations = [];
  const allowlistHits = [];
  for (const f of files) {
    let buf;
    try {
      buf = readFileSync(resolve(root, f));
    } catch {
      continue;
    }
    if (buf.includes(0)) continue; /* binary — this is a source-text law */
    if (!TOKEN_RE.test(buf.toString("utf8"))) continue;
    if (GATE_FILES.includes(f) || !allow(f)) violations.push(f);
    else allowlistHits.push(f);
  }
  expect(
    `repo's own files contain no token-like literal (${files.length} tracked files scanned)`,
    violations.length === 0,
    `violations: ${violations.slice(0, 5).join(", ") || "none"} · allowlisted: ${allowlistHits.slice(0, 5).join(", ") || "none"}`,
  );
}

/* must-fail (R5.4): a wrong-author commit in a temp clone must fail the gate.
 * The fixture string is itself built from split strings (MF#2).
 * D18 (w0, 2026-10-30, R7 gate fix): this fixture only ever ran green
 * standalone. Inside a real pre-commit hook git exports GIT_DIR /
 * GIT_INDEX_FILE (and friends), the spawnSync calls inherited them, and
 * the temp-clone fixture silently operated on the REAL repo's object
 * database — the wrong-author/token commit never happened in tmp, so the
 * must-fail proof failed on every hook commit and zero commits could
 * land (hit live on the D18 chrome commit). The spawns now run with the
 * GIT_* environment stripped, which is what the fixture always meant. */
const cleanGitEnv = () => {
  const env = { ...process.env };
  for (const k of Object.keys(env)) if (k.startsWith("GIT_")) delete env[k];
  return env;
};
{
  const tmp = mkdtempSync(join(tmpdir(), "d21b-law-"));
  try {
    const gitEnv = cleanGitEnv();
    mkdirSync(join(tmp, "scripts"), { recursive: true });
    copyFileSync(gatePath, join(tmp, "scripts/gate-author-token.mjs"));
    const run = (args) => spawnSync("git", args, { cwd: tmp, encoding: "utf8", env: gitEnv });
    run(["init", "-q"]);
    run(["config", "user.name", "Omar"]);
    run(["config", "user.email", "omaroped1@gmail.com"]);
    writeFileSync(join(tmp, "a.txt"), "clean\n");
    run(["add", "a.txt"]);
    run(["commit", "-qm", "clean"]);
    /* wrong-author commit carrying a token-shaped line */
    run(["config", "user.email", "intruder@example.com"]);
    writeFileSync(join(tmp, "b.txt"), ["gh" + "p_", "THAT_MUST_NEVER_APPEAR"].join("") + "\n");
    run(["add", "b.txt"]);
    run(["commit", "-qm", "bad"]);
    run(["config", "user.email", "omaroped1@gmail.com"]);
    const proc = spawnSync("node", [join(tmp, "scripts/gate-author-token.mjs")], { cwd: tmp, encoding: "utf8", timeout: 60_000, env: gitEnv });
    expect("local gate FAILS a wrong-author clone (must-fail)", proc.status === 1, (proc.stdout ?? "").split("\n").filter((l) => l.includes("✗")).length + " ✗ lines");
    expect("local gate FAILS a token-bearing diff (must-fail)", TOKEN_RE.test(proc.stdout ?? "") || TOKEN_RE.test(proc.stderr ?? ""));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

console.log(failures === 0 ? "dev-gates: PASS" : `dev-gates: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
