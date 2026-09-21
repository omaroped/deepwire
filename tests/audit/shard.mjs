#!/usr/bin/env node
/* S144 — deterministic shard assignment.
 *
 * Shard membership is a PURE FUNCTION of the concept id:
 *   shard(id, N) = first 32 bits of sha256(id), mod N
 *
 * sha256 is stable across machines, Node/Bun versions and decades —
 * the assignment contract is therefore portable (a shard report from
 * any machine describes the same slice). Because it is a function:
 *   • the union of shards i=1..N is ALWAYS the full catalog
 *   • the intersection of any two shards is ALWAYS empty
 * tests/audit/shard.test.mjs proves both invariants against the
 * canonical manifest, plus pins golden vectors so a silent algorithm
 * change (e.g. someone "improving" the hash) fails loudly.
 */

import { createHash } from "node:crypto";

export function shardAssign(conceptId, N) {
  if (!Number.isInteger(N) || N < 1) throw new Error(`shardAssign: N must be a positive integer (got ${N})`);
  const h = createHash("sha256").update(conceptId).digest();
  return h.readUInt32BE(0) % N; // 0-based
}

export function shardOf(conceptId, N) {
  return shardAssign(conceptId, N) + 1; // 1-based, matches --shard=i/N
}

/* parse "--shard=i/N" → { i, N } or null; exits 2 on malformed input */
export function parseShardFlag(raw) {
  if (raw == null) return null;
  const m = String(raw).match(/^(\d+)\/(\d+)$/);
  if (!m) throw new Error(`--shard expects i/N (1-based), e.g. --shard=2/4 — got "${raw}"`);
  const i = Number(m[1]), N = Number(m[2]);
  if (N < 1 || i < 1 || i > N) throw new Error(`--shard: need 1 ≤ i ≤ N — got "${raw}"`);
  return { i, N };
}
