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
