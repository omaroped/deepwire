#!/usr/bin/env node
/* S153 — the PR impact annotation.
 *
 * Every content PR changes the PROOF SURFACE, and the PR should say so:
 *   • a new concept adds ≈144 audit states (2 langs × 5 steps × 5 stepT
 *     + its loop's full-period phases — the exact number is derived, the
 *     144 is only the catalog average: 8,928/62)
 *   • a removed concept subtracts its states
 *   • a step-count or loop-period change moves states too (+1 step =
 *     +10 guided states for a 2-language concept)
 *   • the projected nightly impact = what the nightly's full-catalog
 *     state count becomes
 *
 * Inputs are two manifests (base = merge-base, head = PR head). Output is
 * the annotation text; nothing here guesses — everything derives from the
 * canonical state math (tests/audit/state-math.mjs).
 *
 * Usage:
 *   git show <base>:tests/audit/concept-manifest.json > /tmp/base.json
 *   node scripts/pr-impact.mjs --base /tmp/base.json [--head tests/audit/concept-manifest.json]
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { expectedStates } from "../tests/audit/state-math.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const HEAD_DEFAULT = resolve(HERE, "../tests/audit/concept-manifest.json");

export function impactText(baseManifest, headManifest) {
  const baseIds = new Set(baseManifest.concepts.map((c) => c.id));
  const headById = new Map(headManifest.concepts.map((c) => [c.id, c]));
  const baseById = new Map(baseManifest.concepts.map((c) => [c.id, c]));
  const headIds = new Set(headManifest.concepts.map((c) => c.id));

  const added = [...headIds].filter((id) => !baseIds.has(id));
  const removed = [...baseIds].filter((id) => !headIds.has(id));
  const changed = [...headIds].filter((id) => baseIds.has(id) && (
    baseById.get(id).steps !== headById.get(id).steps ||
    (baseById.get(id).loopPeriodSec ?? 6) !== (headById.get(id).loopPeriodSec ?? 6)
  ));

  const baseStates = expectedStates(baseManifest).total;
  const headStates = expectedStates(headManifest).total;
  const delta = headStates - baseStates;

  const lines = [];
  lines.push(`📐 **Proof-surface impact**`);
  lines.push(``);
  lines.push(`- audit states: ${baseStates} → **${headStates}** (${delta >= 0 ? "+" : ""}${delta})`);
  if (added.length) {
    for (const id of added) {
      const c = headById.get(id);
      const st = expectedStates(headManifest, { concepts: [id] }).total;
      lines.push(`- ➕ new concept \`${id}\` (${c.module}, ${c.steps} steps, ${c.loopPeriodSec ?? 6}s loop) → **+${st} states**`);
    }
  }
  for (const id of removed) lines.push(`- ➖ removed concept \`${id}\` → **−${expectedStates(baseManifest, { concepts: [id] }).total} states**`);
  for (const id of changed) {
    const b = baseById.get(id), h = headById.get(id);
    const per = expectedStates(headManifest, { concepts: [id] }).total - expectedStates(baseManifest, { concepts: [id] }).total;
    lines.push(`- 🔧 \`${id}\` changed (${b.steps}→${h.steps} steps, ${b.loopPeriodSec ?? 6}s→${h.loopPeriodSec ?? 6}s loop) → **${per >= 0 ? "+" : ""}${per} states**`);
  }
  if (!added.length && !removed.length && !changed.length) lines.push(`- no concept set/shape changes — the proof surface is unchanged`);
  lines.push(``);
  lines.push(`🌙 Projected nightly: **${headStates} states** across ${headManifest.concepts.length} concepts${added.length ? ` (the nightly's catalog grows to ${headManifest.concepts.length})` : ""}.`);
  lines.push(``);
  lines.push(`> 💡 The plan's "≈144/concept" is the catalog AVERAGE (${baseStates}/${baseManifest.concepts.length}); each concept's exact count is derived from its steps and loop period.`);
  return lines.join("\n") + "\n";
}

/* ---------- CLI ---------- */

function cli() {
  const argv = process.argv.slice(2);
  const get = (n, d = null) => (argv.includes(n) ? argv[argv.indexOf(n) + 1] : d);
  const basePath = get("--base");
  if (!basePath) {
    console.error("usage: pr-impact.mjs --base <manifest.json> [--head <manifest.json>]");
    process.exit(2);
  }
  const base = JSON.parse(readFileSync(basePath, "utf8"));
  const head = JSON.parse(readFileSync(get("--head", HEAD_DEFAULT), "utf8"));
  console.log(impactText(base, head));
}

if (process.argv[1] && process.argv[1].endsWith("pr-impact.mjs")) cli();
