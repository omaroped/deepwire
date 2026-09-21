#!/usr/bin/env node
/* S152 — nightly decision engine tests (fixtures, no GitHub, no server).
 *
 * Proves the state machine the nightly depends on:
 *   red on clean slate      → open-issue, consecutive=1, no flake law
 *   red again (issue open)  → update-issue, consecutive=2, FLAKE LAW fires
 *   red a third time        → consecutive=3, law already in force
 *   green after reds        → close-issue (recovery is part of the record)
 *   yellow (known gap)      → recorded, never failed, issue untouched
 *   garbage input           → refused
 * Plus the issue body: runbook section first, consecutive-failure warning.
 */

import assert from "node:assert/strict";
import { nightlyDecision, issueBody } from "../../scripts/nightly-issue.mjs";

let pass = 0;
function ok(label, fn) {
  try {
    fn();
    pass++;
    console.log(`  ✓ ${label}`);
  } catch (e) {
    console.error(`  ✗ ${label}\n    ${e.message}`);
    process.exitCode = 1;
  }
}

console.log("S152 nightly-decision");

ok("first red night → open-issue, consecutive=1", () => {
  const d = nightlyDecision({ gate: "audit", status: "red", openIssuesForGate: [] });
  assert.equal(d.action, "open-issue");
  assert.equal(d.consecutiveFailures, 1);
  assert.equal(d.flakeLawTriggered, false);
});
ok("FORCED SECOND FAILURE: red with the issue already open → flake law fires", () => {
  const d = nightlyDecision({ gate: "audit", status: "red", openIssuesForGate: ["nightly:audit"] });
  assert.equal(d.action, "update-issue");
  assert.equal(d.consecutiveFailures, 2);
  assert.equal(d.flakeLawTriggered, true);
  assert.match(d.reason, /flake law/);
});
ok("third red keeps the law in force", () => {
  const d = nightlyDecision({ gate: "labs", status: "red", openIssuesForGate: ["nightly:labs", "nightly:labs"] });
  assert.equal(d.consecutiveFailures, 3);
  assert.equal(d.flakeLawTriggered, true);
});
ok("green after reds → close-issue (recovery recorded)", () => {
  const d = nightlyDecision({ gate: "audit", status: "green", openIssuesForGate: ["nightly:audit"] });
  assert.equal(d.action, "close-issue");
  assert.equal(d.consecutiveFailures, 0);
});
ok("green on clean slate → nothing to do", () => {
  const d = nightlyDecision({ gate: "audit", status: "green", openIssuesForGate: [] });
  assert.equal(d.action, "none");
});
ok("yellow (known gap) is recorded but never failed", () => {
  const d = nightlyDecision({ gate: "contracts", status: "yellow", openIssuesForGate: [] });
  assert.equal(d.action, "none");
  assert.match(d.reason, /yellow/);
});
ok("garbage status / missing gate → refused", () => {
  assert.throws(() => nightlyDecision({ gate: "audit", status: "purple" }), /unknown status/);
  assert.throws(() => nightlyDecision({ status: "red" }), /gate required/);
});
ok("issue body leads with the runbook section", () => {
  const body = issueBody({ gate: "audit", status: "red", durationSec: 412, violations: 3, runUrl: "https://example/run/1", consecutiveFailures: 1, flakeLawTriggered: false });
  assert.match(body, /Nightly gate RED: `audit`/);
  assert.match(body, /docs\/ci\/runbooks\/audit\.md/);
  assert.match(body, /ci-local\.sh audit/);
  assert.match(body, /violations: 3/);
  assert.match(body, /First red night/);
});
ok("issue body carries the flake-law warning when it fires", () => {
  const body = issueBody({ gate: "visual", status: "red", durationSec: 90, consecutiveFailures: 2, flakeLawTriggered: true });
  assert.match(body, /2 consecutive failures/);
  assert.match(body, /quarantine ceiling 14 days/);
  assert.match(body, /flake-law/);
});

console.log(`\n${pass} fixtures green${process.exitCode ? " — FAILURES ABOVE" : ""}`);
process.exit(process.exitCode ?? 0);
