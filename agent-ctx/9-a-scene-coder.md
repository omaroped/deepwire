# Task 9-a — rb-planning guided scene rebuild (D9)

Agent: planning-scene sub-agent (Z.ai Coder) · repo /home/z/my-project/deepwire @ dev (06f3274) · no commits/pushes

## Files owned (exactly these)
| file | action | lines |
|---|---|---|
| `src/components/animations/robotics/rb-planning-scene.tsx` | REWRITTEN | 286 |
| `src/components/animations/robotics/rb-planning-scene-parts.tsx` | NEW | 179 |
| `src/components/animations/robotics/rb-planning-scene-labels.ts` | REWRITTEN | 124 |
| `src/components/animations/robotics/rb-planning-kit.tsx` | DELETED (sole importer was the old scene; scene.yaml never referenced it) | — |

## Architecture (copied from the accepted D6 sibling)
- One `VIEW = fitView({minX:-0.4,minY:-0.4,maxX:6.4,maxY:4.4}, 960, 540, 24)` → **102.5 px/m**, origin (172.5, 475); grid spans x 172.5..787.5, y 65..475, cell = 51.25 px. All world→screen through the kit view (q2 law).
- `StageGrid` (persistent, every step): kit `OccupancyGrid` with the scenario's KNOWN map (free=1 white, blocked=2 dark) + frame + A/B cell rings + badges + margin names (`البداية`/`الهدف`) in the side lanes. **Row flip gotcha**: scenario row 0 is the TOP row, kit grid index 0 is the BOTTOM row — `kitIdx = (ROWS-1-r)*COLS + c`, module-level `GRID_CELLS`.
- Zero text literals in both .tsx; all strings via `RbPlanningLabels` (AR first, EN mirror). Values are templates: `{n}` counts / `{g}` `{h}` labels / `{d}` metres — filled at render from `buildAstarRun()`, `buildGreedyRun()`, `expansionAt(k)`, `labelledCells(k)`, `manhattan(START, GOAL)`; AR digits via kit `arDigits` (fmtCount), lengths via kit `fmtLen`. g/h/f stay Latin inside Arabic (R6).
- Motion: framer `INTRO/VISIBLE/SCENE_EASE` for step entry + delayed chips/notes only; frontier/path/robot are stepT-driven re-renders (plain rects/polylines, no per-cell framer, no SMIL).

## What each step renders
- **s0 the map**: grid + A (0,7) / B (11,0) + "planner knows the map (vs SLAM)" Note (right col) + the greedy straight line GHOSTED (dashed danger, start→goal) + bottom chip «لماذا لا نمشي مستقيمًا؟».
- **s1 A\* expands**: `k = floor(smooth(stepT)·COST)` (COST=24, the scenario's replay contract) → closed cells green α .18, open amber α .24, g/h two-line labels (14 u, inside own cells, ≤6, from `labelledCells(k)`), legend with LIVE closed/open counts + `f = g + h` chip.
- **s2 the path**: `R.path` cells light in order (violet α .4) + center polyline draws to the same clock; chips: «التكلفة ٢٤ خطوة» vs «مستقيمًا ١٨ خطوة» (both computed); reading Note.
- **s3 the robot drives**: kit `MobileRobotGlyph` at constant speed over the path in world metres (segment-to-segment lerp, heading = atan2 of the segment), kit dashed trail behind, ghost path under; right col: drive chip + live «مضى {d}» readout (0 cm → 12.00 m through fmtLen's documented cm/m rule).
- **s4 greedy fails**: straight line draws (0→0.45 of the clock) and STOPS at `buildGreedyRun().hit` (cell 3,5 on wall B) — danger X (card backdrop + cross) fades in at 0.5; A* path ghosts around in violet; bottom chips «الجشع: فشل» / «A*: ٢٤ خطوة»; right col: nav2 real-life Note (A*/Dijkstra on the costmap).

## Verification (all exit 0, final tree)
- `bun run typecheck` ✓
- `bun tests/ci/rb-planning-astar.test.mjs` ✓ (29 asserts)
- `bun scripts/scan-smil.mjs` ✓ 0 findings
- `bun tests/ci/no-arabic-literals.test.mjs` ✓ 23/23
- `bun tests/ci/concept-of-path.test.mjs` ✓ 23 green
- `bun run lint` ✓ 0 findings (browserslist age warning pre-existing)
- Extra (throwaway SSR smoke, deleted after): 40 frames (5 steps × ar/en × stepT 0/.35/.7/1) byte-deterministic, no NaN/undefined; walls land where authored after the flip; g/h labels present mid-flood; travelled grows; X exactly at hit cell screen point; A/B marks + margin names present.

## Handoffs / open questions
1. **Phone (9-d)**: scene is desktop-only per my brief — add `useNarrowViewport(640)` branch + `rb-planning-scene-mobile.tsx` (D4l/D6 pattern); labels tree accepts new `m*` keys without touching mine.
2. **Parent**: the working tree also carries concurrent 9-c edits (content.yaml, quiz.yaml, content record + generated) — I did not touch them. Motion-map claims for the scene's framer movers = parent scope (D6 precedent).
3. Hint lane sized by estimate (~≤300 px @ 14 u centered at x=742) — eyeball on the evidence pass; shorten in labels only if a collision shows.
4. `expansionAt` replay ends at k=COST (24 closes of 53) per the scenario's own contract — the flood visibly continues into the path reveal at s2; flag if the Director wants the full 53-close flood instead.
