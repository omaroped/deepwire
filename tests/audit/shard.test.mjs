#!/usr/bin/env node
/* S144 — the sharding unit test.
 *
 * Proves, against the CANONICAL concept manifest:
 *   1. union   : ⋃ shard(i) for i=1..N === full catalog (every id lands somewhere)
 *   2. disjoint: no id lands in two shards (intersection empty)
 *   3. golden  : the assignment for pinned concept ids matches the
 *                recorded vectors — a silent hash/algorithm change fails
 *   4. parse   : malformed --shard values are rejected (exit 2 class)
 *
 * Runs under node or bun; exit 0 clean / 1 violation.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { shardAssign, shardOf, parseShardFlag } from "./shard.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "concept-manifest.json"), "utf8"));
const IDS = manifest.concepts.map((c) => c.id);

let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (!ok) failures++;
};

/* golden vectors (S144): recorded 2026-09-21 — the assignment contract.
   If these fail, the assignment CHANGED and every historical shard
   report's meaning changed with it. That is a migration, not a fix. */
const GOLDEN = [
  ["ip-address", 4, 1],
  ["dns", 4, 3],
  ["rb-industrial", 4, 1],
  ["py-variables", 4, 1],
  ["dr-anatomy", 4, 2],
];
for (const [id, N, want] of GOLDEN) {
  check(shardOf(id, N) === want, `golden: shardOf(${id}, ${N}) === ${want} (got ${shardOf(id, N)})`);
}

/* invariants for several shard counts */
for (const N of [2, 3, 4, 8]) {
  const buckets = Array.from({ length: N }, () => []);
  for (const id of IDS) buckets[shardAssign(id, N)].push(id);

  const union = new Set(buckets.flat());
  check(union.size === IDS.length && IDS.every((id) => union.has(id)),
    `N=${N}: union of shards === full catalog (${union.size}/${IDS.length})`);

  let disjoint = true;
  for (let a = 0; a < N; a++)
    for (let b = a + 1; b < N; b++)
      if (buckets[a].some((id) => buckets[b].includes(id))) disjoint = false;
  check(disjoint, `N=${N}: shard intersection empty`);

  const min = Math.min(...buckets.map((b) => b.length));
  const max = Math.max(...buckets.map((b) => b.length));
  console.log(`  · N=${N} sizes: ${buckets.map((b) => b.length).join("/")} (skew ${max - min}, informational)`);
}

/* 1..N coverage: every shard index in range is referenced by ≥0 ids (nothing
   to assert beyond the union above) — but parseShardFlag must be strict */
const bad = ["0/4", "5/4", "2", "a/b", "-1/4", ""];
check(bad.every((v) => { try { parseShardFlag(v); return false; } catch { return true; } }),
  "parse: malformed --shard values rejected");
check(parseShardFlag("2/4").i === 2 && parseShardFlag("2/4").N === 4, "parse: 2/4 → {i:2,N:4}");
check(parseShardFlag(null) === null, "parse: absent flag → null");

console.log(failures ? `\nshard.test: ${failures} FAILURE(S)` : "\nshard.test: all invariants hold");
process.exit(failures ? 1 : 0);
