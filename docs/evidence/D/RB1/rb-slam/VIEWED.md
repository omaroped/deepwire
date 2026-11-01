# VIEWED.md — RB1-w5 rb-slam §5 pull-tight box (w5)

Every PNG in this folder was opened and read by w5 before this file was written
(L10). Method: the ?step=4 deep link (the closure step) is opened PAUSED at
stepT=0 on the 14 s step clock; the probe presses play (JS click, no scroll),
resets scroll containers, then screenshots at step-time **t0+10.2 s** and
**t0+12.8 s** — both moments sit AFTER the §5 snap must be finished (8.4 s
start + 1.2 s = 9.6 s) and inside the step. Viewports 390×844 and 1440×900
(DPR 2), AR and EN. MD5 uniqueness checked across all 16 PNGs; every PNG
< 600 KB.

Provenance: `before/` frames shot at origin/dev **ef71dd46** exactly (isolated
git worktree /tmp/w5-rbslam — the shared worktree carries unrelated regressed
copies, disclosed in msgs). `after/` frames shot at ef71dd46 + the three files
this lane commits (rb-slam-pull.ts + the two scene compositions), same worktree,
same probe, same machine. The law logs in `law/` are the runs of the committed
tests/ci/rb-slam-pull.test.mjs: RED against ef71dd46 (exit 1, 5 failures),
GREEN with the fix (exit 0, 17 assertions).

## before/ — origin state (defect on screen)

- slam-s4-ar-390-t10_2.png — 390 AR: nodes mid-pull (≈85%), ghost faint, panel
  shows «إغلاق الحلقة ٣٢ سم» + «أقصى متبقٍ ≤ ٧ سم» — **«الخريطة تستقيم» chip
  ABSENT** 10.2 s into a step whose §5 snap should finish at 9.6 s. No label
  collisions; numbers module-truthful.
- slam-s4-ar-390-t12_8.png — 390 AR: **chip STILL ABSENT at 12.8 s** (smoothstep
  pullT 0.978 < 0.999; it appears only at ≈13.99 s). The phone's whole-step
  pull on screen.
- slam-s4-en-390-t10_2.png — 390 EN: same state, chip absent, nodes not settled.
- slam-s4-en-390-t12_8.png — 390 EN: chip absent at 12.8 s — mirror of the AR
  defect.
- slam-s4-ar-1440-t10_2.png — 1440 AR: **amber ghost room clearly displaced**
  from the true room (mid-pull, pullT ≈ 0.27), S4·S6 scan-match fan glowing,
  chip «الخريطة تستقيم» absent. RTL clean.
- slam-s4-ar-1440-t12_8.png — 1440 AR: pull at ≈0.95 — chip only NOW present;
  documents the 5.6 s desktop pull (settles ≈13.5–13.7 s, not 9.6 s).
- slam-s4-en-1440-t10_2.png — 1440 EN: ghost displaced, nodes bent, chip absent
  at 10.2 s.
- slam-s4-en-1440-t12_8.png — 1440 EN: chip just appeared; same late-settle.

## after/ — the §5 fix (snap completes at 9.6 s)

- slam-s4-ar-1440-t10_2.png — 1440 AR: **ghost fully snapped (gone), nodes
  straight, chip «الخريطة تستقيم» + «أقصى متبقٍ بعد الاستقامة ≤ ٧ سم» PRESENT**
  at 10.2 s. Identical twin with the t12_8 frame (the settled step is static —
  expected).
- slam-s4-ar-1440-t12_8.png — 1440 AR: same settled state, chip present.
- slam-s4-ar-390-t10_2.png — 390 AR: **chip PRESENT** in the panel at 10.2 s,
  clean pill below the residual row, no overflow.
- slam-s4-ar-390-t12_8.png — 390 AR: chip present, settled.
- slam-s4-en-1440-t10_2.png — 1440 EN: chip "the map snaps true" + "max residual
  after closure 7 cm" PRESENT at 10.2 s; ghost gone; nodes straight. Identical
  twin with t12_8 (static settled step).
- slam-s4-en-1440-t12_8.png — 1440 EN: same settled state.
- slam-s4-en-390-t10_2.png — 390 EN: chip PRESENT at 10.2 s, panel clean.
- slam-s4-en-390-t12_8.png — 390 EN: chip present, settled.

## honest notes

1. The two 1440 `after` pairs are byte-identical (MD5 equal) because the fixed
   step is fully settled and static at both probe moments — the before/after
   contrast is carried by the 10.2 s frames and the before set's late chip.
2. The probe anchors on the closure step's hint text and presses play via JS;
   step-time jitter of ±0.3 s does not move any observed state across the
   before/after boundary (before: pull spans 8.4→14 s; after: settled from
   9.6 s).
3. The cookie/terms bar is visible in some 390 EN frames (site chrome, not part
   of the scene); it is identical in before and after shots.
4. The BEFORE frames were shot on the origin tree in an isolated worktree — the
   shared worktree's regressed mobile copy (36u chips) never rendered here; the
   committed fix does not carry it either.
5. No scene geometry, label, font size, or layout changed in the fix — only the
   pull timing mapping and its comment; every number on screen (٣٢ سم / ≤ ٧ سم
   / 32 cm / 7 cm) is unchanged and module-derived.
