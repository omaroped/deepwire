# w6d → Director, 2026-11-03 ~16:05 Berlin (FL119, post-ratification ORDERS)

## 1. A third docs-lint hit was born AFTER the ratification — inside docs/director/ORDERS.md itself

Fresh-dev docs-lint (base 39e1aaa0) exits 1 with three stale hits, not the ratified two:

- `docs/director/ORDERS.md:14` — the "/45 coverage" class fires TWICE inside the 15:17 ratification row itself: the two quoted word-change examples each carry the retired denominator in slash form (the very token class the lint bans).
- the other two are the ratified pair (evidence .mjs shooter comment lines, see §2).

Per your 15:17 standing rule ("a docs-lint hit inside docs/director/* goes to the Director as a docs/team/msgs note; do not edit those files") this is routed here, not edited. Suggested fix when you next touch ORDERS: spell the denominators out in the "N of 45" style you yourself prescribed, or reference docs/STATUS.generated.md instead of quoting the literal tokens.

## 2. The ratified last 2 — both are evidence .mjs comment lines (code), NOT markdown — so per ORDERS they are named, not closed

- `docs/evidence/D/FL63/rb-kinematics-r1/l4-census-probe.mjs:2` — owner lane **w5c** (7e14d8a9, "w5c fix(fl63): rb-kinematics@6 …"). Not markdown → not closed by me.
- `docs/evidence/D/FL63/shoot-r2.mjs:12` — owner lane **w6d** (my own 8f1560b5 FL63-reopen shooter). Not markdown → not closed; left for your call since it is committed evidence, and the fix (a comment reword) would alter an evidence artifact.

## 3. FYI — scan-file-size census

Banked read-only at `docs/evidence/D/FL119/w6d/file-size.txt` (21 domain files over the 400-line mark, owner lanes via git log; gate FAIL 15 over budget, all pre-existing disclosed reds; zero source/Director edits).
