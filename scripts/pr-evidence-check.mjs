/*
 * Q2.9 — evidence rule enforcement: a PR that touches src/components/**
 * must carry a "## Screenshots" section (AR/EN × 390/1440 contact sheets
 * or links to the visual-truth review-sheets artifact) in its body.
 * Runs in CI with: GITHUB_EVENT_PATH set by Actions, and the diff via git.
 * Local usage: node scripts/pr-evidence-check.mjs <base-sha> <head-sha> [body-file]
 */
import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const [base, head, bodyFile] = process.argv.slice(2);

let body = "";
if (bodyFile) {
  body = readFileSync(bodyFile, "utf8");
} else if (process.env.GITHUB_EVENT_PATH && existsSync(process.env.GITHUB_EVENT_PATH)) {
  const ev = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
  body = ev.pull_request?.body ?? "";
}

const diff = execSync(`git diff --name-only ${base} ${head}`, { encoding: "utf8" });
const touchesComponents = diff
  .split("\n")
  .some((f) => f.startsWith("src/components/") || f.startsWith("src/app/globals.css"));

if (!touchesComponents) {
  console.log("pr-evidence: no src/components changes — screenshot section not required");
  process.exit(0);
}

const hasSection = /##\s*screenshots/i.test(body);
const hasLink = /https?:\/\/|docs\/evidence\//i.test(body.split(/##\s*screenshots/i)[1] ?? "");
if (hasSection && hasLink) {
  console.log("pr-evidence: screenshots section present ✓");
  process.exit(0);
}

console.error(
  "pr-evidence: src/components changed but no '## Screenshots' section with evidence links in the PR body.\n" +
    "  Attach AR + EN × 390px + 1440px contact sheets (bun run review:sheet) or link the\n" +
    "  visual-truth review-sheets artifact — AGENT-RULES R5.1 / EXECUTION-PLAN Q2.9."
);
process.exit(1);
