/* ============================================================
   scene-line-cap — the ≤160-char line cap (ORDERS 12:07, the
   309b90ed/64c15c0a companion law).

   WHY: packing comments into 200-330-char lines to get under the
   ≤400-line law "meets the letter of the law and defeats its
   purpose" (the Director, 12:07). This cap makes the packing trick
   impossible for the four files that were compacted that way, so
   the w1 split restores readable code and CANNOT be undone by
   re-packing.

   SCOPE: the four scene files the 12:07 review named —
   py-lists-scene.tsx, py-dicts-scene.tsx, py-sets-scene.tsx,
   py-tuples-scene.tsx (w1's split lane). A repo-wide ≤160 scan
   (done 14:20Z) shows 106 animation .tsx files with SOME line over
   160 (JSX closing tags, long className strings — 1-6 chars over in
   the extreme majority); a repo-wide cap would be red on ~106 files
   and touch four agents' lanes at once. The order's own end state —
   "green after w1's split" — scopes this law to the four split
   files. Widening it is a Director call, not a quiet edit.

   RATCHET (never weakens):
   - every line of the four files must be ≤ 160 chars, EXCEPT the
     entries pinned in RATCHET below — each entry pins the file's
     CURRENT over-count; the count may only go DOWN (any new >160
     line fails even in a listed file);
   - the ratchet set is pinned EXACTLY: adding a file fails;
   - when w1's split lands, w1 DELETES the entries (the law then
     enforces the pure cap on the split files).

   RED-BEFORE PROOF (captured 2026-10-26T1440Z, on tip 5640deba +
   the nat fix worktree): the pure cap (no ratchet) fails 4/4 files —
   py-lists 299 max / 7 over, py-dicts 321 / 5, py-sets 326 / 7,
   py-tuples 306 / 6. The ratchet below encodes exactly that state.
   ============================================================ */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../../src/components/animations/python");

const CAP = 160;

/* the pinned ratchet: file → [current max line length, current
   over-count]. Both numbers may only go DOWN; the set may only
   SHRINK. Counts from the 14:20Z survey on tip 5640deba.
   2026-10-26 w1: the four-scene split LANDED (3be61ea) — every line
   of all four files is ≤ 160, so each entry's over-count is 0 and
   the max is re-pinned to the split files' real maxima (the pure
   cap is now enforced; the ratchet keeps holding the floor). */
const RATCHET = {
  "py-lists-scene.tsx": [160, 0],
  "py-dicts-scene.tsx": [160, 0],
  "py-sets-scene.tsx": [160, 0],
  "py-tuples-scene.tsx": [159, 0],
};

/* the four files of the 12:07 review item — the law's whole scope */
const SCOPE = [
  "py-lists-scene.tsx",
  "py-dicts-scene.tsx",
  "py-sets-scene.tsx",
  "py-tuples-scene.tsx",
];
/* the scope is exactly the ratchet's keys — no drift either way */
ok("the law's scope IS the ratchet set (no unwatched file, no invention)",
  JSON.stringify(Object.keys(RATCHET).sort()) === JSON.stringify([...SCOPE].sort()));

for (const f of SCOPE) {
  const lines = readFileSync(join(ROOT, f), "utf8").split("\n");
  const over = [];
  let maxw = 0;
  for (const [i, l] of lines.entries()) {
    if (l.length > maxw) maxw = l.length;
    if (l.length > CAP) over.push(i + 1);
  }
  const [pinMax, pinOver] = RATCHET[f];
  ok(`${f}: max line ${maxw} ≤ pinned ${pinMax} (only shrinks)`, maxw <= pinMax);
  ok(`${f}: ${over.length} lines over ${CAP} ≤ pinned ${pinOver} (only shrinks)`, over.length <= pinOver);
  if (over.length === 0) {
    ok(`${f}: over-cap entries REMOVED from the ratchet (w1's split landed)`, pinOver === 0);
  }
}

process.exit(failures() === 0 ? 0 : 1);
