#!/usr/bin/env node
/* S151 — the PR audit strategy.
 *
 * PRs get: changed concepts + a 12.5% stratified sample (seeded by the PR
 * number, stratified by module so EVERY module gets eyes on every PR) +
 * FULL when the shared toolkit, the player, or the audit machinery changed
 * (the S148 map already escalates those — this module owns the STRATEGY).
 * The sample seed makes the sample recorded and reproducible: the same PR
 * number always yields the same concepts.
 *
 * THE HONEST SENTENCE (printed into every PR comment): "all states proven"
 * lives on nightly/main — a PR run is targeted evidence, never the
 * full-catalog proof.
 *
 * Usage:
 *   node scripts/pr-audit-strategy.mjs --pr 42 --paths-file /tmp/paths.txt
 *   node scripts/pr-audit-strategy.mjs --pr 42 --paths a --paths b
 * Outputs: GITHUB_OUTPUT lines (via audit-outputs.emitOutputs) + the PR
 * comment body on stdout.
 */

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mapPaths } from "./concept-of-path.mjs";
import { emitOutputs } from "./audit-outputs.mjs";
import { expectedStates } from "../tests/audit/state-math.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

/* ---------- deterministic stratified sampling ---------- */

const SAMPLE_RATE = 0.125; // 12.5% — the reviewed number

/* largest-remainder apportionment of 12.5% across modules — deterministic,
 * keeps every module non-zero as long as it has ≥1 concept */
export function moduleQuotas(moduleSizes, rate = SAMPLE_RATE) {
  const entries = Object.entries(moduleSizes).map(([mod, size]) => {
    const exact = size * rate;
    return { mod, size, base: Math.floor(exact), frac: exact - Math.floor(exact) };
  });
  let seats = entries.reduce((s, e) => s + e.base, 0);
  const target = Math.round(Object.values(moduleSizes).reduce((a, b) => a + b, 0) * rate);
  const order = [...entries].sort((a, b) => b.frac - a.frac || a.mod.localeCompare(b.mod));
  for (const e of order) {
    if (seats >= target) break;
    if (e.base < e.size) { e.base++; seats++; }
  }
  return Object.fromEntries(entries.map((e) => [e.mod, Math.max(1, Math.min(e.base, e.size))]));
}

/* PRN-seeded pick: sha256(`${seed}:${conceptId}`) — the same PR always
 * samples the same concepts; a different PR number reshuffles. */
export function seededSample(concepts, k, seed) {
  const ranked = [...concepts].sort((a, b) => {
    const ha = createHash("sha256").update(`${seed}:${a}`).digest().readUInt32BE(0);
    const hb = createHash("sha256").update(`${seed}:${b}`).digest().readUInt32BE(0);
    return ha - hb || a.localeCompare(b);
  });
  return ranked.slice(0, Math.min(k, ranked.length)).sort();
}

/* ---------- the strategy ---------- */

export function prStrategy({ prNumber, paths, manifest, cap }) {
  const mapped = mapPaths(paths);
  const changed = mapped.mode === "full" ? [] : mapped.concepts;
  const modules = {};
  for (const c of manifest.concepts) (modules[c.module] ??= []).push(c.id);

  let mode, concepts, reason;
  if (mapped.mode === "full") {
    // toolkit / player / audit machinery / unknown path → FULL (S148 escalation)
    mode = "full";
    concepts = manifest.concepts.map((c) => c.id);
    reason = mapped.unknownPaths.length
      ? `fail-open: ${mapped.unknownPaths.length} unmapped path(s)`
      : "shared-surface change (toolkit/player/audit machinery) — full catalog";
  } else if (mapped.mode === "none") {
    mode = "none";
    concepts = [];
    reason = "no audit-relevant paths changed";
  } else {
    // changed ∪ seeded stratified sample of the REMAINDER
    const quotas = moduleQuotas(Object.fromEntries(Object.entries(modules).map(([m, ids]) => [m, ids.length])));
    const sample = [];
    for (const [mod, ids] of Object.entries(modules)) {
      const remaining = ids.filter((id) => !changed.includes(id));
      const k = Math.min(quotas[mod], remaining.length);
      // guarantee: every module contributes ≥1 eye when it has any remaining concept
      const pick = k > 0 ? seededSample(remaining, k, `pr${prNumber}`) : [];
      sample.push(...pick);
    }
    concepts = [...new Set([...changed, ...sample])].sort();
    mode = "slice";
    reason = `changed(${changed.length}) ∪ seeded-stratified-sample(${sample.length}, seed=pr${prNumber}, 12.5%/module)`;
  }

  let estimatedStates = 0;
  if (concepts.length) {
    estimatedStates = expectedStates(manifest, { concepts }).total; // ONE definition, imported
  }

  return {
    mode,
    concepts,
    catalogSize: manifest.concepts.length,
    estimatedStates,
    prNumber,
    reason,
    changed,
    sampled: mode === "slice" && concepts.length > cap,
    matches: mapped.matches,
    unknownPaths: mapped.unknownPaths,
  };
}

/* ---------- PR comment body (the honest sentence included) ---------- */

export function prComment(strategy) {
  const s = strategy;
  const head = s.mode === "full"
    ? `🔍 **Audit scope: FULL catalog (${s.concepts.length} concepts)** — ${s.reason}.`
    : s.mode === "none"
      ? `🌙 **Audit scope: none** — ${s.reason}.`
      : `🔍 **Audit scope: ${s.concepts.length} concepts** — ${s.reason}.`;
  const confession = `> ⚖️ "All ${s.catalogSize} concepts / every state proven" lives on **nightly and main** — this PR run is targeted evidence${s.sampled ? " and it is marked **SAMPLED** (>cap), never a full-catalog proof" : ""}.`;
  const list = s.mode === "slice" ? `\n\n<details><summary>concept list</summary>\n\n${s.concepts.join(", ")}\n\n</details>` : "";
  return [head, confession].join("\n\n") + list + "\n";
}

/* ---------- CLI ---------- */

function cli() {
  const argv = process.argv.slice(2);
  const get = (n, d = null) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : d);
  const pr = Number(get("--pr"));
  if (!Number.isInteger(pr) || pr < 1) {
    console.error("usage: pr-audit-strategy.mjs --pr <number> --paths <p> [--paths ... | --paths-file f] [--out f]");
    process.exit(2);
  }
  let paths = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--paths") paths.push(argv[++i]);
  }
  const file = get("--paths-file");
  if (file) paths = paths.concat(readFileSync(file, "utf8").split("\n"));
  paths = paths.map((p) => p.trim()).filter(Boolean);
  if (!paths.length) {
    console.error("pr-audit-strategy: no changed paths given (docs-only PR? pass what git diff showed)");
    process.exit(2);
  }

  const manifest = JSON.parse(readFileSync(join(HERE, "../tests/audit/concept-manifest.json"), "utf8"));
  const strategy = prStrategy({ prNumber: pr, paths, manifest, cap: Number(process.env.SLICE_CAP) || 24 });
  const { outputs } = emitOutputs(strategy);
  outputs.pr_number = String(pr);
  outputs.reason = strategy.reason;
  console.log(prComment(strategy));
  const out = get("--out");
  if (out) writeFileSync(out, Object.entries(outputs).map(([k, v]) => `${k}=${v}`).join("\n") + "\n");
  if (process.env.PRINT_STRATEGY) {
    const { outputs: _o, ...rest } = { outputs: null, ...strategy };
    console.error(JSON.stringify(rest, null, 2));
  }
}

if (process.argv[1] && process.argv[1].endsWith("pr-audit-strategy.mjs")) cli();
