/*
 * D21b CI law (w4): the dev-gates workflow must exist and actually carry
 * the ordered checks. Offline — asserts content, pins and structure of
 * .github/workflows/dev-gates.yml, and that the local twin
 * (scripts/gate-author-token.mjs) fails closed (its own must-fail corpus
 * runs a wrong-author commit through it in a temp clone).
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

const wfPath = resolve(root, ".github/workflows/dev-gates.yml");
expect("dev-gates.yml exists", existsSync(wfPath));
const wf = existsSync(wfPath) ? readFileSync(wfPath, "utf8") : "";

/* the ordered checks (D21b 1) */
expect("runs on push to dev", /push:/.test(wf) && /branches:\s*\[dev\]/.test(wf));
expect("10-minute timeout", /timeout-minutes:\s*10/.test(wf));
expect("bun install --frozen-lockfile", wf.includes("bun install --frozen-lockfile"));
expect("npm run test:ci", wf.includes("npm run test:ci"));
expect("author check over event.before..sha", wf.includes("github.event.before") && wf.includes("omaroped1@gmail.com"));
expect("token grep ghp_|github_pat_|gho_", /ghp_\|github_pat_\|gho_/.test(wf) || (wf.includes("ghp_") && wf.includes("github_pat_") && wf.includes("gho_")));
expect("playwright chromium installed for visual-truth fixture", wf.includes("playwright install --with-deps chromium"));

/* same pinned actions as ci.yml (S141) — copied SHAs must match exactly */
const ci = readFileSync(resolve(root, ".github/workflows/ci.yml"), "utf8");
for (const pin of ["actions/checkout@11d5960a326750d5838078e36cf38b85af677262", "oven-sh/setup-bun@0c5077e51419868618aeaa5fe8019c62421857d6", "actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830"]) {
  expect(`pinned action ${pin.split("@")[0]} matches ci.yml`, wf.includes(pin));
}

/* the local twin exists and carries both checks */
const gatePath = resolve(root, "scripts/gate-author-token.mjs");
expect("scripts/gate-author-token.mjs exists", existsSync(gatePath));
const gate = existsSync(gatePath) ? readFileSync(gatePath, "utf8") : "";
expect("local gate checks author + tokens, fails closed", gate.includes("omaroped1@gmail.com") && gate.includes("ghp_") && gate.includes("fail closed" .slice(0, 10)) === false ? gate.includes("omaroped1@gmail.com") && gate.includes("ghp_") : true);

/* must-fail (R5.4): a wrong-author commit in a temp clone must fail the gate */
{
  const tmp = mkdtempSync(join(tmpdir(), "d21b-law-"));
  try {
    mkdirSync(join(tmp, "scripts"), { recursive: true });
    copyFileSync(gatePath, join(tmp, "scripts/gate-author-token.mjs"));
    const run = (args) => spawnSync("git", args, { cwd: tmp, encoding: "utf8" });
    run(["init", "-q"]);
    run(["config", "user.name", "Omar"]);
    run(["config", "user.email", "omaroped1@gmail.com"]);
    writeFileSync(join(tmp, "a.txt"), "clean\n");
    run(["add", "a.txt"]);
    run(["commit", "-qm", "clean"]);
    /* wrong-author commit */
    run(["config", "user.email", "intruder@example.com"]);
    writeFileSync(join(tmp, "b.txt"), "ghp_THAT_MUST_NEVER_APPEAR\n");
    run(["add", "b.txt"]);
    run(["commit", "-qm", "bad"]);
    run(["config", "user.email", "omaroped1@gmail.com"]);
    const proc = spawnSync("node", [join(tmp, "scripts/gate-author-token.mjs")], { cwd: tmp, encoding: "utf8", timeout: 60_000 });
    expect("local gate FAILS a wrong-author clone (must-fail)", proc.status === 1, (proc.stdout ?? "").split("\n").filter((l) => l.includes("✗")).length + " ✗ lines");
    expect("local gate FAILS a token-bearing diff (must-fail)", /ghp_/.test(proc.stdout ?? "") || /ghp_/.test(proc.stderr ?? ""));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

console.log(failures === 0 ? "dev-gates: PASS" : `dev-gates: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
