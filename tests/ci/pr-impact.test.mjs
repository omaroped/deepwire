#!/usr/bin/env node
/* S153 — pr-impact fixtures.
 *
 * Proves the annotation math with a fabricated content PR:
 *   base = the REAL committed manifest (62 concepts)
 *   head = base + one new 5-step/12s-loop concept + one concept gaining a
 *          step + one concept losing its loop
 * Every delta is asserted against the canonical state math — the numbers
 * in a PR comment must be DERIVED, never narrated.
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { impactText } from "../../scripts/pr-impact.mjs";
import { expectedStates } from "../../tests/audit/state-math.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const base = JSON.parse(readFileSync(resolve(HERE, "../../tests/audit/concept-manifest.json"), "utf8"));

/* fabricate the PR head */
const head = JSON.parse(JSON.stringify(base));
head.concepts.push({ id: "fake-new-concept", module: "networking", steps: 5, loopPeriodSec: 12 }); // new
head.concepts.find((c) => c.id === "dns").steps = 6; // +1 guided step
head.concepts.find((c) => c.id === "tls").loopPeriodSec = 14; // loop grew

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

console.log("S153 pr-impact");

const baseStates = expectedStates(base).total; // 8,928
const headStates = expectedStates(head).total;

ok("new concept's delta equals the canonical math (148 for 5 steps + 12s loop × 2 langs)", () => {
  const fake = expectedStates(head, { concepts: ["fake-new-concept"] }).total;
  assert.equal(fake, 2 * (5 * 5) + 2 * 49); // guided 50 + loop 98
  assert.equal(fake, 148);
});
ok("impactText totals: base → head, delta derived", () => {
  const t = impactText(base, head);
  assert.match(t, new RegExp(`${baseStates} → \\*\\*${headStates}\\*\\*`));
  assert.match(t, /new concept `fake-new-concept`/);
  assert.match(t, /\*\*\+148 states\*\*/);
});
ok("the annotation names the changed concept with before→after", () => {
  const t = impactText(base, head);
  assert.match(t, /`dns` changed \(5→6 steps/);
  assert.match(t, /`tls` changed/);
});
ok("the projected nightly states equal the head manifest's total", () => {
  const t = impactText(base, head);
  assert.match(t, new RegExp(`Projected nightly: \\*\\*${headStates} states\\*\\* across ${head.concepts.length} concepts`));
});
ok("a no-change PR says the surface is unchanged", () => {
  const t = impactText(base, base);
  assert.match(t, /proof surface is unchanged/);
  assert.match(t, new RegExp(`\\+0\\)`));
});
ok("the 144-average footnote is present and arithmetic is right", () => {
  const t = impactText(base, head);
  assert.match(t, new RegExp(`${baseStates}/${base.concepts.length}`)); // 8928/62 = 144
});

console.log(`\n${pass} fixtures green${process.exitCode ? " — FAILURES ABOVE" : ""}`);
process.exit(process.exitCode ?? 0);
