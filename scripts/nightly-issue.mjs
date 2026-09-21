#!/usr/bin/env node
/* S152 — the nightly decision engine.
 *
 * The nightly run is the FULL proof (all 8,928 states + labs + contracts +
 * census). When a nightly gate goes red, the response is not silence:
 *   1. an issue opens with the runbook section for the failed gate,
 *      assigned, containing the evidence links
 *   2. TWO consecutive failures of the SAME gate trigger the flake law
 *      automatically (docs/testing.md: non-determinism is a P1, quarantine
 *      ceiling 14 days)
 *
 * The ISSUE is the state store: "an open issue labelled nightly:<gate>"
 * means that gate failed the previous night too. This module owns the
 * DECISION (pure, fixture-tested); the GitHub plumbing (search/create/
 * update via gh CLI) is a thin executor that rides S041 — no remote yet.
 *
 * Usage:
 *   node scripts/nightly-issue.mjs --verdict fixture.json --gate audit --dry-run
 *   (CI: --label-cmd/--create-cmd handled by the workflow calling gh)
 */

/* ---------- the pure decision (fixture-tested) ---------- */

export function nightlyDecision({ gate, status, openIssuesForGate, flakeThreshold = 2 }) {
  if (!gate || typeof gate !== "string") throw new Error("nightlyDecision: gate required");
  if (!["red", "green", "yellow"].includes(status)) throw new Error(`nightlyDecision: unknown status "${status}"`);
  const prev = openIssuesForGate?.length ?? 0;
  if (status !== "red") {
    // a green run closes the tracking issue — recovery is part of the record
    return {
      action: prev > 0 ? "close-issue" : "none",
      consecutiveFailures: 0,
      flakeLawTriggered: false,
      reason: status === "green" ? "gate green" : "gate yellow (known gap — recorded, not failed)",
    };
  }
  const consecutive = prev + 1;
  const flakeLaw = consecutive >= flakeThreshold;
  return {
    action: prev > 0 ? "update-issue" : "open-issue",
    consecutiveFailures: consecutive,
    flakeLawTriggered: flakeLaw,
    reason: flakeLaw
      ? `${consecutive} consecutive nightly failures — flake law triggered (P1, quarantine ceiling 14 days)`
      : `first red night for ${gate} — tracking issue opens`,
  };
}

/* ---------- the issue body (runbook-first) ---------- */

const RUNBOOKS = {
  audit: "docs/ci/runbooks/audit.md",
  contracts: "docs/ci/runbooks/contracts.md",
  labs: "docs/ci/runbooks/labs.md",
  offline: "docs/ci/runbooks/offline.md",
  visual: "docs/ci/runbooks/visual.md",
  bundle: "docs/ci/runbooks/bundle.md",
  static: "docs/ci/runbooks/static.md",
};

export function issueBody({ gate, status, durationSec, runUrl, violations, consecutiveFailures, flakeLawTriggered }) {
  const runbook = RUNBOOKS[gate] ?? "docs/ci/README.md";
  const lines = [
    `## 🔴 Nightly gate RED: \`${gate}\``,
    ``,
    `- status: **${status}**`,
    `- duration: ${durationSec ?? "?"}s`,
    violations !== undefined ? `- violations: ${violations}` : null,
    runUrl ? `- run: ${runUrl}` : null,
    ``,
    `### First three moves`,
    ``,
    `<!-- runbook first-3-lines (the gate-summary bot's contract, inlined here) -->`,
    `Read \`${runbook}\` — the on-call table maps this gate to its failure meaning.`,
    `1. Reproduce locally: \`bash scripts/ci-local.sh ${gate === "audit" ? "audit" : gate}\``,
    `2. Check the merged verdict artifact for the offending states (screenshots ride the artifact).`,
    `3. If the failure is not reproducible: it is NON-DETERMINISM — file as P1 (the flake law), never retry-blind.`,
    ``,
    consecutiveFailures > 1
      ? `> ⚠️ **${consecutiveFailures} consecutive failures** — the flake law applies: retry ONLY infrastructure, never a result; quarantine ceiling 14 days.`
      : `First red night. If tomorrow is red too, the flake law triggers automatically.`,
    ``,
    flakeLawTriggered ? `Label: \`flake-law\`, priority P1.` : `Label: \`nightly:${gate}\``,
  ].filter((l) => l !== null);
  return lines.join("\n") + "\n";
}

/* ---------- CLI ----------
 * Two modes:
 *   --respond --dir gate-reports --repo R --run-url U   CI executor: reads
 *     every gate report, decides per red gate, drives gh (search/create/
 *     comment/close). In a sandbox WITHOUT gh/remote, pass --dry-run to
 *     render the decisions + bodies without touching anything.
 *   --verdict F --gate G [--dry-run]                     single-fixture mode.
 */

import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

function readJson(p) {
  const { readFileSync } = require("node:fs");
  return JSON.parse(readFileSync(p, "utf8"));
}

function respond({ dir, repo, runUrl, assignee, dryRun }) {
  const { readdirSync } = require("node:fs");
  const reports = readdirSync(dir).filter((f) => f.startsWith("gate-report-") && f.endsWith(".json"));
  if (!reports.length) {
    console.error("nightly-issue: no gate reports found");
    process.exit(2);
  }
  const { execFileSync } = require("node:child_process");
  let openIssues = [];
  if (!dryRun) {
    openIssues = JSON.parse(
      execFileSync("gh", ["issue", "list", "-R", repo, "--label", "nightly", "--state", "open", "--json", "number,title,labels"], { encoding: "utf8" })
    );
  } else {
    openIssues = [];
  }
  const labelOf = (issue) => issue.labels?.map((l) => l.name ?? l) ?? [];

  for (const f of reports) {
    const rep = readJson(`${dir}/${f}`);
    const gate = rep.gate ?? f.replace(/^gate-report-/, "").replace(/\.json$/, "");
    const status = rep.status === "red" ? "red" : rep.status === "yellow" ? "yellow" : "green";
    const tracking = openIssues.filter((i) => labelOf(i).includes(`nightly:${gate}`));
    const decision = nightlyDecision({ gate, status, openIssuesForGate: tracking.map(() => `nightly:${gate}`) });
    const body = issueBody({
      gate,
      status,
      durationSec: rep.duration_s,
      runUrl,
      consecutiveFailures: decision.consecutiveFailures,
      flakeLawTriggered: decision.flakeLawTriggered,
    });
    const title = `[nightly] ${gate}: red`;
    console.log(`gate=${gate} status=${status} → ${decision.action} (consecutive=${decision.consecutiveFailures}${decision.flakeLawTriggered ? ", FLAKE LAW" : ""})`);
    if (dryRun) {
      console.log(`  [dry-run] would ${decision.action} ${tracking[0]?.number ? `#${tracking[0].number}` : "new issue"}`);
      continue;
    }
    if (decision.action === "none") continue;
    if (decision.action === "close-issue") {
      for (const i of tracking) execFileSync("gh", ["issue", "close", String(i.number), "-R", repo, "--comment", "green again — recovery recorded"], { stdio: "ignore" });
      console.log(`  closed #${tracking.map((i) => i.number).join(",")}`);
    } else if (decision.action === "open-issue") {
      const args = ["issue", "create", "-R", repo, "--title", title, "--body", body, "--label", `nightly:${gate}`];
      if (assignee) args.push("--assignee", assignee);
      const url = execFileSync("gh", args, { encoding: "utf8" }).trim();
      console.log(`  opened ${url.split("/").pop()}`);
    } else if (decision.action === "update-issue") {
      for (const i of tracking) {
        execFileSync("gh", ["issue", "comment", String(i.number), "-R", repo, "--body", body], { stdio: "ignore" });
        if (decision.flakeLawTriggered) {
          try {
            execFileSync("gh", ["issue", "edit", String(i.number), "-R", repo, "--add-label", "flake-law"], { stdio: "ignore" });
          } catch { /* label may not exist yet — the comment carries the law */ }
        }
        console.log(`  updated #${i.number}`);
      }
    }
  }
}

function cli() {
  const argv = process.argv.slice(2);
  const get = (n, d = null) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : d);
  if (argv.includes("--respond")) {
    respond({
      dir: get("--dir", "gate-reports"),
      repo: get("--repo"),
      runUrl: get("--run-url"),
      assignee: get("--assignee") || undefined,
      dryRun: argv.includes("--dry-run"),
    });
    process.exit(0);
  }
  const verdictPath = get("--verdict");
  if (!verdictPath) {
    console.error("usage: nightly-issue.mjs --respond --dir <reports> --repo <r> [--dry-run] | --verdict <f> --gate <g> [--dry-run]");
    process.exit(2);
  }
  const verdict = readJson(verdictPath);
  const gate = get("--gate", verdict.gate ?? "audit");
  const status = verdict.violationCount === 0 ? "green" : "red";
  const openIssuesForGate = (verdict.simulatedOpenIssues ?? []).filter((l) => l === `nightly:${gate}`);
  const decision = nightlyDecision({ gate, status, openIssuesForGate });
  const body = issueBody({
    gate,
    status,
    durationSec: verdict.durationSec,
    violations: verdict.violationCount,
    runUrl: verdict.runUrl,
    consecutiveFailures: decision.consecutiveFailures,
    flakeLawTriggered: decision.flakeLawTriggered,
  });
  console.log(JSON.stringify({ decision, title: `[nightly] ${gate}: ${status}` }, null, 2));
  if (argv.includes("--dry-run")) {
    console.log("--- issue body ---");
    console.log(body);
  }
  process.exit(0);
}

if (process.argv[1] && process.argv[1].endsWith("nightly-issue.mjs")) cli();
