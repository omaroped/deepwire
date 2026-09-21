#!/usr/bin/env node
/* S149 — fail-open + the output contract.
 *
 * The bridge between the S148 mapper (a DECISION) and the CI graph (an
 * EXECUTION). Owns three things and one definition each:
 *
 * 1. FAIL-OPEN proof duty: the mapper already returns mode=full when ANY
 *    path is unknown; this module re-asserts that invariant before
 *    publishing outputs — a mapper bug that "loses" unknown paths must not
 *    be able to publish a lying slice.
 * 2. THE OUTPUT CONTRACT: GitHub Actions `$GITHUB_OUTPUT` lines
 *      mode=full|slice|none
 *      concepts=<csv>
 *      sampled=true|false
 *      estimated_states=<n>
 *    `sampled=true` marks a slice that exceeds the cap: such a report may
 *    be green, but it can NEVER masquerade as the full-catalog proof —
 *    "all states proven" lives on nightly/main, never on a truncated PR run.
 * 3. COVERAGE METADATA: coverageMeta() — the ONE definition of the
 *    `coverage` block written into every audit report.json (run-audit.mjs
 *    imports it). A slice report carries its own confession.
 *
 * CLI:  node scripts/audit-outputs.mjs --mapper-json <file|-> [--out <file>]
 *       (reads the mapper's stdout JSON, writes GITHUB_OUTPUT lines)
 * Lib:  import { emitOutputs, coverageMeta } — tested in
 *       tests/ci/audit-outputs.test.mjs
 */

import { readFileSync, writeFileSync } from "node:fs";

/* The slice-size cap above which a slice is annotated "sampled".
 * Rationale: ≈24 concepts ≈ 3,456 audit states ≈ 40% of the catalog — at
 * that point the run is approaching a full audit's cost while still being
 * partial, which is exactly the "looks comprehensive, isn't" trap. Env
 * override for experiments; the default is the reviewed number. */
export const SLICE_CAP_DEFAULT = 24;
export function sliceCap(env = process.env) {
  const raw = env.SLICE_CAP;
  if (raw === undefined || raw === "") return SLICE_CAP_DEFAULT;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) throw new Error(`SLICE_CAP must be a positive integer (got "${raw}")`);
  return n;
}

/* ---------- coverage metadata (ONE definition — imported by run-audit) ---------- */

export function coverageMeta({ catalogSize, requested, sampled = false }) {
  if (!Number.isInteger(catalogSize) || catalogSize < 1) {
    throw new Error(`coverageMeta: catalogSize must be a positive integer (got ${catalogSize})`);
  }
  if (!Array.isArray(requested)) throw new Error("coverageMeta: requested must be an array of concept ids");
  const uniq = [...new Set(requested)];
  const mode = uniq.length === catalogSize ? "full" : uniq.length === 0 ? "none" : "slice";
  return {
    mode,
    sampled: Boolean(sampled),
    concepts: mode === "full" ? ["*"] : uniq.sort(),
    conceptCount: uniq.length,
    catalogSize,
    // the confession, in one machine-readable sentence:
    proven: mode === "full" && !sampled ? "full-catalog" : `${mode}${sampled ? "+sampled" : ""} (${uniq.length}/${catalogSize})`,
  };
}

/* ---------- the output contract ---------- */

/* Validate + publish. Returns the outputs object; writes GITHUB_OUTPUT
 * lines when `out` (a file path or "GITHUB_OUTPUT" env-semantic "-" is
 * provided by the caller). Throws on any contract violation — publishing
 * garbage outputs is worse than failing the step. */
export function emitOutputs(mapperResult, { out = null, cap = sliceCap(), writeFile = writeFileSync } = {}) {
  const r = mapperResult;
  if (!r || typeof r !== "object") throw new Error("emitOutputs: mapper result missing");
  // fail-open re-assertion: unknown paths MUST mean full
  if (Array.isArray(r.unknownPaths) && r.unknownPaths.length > 0 && r.mode !== "full") {
    throw new Error(`emitOutputs: FAIL-OPEN VIOLATION — ${r.unknownPaths.length} unknown path(s) but mode=${r.mode}`);
  }
  if (!["full", "slice", "none"].includes(r.mode)) throw new Error(`emitOutputs: unknown mode "${r.mode}"`);
  if (!Array.isArray(r.concepts)) throw new Error("emitOutputs: concepts must be an array");
  if (r.mode === "full" && r.unknownPaths?.length) {
    // legal (fail-open full) — but say so, so the run is not mistaken for a scheduled full proof
    // sampled stays false: a FULL run is a full proof regardless of why it was triggered
  }

  const concepts = [...new Set(r.concepts)];
  const sampled = r.mode === "slice" && concepts.length > cap;
  const outputs = {
    mode: r.mode,
    concepts: concepts.join(","),
    sampled: sampled ? "true" : "false",
    estimated_states: String(r.estimatedStates ?? 0),
  };

  const lines = Object.entries(outputs).map(([k, v]) => `${k}=${v}`);
  if (out) writeFile(out, lines.join("\n") + "\n");
  const meta = Number.isInteger(r.catalogSize) && r.catalogSize > 0
    ? coverageMeta({ catalogSize: r.catalogSize, requested: concepts, sampled })
    : null; // synthetic/partial results carry no catalog anchor — no meta to confess
  return { outputs, sampled, meta };
}

/* ---------- CLI ---------- */

function cli() {
  const argv = process.argv.slice(2);
  const get = (name) => {
    const i = argv.indexOf(name);
    return i >= 0 ? argv[i + 1] : null;
  };
  const src = get("--mapper-json");
  if (!src) {
    console.error("usage: audit-outputs.mjs --mapper-json <file|-> [--out <file>]");
    process.exit(2);
  }
  const raw = src === "-" ? readFileSync(0, "utf8") : readFileSync(src, "utf8");
  const mapper = JSON.parse(raw);
  const { outputs, meta } = emitOutputs(mapper, { out: get("--out") });
  console.log(JSON.stringify({ outputs, coverage: meta }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("audit-outputs.mjs")) {
  cli();
}
