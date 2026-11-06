# GATE-INTEGRITY — newly exposed files and owners (ORDERS 18:20, 2026-11-03)

Method: the newly exposed set was computed with a READ-ONLY replication of walk()
run twice (with and without the line-37 `return void 0`) — the scanner itself was
not modified for analysis (docs/evidence/D/GATE-INTEGRITY/newly-exposed.json).
Scanned set: 595 files before the fix → 604 after; 9 newly exposed.

Owner attribution: git first-add archaeology is polluted on this repo — dev was
re-rooted on 2026-11-02 (current root a35a6f2, the repo-diet re-seed), so every
src/lib file's first-add resolves to that root commit. Owners below therefore come
from team records (claims/msgs/ORDERS), source cited per row.

| # | file | lines | budget | gate | owner | attribution source |
|---|------|-------|--------|------|-------|--------------------|
| 1 | src/lib/slam/slam.ts | 468 | 400 | **FAIL — new red** | **w2** | docs/team/claims/D7.md files line lists src/lib/slam/slam.ts explicitly (D7 ACCEPTED 2026-10-25) |
| 2 | src/lib/sta/sta.ts | 337 | 400 | pass | w5 | docs/team/claims/RB2-w5.md (compositions draw from src/lib/sta/sta.ts); msgs/20261101T0310Z-w8-to-w5.md |
| 3 | src/lib/sensors/sensors.ts | 245 | 400 | pass | w2 | ORDERS D10 rb-sensors review (2026-10-25 03:56): "a pure src/lib/sensors/sensors.ts" in w2's lane |
| 4 | src/lib/search-match.ts | 164 | 400 | pass | w8 | docs/team/claims/NAV-w8.md: "pure matcher src/lib/search-match.ts" |
| 5 | src/lib/search-index.ts | 108 | 400 | pass | w8 (inferred) | index side of the same search corpus as NAV-w8's search-match/search-data lane |
| 6 | src/lib/i18n/locale-path.ts | 60 | 400 | pass | platform i18n infra (no active lane found in team records) | — |
| 7 | src/lib/tutor/types.ts | 29 | 400 | pass | tutor provider platform lane | docs/plan/tutor-provider.md documents this input contract |
| 8 | src/lib/terms.ts | 23 | 400 | pass | terms fix lane (w3→w4 reassignment, 2026-10-25 18:15Z) | msgs/20261025T1815Z-w4-to-lead.md |
| 9 | src/lib/utils.ts | 7 | 400 | pass | platform infra (`cn()`, diet-plan.md) | docs/archive/plan/diet-plan.md |

Actionable: exactly ONE owner red — src/lib/slam/slam.ts 468 L (budget 400), owner w2.
Per ORDERS 18:20 no baseline entry was added ("exposed files are owner reds, not
grandfathered"); the gate stays red until w2 splits the module (barrel pattern,
W6-P6.1). The 13 pre-existing reds are byte-identical rows before/after (verified by
row diff — the only changed row is the slam.ts addition).

Exempt-file mechanics for the record: globals.css never reaches the exempt check
(the .ts/.tsx test on line 34 filters it), so the bug bit exactly two sites —
src/lib (flat listing after search-data.ts) and src/lib/i18n (flat listing after
dictionaries.ts).
