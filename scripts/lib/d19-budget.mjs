/**
 * D19 budget judge — the ONE definition shared by the CI law
 * (tests/ci/perf-budget.test.mjs) and any measurement tooling.
 *
 * Judges a measured record against budgets.json's d19 block. Verdict
 * semantics follow the S129 style used by scripts/budgets.mjs:
 * strictly over `fail` → FAIL, else within → PASS. The d19 numbers are
 * ORDER values (ORDERS 2026-10-25 "w3, w4, w5 join", w4 lane):
 * LCP < 2500 ms, CLS < 0.05, no long task > 200 ms on a step change.
 * They are ratcheted only DOWN (scripts/budgets.mjs policy).
 */
import fs from "node:fs";
import path from "node:path";

export const D19_ORDER = { lcpMs: 2500, cls: 0.05, longtaskMs: 200 };

export function loadD19Budgets(root = path.join(import.meta.dirname, "..", "..")) {
  const budgets = JSON.parse(fs.readFileSync(path.join(root, "budgets.json"), "utf8"));
  const d19 = budgets.d19;
  if (!d19) throw new Error("budgets.json is missing the d19 block");
  for (const [k, v] of Object.entries(D19_ORDER)) {
    if (d19[k] !== v) throw new Error(`budgets.json d19.${k} = ${d19[k]} drifts from the D19 order (${v}) — the budget may only ratchet DOWN via a Director order`);
  }
  if (!Array.isArray(d19.stepRoutes) || d19.stepRoutes.length === 0) throw new Error("budgets.json d19.stepRoutes missing");
  if (!Array.isArray(d19.lcpRoutes) || d19.lcpRoutes.length !== 4) throw new Error("budgets.json d19.lcpRoutes must list the 4 D19 routes");
  return d19;
}

export function judgeD19(record, d19) {
  const verdicts = {
    lcpMs: record.lcpMs <= d19.lcpMs,
    cls: record.cls <= d19.cls,
    longtaskMs: record.longtaskMs <= d19.longtaskMs,
  };
  return { verdicts, ok: Object.values(verdicts).every(Boolean) };
}
