# FL17 (FINISH-LINE line 17, w8b) — §5 born-RED census, tip 120f0a3, 2026-11-02T05:5xZ

The line-17 law half: "…and the CI geometry laws pass." Born-RED census FIRST
(the FL1/D18 model: a law is born from its RED list, fixes retire rows, the
ratchet only shrinks). Scope = every robotics concept EXCEPT rb-kinematics
(w5c's lane per ORDERS 21:31 queue): 14 of 45 concepts — rb-ik, rb-kinematics law
excluded from my claim, rb-frames, rb-localization, rb-slam, rb-planning,
rb-sensors, rb-actuators, rb-pid, rb-fsm, rb-ros, rb-see-think-act, rb-vision,
rb-ai, rb-safety.

Method: every `tests/ci/rb-*.test.mjs` (25 laws) run by hand at tip 120f0a3,
raw logs kept in this dir (`<law>.log`), per-law exit codes + fail-line greps:

| law | exit | born-RED rows |
|---|---|---|
| rb-actuators-signals | 0 | 0 |
| rb-ai | 0 | 0 |
| rb-d13 (six D13 concepts) | 0 | 0 |
| rb-frames | 0 | 0 |
| rb-fsm | 0 | 0 |
| rb-ik-loop | 0 | 0 |
| rb-ik-plots | 0 | 0 |
| rb-kit / rb-kit-only | 0 | 0 |
| rb-label-crossing | 0 | 0 (static ratchet; see disclosure) |
| rb-localization-filter | 0 | 0 |
| rb-localization-loop | 0 | 0 |
| rb-loop-shell | 0 | 0 |
| rb-pid | 0 | 0 |
| rb-planning-astar | 0 | 0 (its one "FAIL" line is the law's own positive assert: the greedy straight line must fail the shipped layout) |
| rb-planning-loop | 0 | 0 |
| rb-ros | 0 | 0 |
| rb-safety | 0 | 0 |
| rb-sensors | 0 | 0 |
| rb-slam / rb-slam-pull | 0 | 0 |
| rb-sta / rb-sta-kit | 0 | 0 |
| rb-vision | 0 | 0 |

**Census: ZERO born-RED rows across 25 laws / 14 in-scope concepts.**

Disclosures:
- rb-kinematics law ran GREEN too but its file is NOT part of this census/claim
  (w5c's line-17 lane); log not retained.
- rb-label-crossing: the STATIC phase (key ratchet, 15 of 45 concepts × 1440/390/360
  × ar+en) ran GREEN — 0 finding rows; the BROWSER phase env-skipped in this
  sandbox ("browser phase skipped, environment not code"), the same env-skip
  precedent the other browser laws use here. The first real §5 pixel frames
  will re-open it per concept where a frame warrants.
- The first census run at 120 s timed out mid standalone-build (exit 124);
  re-run with a 900 s budget completed (exit 0). Both logs were the same run's
  build phases; only the completed log is retained.

Next per the audit plan: the §5 SPEC half — DIRECTOR.md §5's per-concept step
plans (geometry, units in metres/degrees, the numbers) read against each
concept's served pages, worst-first, one commit each, AR+EN frames as owed.
