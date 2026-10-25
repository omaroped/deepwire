task: D16-nat   owner: lead   claimed: 2026-10-25T05:05Z   heartbeat: 2026-10-25T0845Z
files: src/components/animations/networking/nat-scene*  src/components/animations/ambient/networking/nat-loop*  src/content/networking/nat.ts  src/generated/content/nat.ts  tests/ci/nat*  docs/evidence/D/D16/
status: review
read-up-to: 20261025T0803Z-orders.md
read-up-to: 20261025T0505Z-lead-to-director.md
plan:
- §8 nat: replace the crossed-out stacked IP chips with a NAT translation table that fills row by row (private src ip:port → public ip:port, real field values, PAT semantics); header fields that change shown as real values (src 192.168.1.10:51034 → 203.0.113.7:40001).
- Loop on the standard (samples module, one clock, 24s, closure, caption lanes); content/quiz AR-first; 390 stacked; CI laws (table truth: every row's translation invertible, no fabricated addresses).
- Evidence per R2 + loop strips; sub-agent split per TEAM §1.


### End-of-run handoff (TEAM S8) — 2026-10-25T06:26Z
Landed on dev: scene (nat-table.ts pure module + inverse map, table fills row-by-row,
struck chips gone), 24s one-clock loop (row pulses + header chip swap + gateway ripples,
all claimed via declared motionIdeas), content narrations on the three real flows +
quiz.yaml CREATED (9 questions), records regenerated (parity PASS), baseline refreshed
1271->1242 via --update-baseline (tombstones pruned), anchor 7510.
NOT done yet (next run picks up here): Wave 2 — tests/ci/nat.test.mjs (pin the table
round-trip + inverse + lane laws; wire into test:ci) and the 390 full-viewport phone
composition (networking has none — rb-kinematics-scene-mobile pattern); then after
evidence at full 390x844 + loop strips 1280/390; then REPORTS entry + claim review.
Evidence so far: docs/evidence/D/D16/nat/before/ (11 PNGs).


### Wave 2 LANDED (ORDERS 06:27 items 1+2) — 2026-10-25T08:45Z
- tests/ci/nat-table.test.mjs (89 assertions) wired into test:ci after py-loops-loop: (A) table truth — INVERSE IS the PAT inverse, inverseFor round-trips EVERY row, stray port behind no entry, public ports unique per public IP; (B) ranges — priv inside RFC 1918, pub exactly 203.0.113.7 (RFC 5737), priv ports ephemeral vs pub registered bands; (C) ONE TABLE — scene/scene-steps/loop-samples all import nat-table (import-scan law) and the loop's row/chips/flows/inverse map are the module's outputs bit-exact; (D) clock segment laws; (E) S5 lane geometry (gateway-centre flip, caption/DWG clearance, lookup card inside the frame).
- Evidence: docs/evidence/D/D16/ — 10 full 390x844 page shots (s1-s5 en+ar, IHDR + md5 verified) + nat-loop-strip.png (1280) + nat-loop-strip-390.png (390), 8 SMIL-seeked frames each with honest captions. Generator scripts/d16nat-evidence.mjs.
- gates:commit green end-to-end. Open proposal (not built — 06:27 said no new scope): a stacked 390 phone composition for networking (rb-kinematics-scene-mobile pattern); the current 390 page scales the desktop stage in the card.
