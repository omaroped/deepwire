#!/usr/bin/env node
/* S164 — the contract-verifier MUST-FAIL corpus.
 *
 * "The verifier audits itself" — for EVERY clause kind, this corpus takes
 * a REAL contract clause that passes today, applies a mechanical
 * SEMANTIC mutation (invert an order, shift a window, corrupt a number),
 * runs the real verifier against the mutated fixture on the real server,
 * and REQUIRES the mutation to be caught. A mutation that survives is a
 * blind spot in the verifier — the worst defect this repo can have,
 * because it means a lying contract could ship green.
 *
 * Output: the catch-rate table (one row per kind) + JSON report.
 * Exit: 0 = all 10 kinds caught · 1 = any mutation survived · 2 = setup.
 *
 * Usage:
 *   AUDIT_BASE_URL=http://localhost:3100 node tests/contracts/must-fail-corpus.mjs
 */

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const CONTRACTS = join(ROOT, "contracts");
const RUNNER = join(HERE, "run-contracts.mjs");
const REPORTS = join(ROOT, "tests/contracts/reports");
const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3100";

/* ---------- mutation matrix: one semantic defect per kind ---------- */

const KINDS = [
  {
    kind: "textPresent",
    defect: "near-miss target text (matcher can never hit)",
    mutator: (c, clause) => {
      if (typeof clause.match === "string") clause.match = clause.match + "X";
      else if (clause.match?.text) clause.match = { ...clause.match, text: clause.match.text + "X" };
    },
    witnessFilter: (cl) => typeof cl.match === "string" || typeof cl.match?.text === "string",
  },
  {
    kind: "textAbsent",
    defect: "absence claimed for text that IS present",
    synthetic: true, // zero production uses — the corpus INJECTS the clause (kind must still be self-audited)
    mutator: (c, clause, ctx) => { /* built by buildSynthetic below */ },
  },
  {
    kind: "textOrder",
    defect: "reading order inverted (texts array reversed)",
    mutator: (c, clause) => { if (Array.isArray(clause.texts) && clause.texts.length > 1) clause.texts = [...clause.texts].reverse(); },
    witnessFilter: (cl) => Array.isArray(cl.texts) && cl.texts.length > 1,
  },
  {
    kind: "geometry",
    defect: "spatial relation inverted (below↔above)",
    mutator: (c, clause) => { clause.rel = clause.rel === "below" ? "above" : clause.rel === "above" ? "below" : clause.rel === "leftOf" ? "rightOf" : "leftOf"; },
    witnessFilter: (cl) => typeof cl.rel === "string",
  },
  {
    kind: "loopWindow",
    defect: "visibility window shifted away from the element's real window",
    mutator: (c, clause) => { clause.from = Math.min(1, (clause.from ?? 0) + 0.5); clause.to = Math.min(1, (clause.to ?? 1) + 0.5); },
    witnessFilter: (cl) => typeof cl.from === "number",
  },
  {
    kind: "loopMonotonic",
    defect: "monotonic direction inverted (an outbound token cannot travel back)",
    /* was synthetic ("a fading loopWindow target cannot be nonDecreasing in
       opacity"): false — the evaluator samples only VISIBLE instants, so a
       target that is fully opaque whenever visible satisfies both directions
       and the planted defect survived once the corpus gained its control run.
       A real production clause now carries the kind (py-operators). */
    mutator: (c, clause) => { clause.dir = clause.dir === "nonIncreasing" ? "nonDecreasing" : "nonIncreasing"; },
    witnessFilter: (cl) => typeof cl.dir === "string",
  },
  {
    kind: "loopOrder",
    defect: "causal order swapped (a after b)",
    mutator: (c, clause) => { const t = clause.a; clause.a = clause.b; clause.b = t; },
    witnessFilter: (cl) => cl.a && cl.b,
  },
  {
    kind: "loopClearance",
    defect: "clearance demand inflated beyond geometry (must violate)",
    /* the evaluator reads minGap (viewBox units); the old mutator wrote an
       unread `min` field, so the planted defect never reached the verifier.
       2000 u exceeds the 960x540 stage diagonal: no geometry can satisfy it */
    mutator: (c, clause) => { clause.minGap = Math.max(2000, (clause.minGap ?? 5) * 10); },
    witnessFilter: (cl) => typeof cl.minGap === "number" || cl.minGap === undefined,
  },
  {
    kind: "stepMonotonic",
    defect: "step monotonic direction inverted",
    mutator: (c, clause) => { clause.dir = clause.dir === "nonIncreasing" ? "nonDecreasing" : "nonIncreasing"; },
    witnessFilter: (cl) => typeof cl.dir === "string",
  },
  {
    kind: "readoutEquals",
    defect: "governing constant corrupted (the taught number stops deriving)",
    mutator: (c, clause) => {
      const key = Object.keys(clause.consts ?? {})[0];
      if (key) clause.consts = { ...clause.consts, [key]: (clause.consts[key] ?? 0) + 1 };
    },
    witnessFilter: (cl) => cl.consts && Object.keys(cl.consts).length > 0,
  },
];

/* synthetic clauses for kinds with zero production uses — the kind must
   still be self-audited, so the corpus INJECTS a provably-wrong clause
   into a real contract copy (targets drawn from that contract's own
   passing clauses, so the wrongness is provable, not assumed) */
function buildSynthetic(kind, contract) {
  const clauses = contract.clauses ?? [];
  const present = clauses.find((cl) => cl.kind === "textPresent" && (typeof cl.match === "string" || cl.match?.text));
  if (kind === "textAbsent" && present) {
    const match = typeof present.match === "string" ? present.match : present.match.text;
    return { id: "s164-must-fail-absent", kind: "textAbsent", match, note: "S164 corpus: claims absence of text that textPresent proves present" };
  }
  return null;
}

/* ---------- find a witness contract for each kind ---------- */

function findWitness(kind) {
  for (const f of readdirSync(CONTRACTS).filter((x) => x.endsWith(".json")).sort()) {
    const id = f.replace(/\.json$/, "");
    const contract = JSON.parse(readFileSync(join(CONTRACTS, f), "utf8"));
    const clauses = contract.clauses ?? contract.concepts?.[0]?.clauses ?? [];
    if (!Array.isArray(clauses)) continue;
    const def = KINDS.find((k) => k.kind === kind);
    const idx = clauses.findIndex((cl) => cl.kind === kind && def.witnessFilter(cl));
    if (idx >= 0) return { id, contract, clauses, idx };
  }
  return null;
}

/* ---------- run the corpus ---------- */

if (!existsSync(REPORTS)) mkdirSync(REPORTS, { recursive: true });
const before = new Set(existsSync(REPORTS) ? readdirSync(REPORTS) : []);

const rows = [];
let survived = 0;
let setupError = 0;

for (const def of KINDS) {
  let wit, tmpContract;
  if (def.synthetic) {
    // inject a provably-wrong clause of this kind into a real contract copy
    wit = findWitness("textPresent");
    if (!wit) {
      console.log(`  ⚠ ${def.kind.padEnd(14)} — no base contract for injection → SKIPPED`);
      rows.push({ kind: def.kind, status: "SKIPPED (no base)" });
      survived++;
      continue;
    }
    tmpContract = JSON.parse(JSON.stringify(wit.contract));
    const clause = buildSynthetic(def.kind, tmpContract);
    if (!clause) {
      console.log(`  ⚠ ${def.kind.padEnd(14)} — could not synthesize a provable defect → SKIPPED`);
      rows.push({ kind: def.kind, status: "SKIPPED (no target)" });
      survived++;
      continue;
    }
    tmpContract.clauses.push(clause);
  } else {
    wit = findWitness(def.kind);
    if (!wit) {
      console.log(`  ⚠ ${def.kind.padEnd(14)} — no witness contract found → SKIPPED, not a pass`);
      rows.push({ kind: def.kind, status: "SKIPPED (no witness)" });
      survived++;
      continue;
    }
    tmpContract = JSON.parse(JSON.stringify(wit.contract));
    def.mutator(tmpContract, tmpContract.clauses[wit.idx]);
  }

  // plant the defect in a TEMP contracts dir (real tree untouched)
  const tmp = join(REPORTS, `.mustfail-${def.kind}`);
  const runFixture = (contract) => {
    rmSync(tmp, { recursive: true, force: true });
    mkdirSync(tmp, { recursive: true });
    writeFileSync(join(tmp, `${wit.id}.json`), JSON.stringify(contract, null, 2));
    try {
      execFileSync("node", [RUNNER, `--contracts-dir=${tmp}`, `--concepts=${wit.id}`], {
        stdio: ["ignore", "pipe", "pipe"],
        env: { ...process.env, AUDIT_BASE_URL: BASE_URL },
        timeout: 5 * 60 * 1000,
      });
      return 0;
    } catch (e) {
      return e.status ?? -1;
    }
  };

  // CONTROL: the UNMUTATED witness must be judged green (exit 0) in the same
  // fixture setup — otherwise exit 1 below would be a catch of nothing (the
  // fixture itself fails) and the corpus would count a vacuous catch.
  const controlCode = runFixture(wit.contract);
  if (controlCode !== 0) {
    rmSync(tmp, { recursive: true, force: true });
    console.log(`  ⚠ ${def.kind.padEnd(14)} SETUP-ERROR — control (unmutated ${wit.id}) exit ${controlCode}, a catch here would be vacuous`);
    rows.push({ kind: def.kind, status: "SETUP-ERROR", witness: wit.id, note: `control exit ${controlCode}` });
    setupError++;
    continue;
  }

  // THE VERIFIER'S CONTRACT: exit 0 = all clauses green (mutation SURVIVED
  // = blind spot), exit 1 = at least one failure (mutation CAUGHT),
  // exit 2 = setup/crash. The corpus speaks that language, nothing else.
  let caught = false;
  let note = "";
  const code = runFixture(tmpContract);
  if (code === 0) note = "verifier exit 0 — mutated contract judged GREEN";
  else if (code === 1) {
    caught = true;
    note = "verifier exit 1 — mutation caught (control was green)";
  } else note = `verifier crash (exit ${code}) — SETUP ERROR, not a catch`;
  rmSync(tmp, { recursive: true, force: true });

  if (caught) {
    console.log(`  ✓ ${def.kind.padEnd(14)} CAUGHT — ${def.defect} (witness=${wit.id})`);
    rows.push({ kind: def.kind, status: "CAUGHT", witness: wit.id, note });
  } else if (note.startsWith("verifier crash")) {
    console.log(`  ⚠ ${def.kind.padEnd(14)} SETUP-ERROR — ${note}`);
    rows.push({ kind: def.kind, status: "SETUP-ERROR", witness: wit.id, note });
    setupError++;
  } else {
    console.log(`  ✗ ${def.kind.padEnd(14)} SURVIVED — ${def.defect} (witness=${wit.id}) — VERIFIER BLIND SPOT`);
    rows.push({ kind: def.kind, status: "SURVIVED", witness: wit.id, note });
    survived++;
  }
}

const caughtCount = rows.filter((r) => r.status === "CAUGHT").length;
const ts = new Date().toISOString().replace(/[:.]/g, "-");
const reportPath = join(REPORTS, `must-fail-${ts}.json`);
writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), baseUrl: BASE_URL, rows, caught: caughtCount, total: KINDS.length }, null, 2));

console.log(`\n══ catch-rate: ${caughtCount}/${KINDS.length} planted defects caught ══`);
console.log(`report: ${reportPath}`);
process.exit(setupError > 0 ? 2 : survived > 0 ? 1 : 0);
