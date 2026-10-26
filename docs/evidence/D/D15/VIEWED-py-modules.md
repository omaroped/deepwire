# VIEWED — D15 py-modules adoption (viewed by w2, 2026-10-26)

10 PNGs re-shot (ar/en × steps 2/3/4 × 1440/390 + ar s1/s3) and all opened and
read by w2 before the push (L10); the 390 shots show the phone-hidden note card
(py-modules is phoneHidden, w1's wave-2 lane). Steps 1/5 (file→module, packages)
are untouched by this commit.
Base: dev @ 9a36dc6 + the py-modules adoption commit (working tree).

## Desktop 1440 (touched steps)
- `…-ar-s2-1440.png` / `-en-s2-1440.png` — the import line becomes the shared PyCodePanel (`1 import math`, bar) + PyVarsTable «المتغيرات»/variables at the right (math → module, fresh); the namespace drawer + the → 4.0 call card as on dev; clean.
- `…-ar-s3-1440.png` — the from-import line becomes the shared panel (`1 from math import sqrt as root`, bar); drawer + alias card; clean.
- `…-ar-s4-1440.png` / `-en-s4-1440.png` — the __main__ guard line becomes the shared panel (same tokens; the authored centre anchor becomes the panel's start anchor); the two doors as on dev; clean.

## Scope note
The other 17 CodeRow sites in this scene are bare floating annotation rows
(math.sqrt(16) beside a dashed slot, __name__ values inside the doors, result
rows) — diagram labels, not code panels; they keep the kit's CodeRow primitive
deliberately (same policy as py-conditions' fused rows).

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN, steps 2/3/4)
clip 0 · overlap 0 · textsize 0 · bidi 0 · codeorder 0. One run flagged
`ar/s2 textsize 1`; three consecutive re-runs (and a stashed-tree run) are all
0 — a capture-timing flake on a fade-in boundary, not a real sub-floor glyph
(all authored sizes clear 12 px at the stage scale by computation).

## Scope notes
- Ledger: py-modules joins the adopted twelve; scene at 381 lines (≤ 400).
- Kit: CodeRow stays (the bare annotation rows still use it).
