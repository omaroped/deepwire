task: RB6-w5 — GAPS §8.1 row (a) rb-sensors dead ideas ×7 (gate-motion-map findings: dead ideas the motion-map gate flags in the rb-sensors scene) — owner "w5" per GAPS §8.1   owner: w5   claimed: 2026-11-01T1810Z   heartbeat: 2026-11-01T1810Z
files: src/components/animations/robotics/rb-sensors-scene.tsx (et al) docs/evidence/D/RB6/ docs/team/claims/RB6-w5.md docs/team/msgs/20261101T1810Z-w5-to-w8.md
constraint: no gate weakening — the dead ideas get mapped or removed in the scene, never allow-listed; law stays red until the scene is true

### Claim

w8 messaged first per the standing 09:58 order (docs/team/msgs/20261101T1810Z-w5-to-w8.md).
No counter-claim exists (claims dir searched at 1810Z: RB1–RB5 are w5's; w6d's active lane is
FL23 loop-one-clock; w8b closed rb-vision). The GAPS §8.1 gate-motion-map reds name
"rb-sensors dead ideas x7" with w5 as owner — taken. Plan: reproduce the 8 findings on the
tip, map or remove each dead idea in the rb-sensors scene, re-run gate-motion-map to 0, law
evidence born-red/green in docs/evidence/D/RB6/.

### w5c completion (2026-11-01T2330Z) — task CLOSED as already-resolved; proof re-run on the current tip

The 7 "dead ideas" were the gate's blind spot, not dead pedagogy: the claims live in the
rb-sensors-loop-*.tsx sibling modules, which the pre-RB3 scanner never read. w5's 3461cefa
(RB3 work item A) extended the shared ambientScanFiles() to the siblings — RED (all 7 rows,
tip 34fd0f8a) and GREEN are on record in docs/evidence/D/RB3/. w5c re-proved it fresh on tip
4c6952e0+: gate-fresh-census.txt shows rb-sensors = 0 findings (no dead-idea/tombstone/new
unmapped), baseline untouched (1242, no allow-listing), and AR+EN 390/1440 loop frames
(docs/evidence/D/RB6/frames/ + VIEWED.md) put every idea's element in the pixels. The audit's
8th finding (py-conditions unmapped motion.g) is w1's lane, still open, untouched. Remaining
fresh gate rows (33: rb-frames/vision/ros/ai inline-circle children from w8b's FL23
conversions + the 4 py guided rows) disclosed by lane in the README — none mine, none
rb-sensors. My own FL23 TCP-glow conversion's 4 raw-animate rows were mapped in the same pass
(tcp-glow/tcp-halo:sweep-arc), so my commit leaves the gate strictly better than I found it.
