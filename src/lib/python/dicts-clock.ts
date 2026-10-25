/* ============================================================
   The Python dict lookup clock (D14-py-e) — the pure, JSX-free
   schedule AND hash table of the py-dicts ambient loop. THE HASH
   TRUTH (the Director's 08:42 rejection of the linear-scan
   story): the loop shows ONE real key lookup per cycle — the
   dict sits complete, the key is asked at the gate, hash(key) is
   COMPUTED with a real deterministic integer fold, the hash
   NAMES the bucket (hash % BUCKET_COUNT), the lookup jumps
   DIRECTLY to that one slot — one probe, no visiting of the
   other pairs, no scan — and the pair at that slot answers with
   its value. Then the lookup clears and the dict sits complete
   again, so the LAST FRAME EQUALS THE FIRST (L4 by construction).

   The fold is djb2 (D. J. Bernstein's documented hash): h starts
   at 5381 and every UTF-8 byte b does h = (h × 33 + b) mod 2^32.
   Why not the FNV-1a the order sketches: over these three drawn
   keys FNV-1a collides at every small table size (mod 3 through
   6 some pair shares a slot), and NO collision is drawn — djb2
   sends the three keys to three DISTINCT slots mod 3, so the
   drawn table is honest: every key in its real hash slot, one
   probe. The CI test re-implements the fold from this comment
   alone and pins the module to it.

   The same schedule math is what tests/ci/py-dicts-loop.test.mjs
   asserts against. The dict below is the stage's dict — the CI
   law pins it to the texts file's DRAWERS. Rhythm constants ride
   the shared iteration standard (PY_LOOP_DUR, OUTRO_GLIDE_S,
   FADE_S, PLATEAU_FLOOR_S, plateauS). No stochastic source —
   same inputs → same numbers, everywhere (the seeded truth).

   Beat schedule, one 24 s cycle:
     0.0– 2.0  intro   the dict sits complete (the seam state)
     2.0– 5.8  ask     the key stands at the gate; hash computes
     5.8– 9.0  jump    hash names bucket 1 — ONE direct probe
     9.0–20.4  answer  the pair at that bucket answers; the value
                       returns to the gate
    20.4–24.0  outro   the lookup clears, the dict is complete
   ============================================================ */

import { PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S, PLATEAU_FLOOR_S, plateauS } from "./iteration";

export interface DictPair {
  k: string; /* the key — what the hash digests and the slot compares */
  v: string; /* the value — what the match returns (display-ready) */
}

/** the real dict on stage — byte-identical to the texts file's
 *  DRAWERS (same pairs, same order); the CI law test pins them */
export const DICT: DictPair[] = [
  { k: "الاسم", v: '"سارة"' },
  { k: "المدينة", v: '"الرياض"' },
  { k: "العمر", v: "27" },
];

/** the drawn table's slot count — three pairs, three slots */
export const BUCKET_COUNT = 3;

/** djb2 (documented fold) over the key's UTF-8 bytes:
 *  h = 5381; h = (h × 33 + byte) mod 2^32. Deterministic — the
 *  same key → the same integer in the browser, this module and
 *  the CI test (the seeded truth, no stochastic source). */
export function hashKey(key: string): number {
  const bytes = new TextEncoder().encode(key);
  let h = 5381;
  for (let i = 0; i < bytes.length; i++) h = (Math.imul(h, 33) + bytes[i]) >>> 0;
  return h >>> 0;
}

/** the bucket a key lives in: hash(key) % BUCKET_COUNT */
export const bucketOf = (key: string): number => hashKey(key) % BUCKET_COUNT;

/** the drawn table: slot i holds the pair whose key hashes to i —
 *  derived from the REAL hash, never hand-placed. If two of these
 *  keys ever collided, this throw would force a redesign, since
 *  no collision probe is drawn (Director 08:42). */
function buildSlots(): DictPair[] {
  const slots: Array<DictPair | null> = new Array(BUCKET_COUNT).fill(null);
  for (const p of DICT) {
    const b = bucketOf(p.k);
    if (slots[b]) throw new Error(`hash collision: "${p.k}" and "${slots[b].k}" both land in bucket ${b}`);
    slots[b] = p;
  }
  return slots as DictPair[];
}

/** the slots in bucket order — the drawn rows, badge i = bucket i */
export const SLOTS: DictPair[] = buildSlots();

/** the asked key's index in the dict (insertion order) */
export const ASK_INDEX = 1;

/** the pair the lookup finds — its key was asked, its value returns */
export const FOUND: DictPair = DICT[ASK_INDEX];

export interface Probe {
  bucket: number; /* the slot this probe touched */
  key: string | null; /* the key that slot holds (null = empty) */
  hit: boolean; /* the slot's key IS the asked key */
}

/** the REAL lookup as a probe walk: jump straight to
 *  hash(key) % BUCKET_COUNT, compare THAT slot's key, stop at the
 *  hit. The step loop is the open-addressing walk a collision
 *  would need — the drawn keys never take a second step. For
 *  المدينة this is exactly ONE probe: the hash names bucket 1 and
 *  bucket 1 holds المدينة — no scan, no in-order comparisons. */
export function lookupProbes(key: string): Probe[] {
  const out: Probe[] = [];
  const start = bucketOf(key);
  for (let step = 0; step < BUCKET_COUNT; step++) {
    const b = (start + step) % BUCKET_COUNT;
    const p: DictPair | null = SLOTS[b] ?? null;
    const hit = p !== null && p.k === key;
    out.push({ bucket: b, key: p ? p.k : null, hit });
    if (hit) break; /* the hit stops everything — one probe */
  }
  return out;
}

/** the cycle's real probe walk — the law pins its length to 1 */
export const PROBES: Probe[] = lookupProbes(FOUND.k);

/** how many slots the lookup touched: exactly ONE (the hash law) */
export const PROBE_COUNT = PROBES.length;

/** the one touched bucket — the trace's target, shown at the gate */
export const TOUCHED_BUCKET = PROBES[0].bucket;

/* ---------- L6: the beat constants (one 24 s clock) ---------- */

/** the dict sits complete before the ask */
export const INTRO_S = 2;
/** the ask: the key stands at the gate while hash(key) computes */
export const ASK_S = 3.8;
/** the jump: the hash's one direct probe, gate → bucket */
export const JUMP_S = 3.2;
/** the answer holds — the value readout, the cycle's payoff */
export const ANS_S = 11.4;

export interface Window {
  at: number;
  until: number;
}

/** the ask: the key stands at the gate while the hash computes */
export function askWindow(): Window {
  return { at: INTRO_S, until: INTRO_S + ASK_S };
}

/** the jump: ONE direct probe from the gate to the hashed bucket */
export function probeWindow(): Window {
  const ask = askWindow();
  return { at: ask.until, until: ask.until + JUMP_S };
}

/** the question stands at the gate from the ask until the probe
 *  lands (the compute readout stays while its effect travels) */
export function questionWindow(): Window {
  return { at: askWindow().at, until: probeWindow().until };
}

/** the answer: the pair at the touched bucket returns its value */
export function answerWindow(): Window {
  const probe = probeWindow();
  return { at: probe.until, until: probe.until + ANS_S };
}

/** the lit window: the trace + the touched bucket's ring stay lit
 *  from the jump through the answer (where the value came from) */
export function litWindow(): Window {
  return { at: probeWindow().at, until: answerWindow().until };
}

/** the outro: the lookup clears and the dict sits complete again —
 *  exactly the shared glide length, closing at the wrap (L4) */
export function outroWindow(): Window {
  return { at: PY_LOOP_DUR - OUTRO_GLIDE_S, until: PY_LOOP_DUR };
}

/** L3: does this window hold FULL contrast ≥ the floor after its
 *  symmetric edge fades? */
export const plateauOk = (w: Window): boolean => plateauS(w.at, w.until, FADE_S) >= PLATEAU_FLOOR_S;
