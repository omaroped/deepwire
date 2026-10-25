/*
 * D19 CI law (w4): the performance budget is guarded, not decorative.
 * Offline — no browser, no server. Proves:
 *   1. budgets.json carries the D19 order values (drift = fail) via the
 *      one shared judge lib (scripts/lib/d19-budget.mjs).
 *   2. The judge is a real judge (R5.4): over-budget records FAIL —
 *      must-fail corpus for LCP, CLS and long task.
 *   3. The long-task harness reads the same budgets block (one definition).
 * Live measurement is the harness's job (scripts/measure-step-longtasks.mjs
 * + the Lighthouse runs documented in docs/evidence/D/D19/README.md) and
 * gates:full's budgets gate for the resource budgets.
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");
let failures = 0;
const expect = (name, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${name}`);
  if (!ok) failures++;
};

/* 1 — the budgets block exists and matches the order (throws on drift) */
let d19 = null;
try {
  const { loadD19Budgets } = await import(resolve(root, "scripts/lib/d19-budget.mjs"));
  d19 = loadD19Budgets(root);
  expect("budgets.json d19 block matches the D19 order (2500 / 0.05 / 200)", d19.lcpMs === 2500 && d19.cls === 0.05 && d19.longtaskMs === 200);
  expect("d19 routes cover home + rb-ik + py-loops + nat", d19.lcpRoutes.join(",").includes("/ar,") && d19.stepRoutes.length === 3);
} catch (e) {
  expect(`budgets.json d19 block: ${e.message}`, false);
}

/* 2 — the judge must fail over-budget records (R5.4 must-fail) */
if (d19) {
  const { judgeD19 } = await import(resolve(root, "scripts/lib/d19-budget.mjs"));
  expect("judge passes a within-budget record", judgeD19({ lcpMs: 2499, cls: 0.0499, longtaskMs: 200 }, d19).ok === true);
  expect("judge FAILS LCP over 2500", judgeD19({ lcpMs: 2501, cls: 0.01, longtaskMs: 100 }, d19).ok === false);
  expect("judge FAILS CLS over 0.05", judgeD19({ lcpMs: 1000, cls: 0.0501, longtaskMs: 100 }, d19).ok === false);
  expect("judge FAILS long task over 200ms", judgeD19({ lcpMs: 1000, cls: 0.01, longtaskMs: 201 }, d19).ok === false);
}

/* 3 — the harness is wired to the same budgets block (one definition) */
const harness = (await import("node:fs")).readFileSync(resolve(root, "scripts/measure-step-longtasks.mjs"), "utf8");
expect("long-task harness reads budgets.json d19 (fails closed on drift)", harness.includes("budgets.json") && harness.includes("d19") && harness.includes("fails closed"));

/* 4 — the long-task harness self-checks its exit semantics on a budget breach:
 * seed a budgets.json with longtaskMs=1 in a COPY of the repo tree and run the
 * harness — it must exit non-zero BEFORE launching a browser (config check). */
{
  const tmp = mkdtempSync(join(tmpdir(), "d19-law-"));
  try {
    mkdirSync(join(tmp, "scripts"), { recursive: true });
    copyFileSync(resolve(root, "scripts/measure-step-longtasks.mjs"), join(tmp, "scripts/measure-step-longtasks.mjs"));
    writeFileSync(join(tmp, "budgets.json"), JSON.stringify({ d19: { lcpMs: 2500, cls: 0.05, longtaskMs: 1, stepRoutes: ["/x"], nextStepLabels: ["x"] } }));
    const proc = spawnSync("node", [join(tmp, "scripts/measure-step-longtasks.mjs")], { encoding: "utf8", timeout: 60_000, env: { ...process.env, AUDIT_BASE_URL: "http://localhost:1" } });
    expect("harness fails closed on an over-tight budget block (must-fail)", proc.status !== 0 && /d19|budget/i.test(proc.stderr ?? ""));
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

console.log(failures === 0 ? "perf-budget: PASS" : `perf-budget: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
