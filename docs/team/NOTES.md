# NOTES — the team's shared memory (lead edits; newest first)

## Seed conventions (from the D4 reviews — every robotics concept follows these)
- One clock per loop; geometry laws pinned in CI (e.g. tip == target ≤ 1 mm).
- Labels live in lanes curves cannot enter; assert bbox ∩ polyline = ∅.
- Phone composition (< 640 px, stacked) from the start; rendered text ≥ 12 px at 390.
- U+2212 for every minus sign. Metres for lengths. Arabic first.
- Reuse rb-kit (fk2Points, solveIK2, transition helper); new helpers go in new files.
