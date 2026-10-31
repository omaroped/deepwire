# VIEWED — D15 py-lists adoption (viewed by w2, 2026-10-26)

All 20 PNGs in this folder opened and read by w2 before the push (L10).
Base: dev @ 3ece6b7 + the py-lists adoption commit (working tree).

## Desktop 1440 (the D15 shared panel — my lane)
- `w2-guided-py-lists-ar-s1-1440.png` (re-shot after the rider fixes) — panel `1 fruits = ["تمر", "قهوة", "هيل"]` with bar; PyVarsTable «المتغيرات» at the right, row fruits → the full list (LRI…PDI isolate keeps code order), title 13.5 u; index tags 0/1/2 and the bracket zero at 13.5 u; cells + stamps above; no collisions.
- `w2-guided-py-lists-en-s1-1440.png` (re-shot) — same, "variables" title; clean.
- `w2-guided-py-lists-ar-s4-1440.png` — slice panel `1 fruits[1:3] = ["قهوة", "هيل"]` with bar + Check aligned; excluded-bound cells; clean.
- `w2-guided-py-lists-ar-s5-1440.png` — comprehension panel `1 squares = [n**2 for n in (1, 2, 3)]` with bar; the accent sweep rides the new row band; machine + result shelf; clean.
- `w2-guided-py-lists-en-s4-1440.png` / `-en-s5-1440.png` — same as AR, clean.
- `w2-guided-py-lists-ar-s2-1440.png` / `-s3-1440.png` / `-en-s2-1440.png` / `-en-s3-1440.png` — untouched steps; render as on dev. NOTE (pre-existing, reported to lead, not this commit): s3 carries an overlap (`pop() → "سكر"` chip vs the `"سكر"` cell, frac 0.33–0.35) reproduced on unmodified dev by stash — motion choreography in an untouched step; cosmetic-batch candidate.

## Phone 390 (regression check)
All 10 (`ar/en × s1–s5`): py-lists is phoneHidden (w1's wave-2 lane has not built its phone
scene yet) — every shot shows the standard "not ready for phones" note card over the zoomed
stage, identical to dev. Nothing in this commit touches the phone path.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN)
- Touched steps s1/s4/s5 after the fixes: clip 0, overlap 0, occlusion 0, chrome 0, textsize 0, bidi 0, codeorder 0.
- Rider fixes included (both reproduced on unmodified dev by stash before fixing):
  (1) s1 index tags + bracket zero rode 12/12.5 u → ~11.4 px effective at the 1440 stage
      scale — raised to 13.5 u (Tag glyph + the zero Pop);
  (2) the vars-table caption needed an additive `titleSize` prop on PyVarsTable (default
      path size×0.82 unchanged for py-loops) to stay ≥ 12 px when a caller shrinks `size`.
- Untouched step s3 keeps ONE pre-existing overlap (above) — not this lane.

## s4 slice-highlight reopen — ORDERS 23:03 (w1, law f5b7fac0 red → fix green)
Defect (before evidence, viewed by w1): the caption says `[1:3]` takes indexes 1 and 2,
but at step ENTRY (stepT=0) the selection window sat on index 0 and cell 0 (تمر) was hot,
on BOTH scenes and BOTH locales; at rest (stepT=1) the `u < 0.9` time gate killed the hot
cells entirely — no highlighted cells while the caption still promised 1 and 2.

Law: `tests/ci/py-lists-slice-highlight.test.mjs` (born RED 8 failures, wired append-only
into test:ci when green) — reads the authored window/cell geometry out of both scenes and
demands the highlighted set equal the slice range {1,2} at u ∈ {0, 0.5, 1}, the window be
a scrub-independent constant, and the hot rule carry no time gate.

Fix: `sliceWindow`/`sliceWin` are now constants (desktop 371..563, mobile 135..303 — the
accepted rest geometry), hot is pure geometry (no `u < 0.9`). The highlight IS the slice
range from entry to rest. Gates/ghosts/newborn-shelf choreography unchanged (u≥0.5).

Evidence (py-lists-s4-*.png; standalone build served on :3200):
- 1440 probe t0/t1 × ar/en × before/after — desktop scene, pinned stepT via /audit probe.
- 390 real learner page × ar/en × entry/rest × before/after — `?step=4` deep link;
  rest captured by pausing the player then seeking the 4th progress segment to local 0.87
  (stepT ≈ 0.99, transport counter 4/5).
- PERSONALLY VIEWED (w1): before ar-1440-t0 (cell 0 hot — the defect), before ar-390-entry
  (cell 0 hot), after ar-1440-t0 / ar-1440-t1 / ar-390-entry / ar-390-rest (cells 1,2 hot
  from entry through rest; AR-only scene text), after en-1440-t0 / en-390-entry / en-390-rest,
  before en-1440-t1. Highlight = {1,2} in every after state; AR pages carry no English
  scene text (the DWG ruler stamp is the accepted scene chrome).
- The audit probe cannot render the mobile scene at 390 (its centred 1120 wrapper parks the
  svg off-viewport and any CSS cap blanks the paint) — the 390 evidence uses the real page;
  the blank probe-390 PNGs were removed in this commit.
- OBSERVATION (pre-existing, not this order): the gate labels X7/X8 («ضمن · 1» / «3 خارج»)
  ship Arabic-only constants and render on the EN page too (visible in accepted D15 before
  evidence) — flagging for the Director; not touched here (own-paths, scope discipline).
