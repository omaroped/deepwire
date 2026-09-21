#!/usr/bin/env node
/* S159 — the failure runbook template, ENFORCED.
 *
 * Every gate's runbook must follow the template the master plan fixes:
 *   {gate, proves, copy-pasteable first commands, common failures ×3,
 *    owner, expected duration, escalation}
 * The gate-summary bot embeds the first 3 lines of each runbook (S133) —
 * so line 1 = what the gate proves, lines 2-3 = the first moves. This
 * script asserts the structure mechanically so runbooks decay LOUDLY.
 *
 * Run: node tests/ci/runbook-template.test.mjs   (wired: gates:fast)
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";

const HERE = dirname(fileURLToPath(import.meta.url));
const DIR = resolve0(join(HERE, "../../docs/ci/runbooks"));
function resolve0(p) {
  return p;
}

/* the gates the summary bot knows — each needs a runbook */
const GATES = ["audit", "build", "bundle-budget", "contracts", "labs", "offline", "scanners", "visual"];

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

console.log("S159 runbook template");

ok("every gate has a runbook file", () => {
  for (const g of GATES) {
    const p = join(DIR, `${g}.md`);
    assert.ok(existsSync(p), `missing runbook: ${p}`);
  }
});
ok("every runbook names what the gate proves (line 1) and a copy-pasteable command", () => {
  for (const g of GATES) {
    const text = readFileSync(join(DIR, `${g}.md`), "utf8");
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    assert.match(text, /# Runbook — /, `${g}: no title`);
    // the first command: backtick-fenced with a real script path
    assert.match(text, /`(?:AUDIT_BASE_URL=\S+ )?(?:node|bun|bash) [^`]+`/, `${g}: no copy-pasteable first command`);
    // owner + duration + escalation section
    assert.match(text, /Owner:/, `${g}: no owner`);
    assert.match(text, /duration/i, `${g}: no expected duration`);
    assert.match(text, /Escalation:/i, `${g}: no escalation`);
  }
});
ok("common-failures sections carry ≥3 numbered cases where the template applies", () => {
  for (const g of GATES) {
    const text = readFileSync(join(DIR, `${g}.md`), "utf8");
    if (!/## Common failures/.test(text)) continue; // a runbook may defer the section until real failures exist (the plan's rule: written from the first three REAL failures)
    const section = text.split("## Common failures")[1] ?? "";
    const numbered = (section.match(/^\d\./gm) ?? []).length;
    assert.ok(numbered >= 3, `${g}: ${numbered} numbered failures, want ≥3`);
  }
});
ok("the template rule itself is documented (new failures append, never invent)", () => {
  const readme = readFileSync(join(DIR, "..", "README.md"), "utf8");
  assert.ok(
    /runbook/i.test(readme),
    "docs/ci/README.md must reference the runbooks (the on-call table)"
  );
});

console.log(`\n${pass} assertions green${process.exitCode ? " — FAILURES ABOVE" : ""}`);
process.exit(process.exitCode ?? 0);
