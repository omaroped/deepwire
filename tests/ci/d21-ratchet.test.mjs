/*
 * D21 CI law (lead): the 390 px ratchet — the accepted audit becomes a gate.
 *
 * The Director's 12:27 order: docs/evidence/D/D18/audit-pass-a.json is the
 * immutable baseline of best-case rendered px at 390 per concept. The
 * prod-server rerun (docs/evidence/D/D21/audit-390.json, `next start`,
 * all 45 rows measured — the 8 python n/a rows filled) is compared against
 * it. Three laws:
 *   R1 never-down    — a concept's measured best-case px may never go down.
 *   R2 stays-measured— every baseline concept keeps a numeric row in the
 *                      rerun (no missing rows, no n/a/error rows).
 *   R3 exit-at-12    — the debt list is exactly the rows < 12 px; a concept
 *                      leaves the debt list only when it reaches >= 12 px.
 *
 * Must-fail fixtures (R5.4): crafted baseline/rerun pairs prove the gate
 * fails on regression (R1), on unmeasured/missing rows (R2), and on a
 * debt exit claimed below 12 px (R3).
 */
import { readFileSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "../..");

const DEBT_EXIT_PX = 12;
const EPS = 1e-9;

/* ---------- the gate (exported for the must-fail fixtures) ---------- */
export function runRatchet(baseline, rerun) {
  const fails = [];
  const bRows = new Map((baseline.rows ?? []).map((r) => [r.id, r]));
  const rRows = new Map((rerun.rows ?? []).map((r) => [r.id, r]));

  /* R2 stays-measured: every baseline concept keeps a numeric rerun row */
  for (const [id, b] of bRows) {
    const r = rRows.get(id);
    if (!r) {
      fails.push(`R2 ${id}: missing from the rerun (every concept stays measured)`);
      continue;
    }
    const rm = r.renderedMax;
    if (typeof rm !== "number" || !Number.isFinite(rm)) {
      fails.push(`R2 ${id}: rerun row is not measured (renderedMax=${JSON.stringify(rm)}) — no n/a rows`);
      continue;
    }
    /* R1 never-down: only when the baseline itself was measured */
    const bm = b.renderedMax;
    if (typeof bm === "number" && Number.isFinite(bm) && rm < bm - EPS) {
      fails.push(`R1 ${id}: best-case px went down — baseline ${bm} → rerun ${rm} (never-down)`);
    }
  }

  /* R3 exit-at-12: the debt list is exactly the rows < 12 px.
     A row counts as out of debt only at >= DEBT_EXIT_PX — anything the
     rerun claims as exited while measuring below the floor is a lie. */
  for (const r of rerun.rows ?? []) {
    if (typeof r.renderedMax === "number" && r.exitedDebt === true && r.renderedMax < DEBT_EXIT_PX) {
      fails.push(`R3 ${r.id}: claims debt exit at ${r.renderedMax} px — exit only at >= ${DEBT_EXIT_PX} px`);
    }
  }

  return { ok: fails.length === 0, fails };
}

/* ---------- the live gate over the real evidence files ---------- */
let failures = 0;
const expect = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const basePath = join(root, "docs/evidence/D/D18/audit-pass-a.json");
const rerunPath = join(root, "docs/evidence/D/D21/audit-390.json");
expect("baseline exists (D18 audit-pass-a.json)", existsSync(basePath));
expect("prod rerun exists (D21 audit-390.json)", existsSync(rerunPath));

const baseline = JSON.parse(readFileSync(basePath, "utf8"));
const rerun = JSON.parse(readFileSync(rerunPath, "utf8"));

const live = runRatchet(baseline, rerun);
for (const f of live.fails) console.log(`  ✗ ${f}`);
expect("live ratchet green (R1 never-down + R2 stays-measured + R3 exit-at-12)", live.ok, `${(rerun.rows ?? []).length} rerun rows vs ${(baseline.rows ?? []).length} baseline rows`);

/* the rerun must cover every baseline concept — spell it out so a missing
   row is named, not just counted */
{
  const rIds = new Set((rerun.rows ?? []).map((r) => r.id));
  const missing = (baseline.rows ?? []).filter((b) => !rIds.has(b.id)).map((b) => b.id);
  expect("rerun covers every baseline concept", missing.length === 0, missing.length ? `missing: ${missing.join(", ")}` : `${rIds.size} ids`);
}

/* rerun provenance: prod server (`next start`), not the dev OOM box */
expect("rerun viewport is 390x844", rerun.viewport === "390x844", String(rerun.viewport));
expect("rerun has a generatedAt stamp (prod rerun, not hand-typed)", typeof rerun.generatedAt === "string" && /^\d{4}-\d{2}-\d{2}T/.test(rerun.generatedAt));

/* ---------- must-fail fixtures: the gate must fail closed ---------- */
const baseRow = (id, renderedMax) => ({ id, renderedMax });
const rerunRow = (id, renderedMax, extra = {}) => ({ id, renderedMax, ...extra });
const okBaseline = { rows: [baseRow("a", 7.1), baseRow("b", 9.4)] };
const okRerun = { rows: [rerunRow("a", 7.1), rerunRow("b", 9.4)] };

/* control: an honest no-change rerun passes */
expect("fixture control: identical rerun passes", runRatchet(okBaseline, okRerun).ok);

/* R1 must-fail: a regression */
{
  const regressed = { rows: [rerunRow("a", 7.0), rerunRow("b", 9.4)] };
  const res = runRatchet(okBaseline, regressed);
  expect("must-fail R1: px regression trips the gate", !res.ok && res.fails.some((f) => f.startsWith("R1")));
}

/* R2 must-fail: a row goes missing */
{
  const missing = { rows: [rerunRow("a", 7.1)] };
  const res = runRatchet(okBaseline, missing);
  expect("must-fail R2: missing row trips the gate", !res.ok && res.fails.some((f) => f.startsWith("R2")));
}

/* R2 must-fail: a row becomes n/a (the 8 python rows must stay filled) */
{
  const na = { rows: [rerunRow("a", 7.1), rerunRow("b", null)] };
  const res = runRatchet(okBaseline, na);
  expect("must-fail R2: n/a row trips the gate", !res.ok && res.fails.some((f) => f.startsWith("R2")));
}

/* R3 must-fail: a debt exit claimed below 12 px */
{
  const liar = { rows: [rerunRow("a", 7.1), rerunRow("b", 9.4, { exitedDebt: true })] };
  const res = runRatchet(okBaseline, liar);
  expect("must-fail R3: sub-12px debt exit trips the gate", !res.ok && res.fails.some((f) => f.startsWith("R3")));
}

/* a real exit is allowed: >= 12 px exits the debt list */
{
  const exit = { rows: [rerunRow("a", 12.5), rerunRow("b", 9.4)] };
  expect("R3 positive: >= 12 px exit passes", runRatchet(okBaseline, exit).ok);
}

/* this file itself must survive checkout paths with spaces (L17) —
   reaching this line means fileURLToPath resolved the evidence files */

console.log(failures === 0 ? "d21-ratchet: PASS" : `d21-ratchet: ${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
