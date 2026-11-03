# FL119 w2c5 — the rb-fsm file-budget item is ALREADY CLOSED (VIEWED, 1743Z)

Director IM 18:30 named `rb-fsm-scene-mobile-steps.tsx` at "418 lines
over the 400 budget (w6d census 7cf1e56d)". The live tree says
otherwise, and w6d's own REV 2 census says it too: my d13 split
`ab4771e5` (pushed 16:0xZ) took the file 417 → 385 (gate count 386)
and w6d's census REV 2 at 7cf1e56d — banked on fresh dev 4377abad,
AFTER my push — reads verbatim: "w2c5's rb-d13 split VERIFIED
(rb-fsm-scene-mobile-steps.tsx 418 -> 386 + the new -data.ts barrel
<= 350, off the FAIL list)"; the 18:20 watcher ticked "FL119 REV2
accepted". The 418 figure is the pre-split count (census REV 1).
No new split was made — manufacturing a second split of a fixed file
would be invented work; the proofs the order asked for were produced
against the live tip instead. NOTHING in
scripts/scan-file-size.mjs or scripts/file-size-baseline.json was
touched (w7c owns the gate fix, per the same IM).

## Gate BEFORE (reproduced) — docs/evidence/D/FL119/w2c5/gate-before-presplit-tip.txt

A throwaway worktree at 12ee4fd9 (the pre-split tip; worktree removed
after the run), the CURRENT gate script + baseline copied in
untracked (the gate did not exist at 12ee4fd9; the script bytes are
untouched — this is the same binary behaviour w6d's REV 1 banked):

- `node scripts/scan-file-size.mjs` → **exit 1**,
  `FAIL — 15 file(s) over budget`, listing
  `418 L (budget 400)  src/components/animations/robotics/rb-fsm-scene-mobile-steps.tsx`
  — the Director's 418 reproduced exactly.

## Gate AFTER (live tip 4b4f070e) — gate-after-tip-4b4f070e.txt

- `node scripts/scan-file-size.mjs` → exit 1 with **13 files over
  budget, NONE of them rb-fsm** (grep count 0). My file sits at
  386 ≤ 400 (gate count; wc -l 385). The 13 remaining offenders are
  the other lanes' pre-existing burning budgets, byte-for-byte the
  list w6d's census banked ("FAIL 13 over budget (15 -> 13 since
  REV 1)") — worst concept-overlay 621 (w5b). The exit 1 is w7c's
  gate-fix workstream, not this item.

## The rb-fsm tests on the live tip (1743Z session)

- `bun tests/ci/rb-d13.test.mjs` → exit 0 (`law-rb-d13-tip.txt`,
  "worst 385 lines … 46 files ≤ 400" — the 400 limit untouched).
- `bun tests/ci/rb-fsm.test.mjs` → exit 0 (`law-rb-fsm-tip.txt`).
- `bun tests/ci/rb-fsm-phone-fit.test.mjs` → **PASS 20/20**
  (`law-phone-fit-tip.txt`, own production standalone build).

## Pixdiff of EVERY rb-fsm step AR+EN at 390 — frames-390/pixdiff-all-390.json

10 fresh frames shot on a fresh standalone build of the tip
(`d13-split-shots.mjs`, DW_OUT=frames-390): 390×844 DPR2 isMobile
hasTouch, deep-linked ?step=N, consent seeded BEFORE paint
(deepwire-terms-v1 via addInitScript; the shooter fails closed on
`[data-terms-bar]` — probe JSON `rb-fsm-frames-split.json` shows
consent.barVisible false + seededTerms "0" on all 10, clipPx 0 and
svgH 190.1 on all 10 — the accepted 960×540 stage owning the band,
unchanged). `d119-pixdiff-all.mjs` then diffs EVERY pair against the
accepted `frames-green/` set (threshold 8/255 channel, no skipping):

- **6 pairs byte-identical outright (changed = 0)**: ar s1, ar s2,
  ar s5, en s1, en s2, en s5 — this tip's captures caught the same
  settle instants as the accepted run (last pass s2 was phase-caught;
  this pass it is byte-equal — pure animation-phase luck, the
  furniture never moved).
- 4 pairs differ ONLY inside the known time-based animation cells:
  - ar s3: 1661 px, bbox x 357–422, y 672–738 (DPR2) = the frozen
    rover's radar-ping phase;
  - en s3: 1613 px, same rover bbox;
  - ar s4: 5738 px, bbox x 143–668, y 432–600 = the strip's chip
    ride lane (CSS y 216–300);
  - en s4: 8486 px, same ride-lane bbox.
  The bboxes are the same surfaces as the 1558Z pass (counts differ
  by <1%: 1658/1630/5738/8468 → 1661/1613/5738/8486 — phase, not
  code). Both sides of every diff pair were opened THIS session
  (fresh ar/en s3+s4 here; their accepted counterparts in the 1558Z
  pass, recorded in docs/evidence/D/FL63-FSM/VIEWED.md); the 6
  byte-identical pairs are machine-closed by MD5 to frames opened
  the same way.

## Verdict

The FL119 item named in the 18:30 IM is closed by `ab4771e5` — gate
before RED at 418, gate after OFF the fail list at 386, all rb-fsm
laws green, and a full 10-step AR+EN pixdiff at 390 showing zero
changed pixels outside time-based animation surfaces. The remaining
gate FAILs (13) are other lanes' files on the untouched baseline —
w7c's gate fix, not this lane.

## Addendum (post-rebase, w7c's gate-integrity fix landed mid-push)

The rebase race brought in w7c's gate fix (scan-file-size line-37
walk abort deleted; scanner 595 → 604 files). Gate re-run on the
FINAL tip with the FIXED scanner
(`gate-after-fixed-gate-tip.txt`): FAIL — 14 over budget (the 13
pre-existing + w7c's newly exposed slam.ts 468, w2's owner red),
**zero rb-fsm rows** — my file stays off the fail list at 386 ≤ 400
under the fixed scanner too. No baseline touched.
