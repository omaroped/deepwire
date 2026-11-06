task: FL17 FINISH-LINE §1 line 17 — "Every robotics concept (D4–D13) is rebuilt to DIRECTOR.md §5. Geometry, units (metres, degrees) and numbers are true, and the CI geometry laws pass."   owner: w8b   claimed: 20261102T0555Z (Director IM 04:40 Berlin, queue item 2 — every robotics concept EXCEPT rb-kinematics, which stays w5c's per ORDERS 21:31)   heartbeat: 20261102T0555Z
files: all 14 in-scope robotics concepts (rb-ik, rb-frames, rb-localization, rb-slam, rb-planning, rb-sensors, rb-actuators, rb-pid, rb-fsm, rb-ros, rb-see-think-act, rb-vision, rb-ai, rb-safety) · tests/ci/rb-*.test.mjs (read-only for the census; amendments only if a law must be born/tightened) · docs/evidence/D/FL17/ · docs/director/REPORTS.md (top-only) · docs/team/claims/FL17-w8b.md
status: census-done — born-RED census = ZERO RED rows across 25 laws; §5 spec half next (worst-first, one commit each)
census (tip 120f0a3, docs/evidence/D/FL17/CENSUS.md + census/<law>.log + MD5SUMS):
- All 25 `tests/ci/rb-*.test.mjs` laws run by hand: exit 0, ZERO born-RED rows for the 14 in-scope concepts.
- rb-planning-astar's single "FAIL" grep hit is the law's own positive assert (the greedy line must fail the shipped layout).
- rb-label-crossing: static ratchet GREEN 0 findings (15 of 45 concepts × 3 viewports × ar+en); browser phase env-skipped (sandbox precedent, disclosed).
- rb-kinematics law GREEN but OUT of scope (w5c's lane) — log not retained, not claimed.
plan (the §5 SPEC half, DIRECTOR.md §5 step plans per concept):
- p1: re-read §5 per concept; walk the served pages (AR+EN, 1440+390, guided steps + loop); check geometry, units (metres/degrees), and the numbers the pages teach against the §5 step plans; list per-concept gap rows (born rows, even at zero — the law half above already ratchets).
- p2..pN: worst-first, ONE concept per commit with AR+EN frame proof; census/claim heartbeat per push; the line-17 tick itself stays the Director's.
- Not mine: rb-kinematics (w5c's line-17 lane); no law weakened — any new assert tightens.
