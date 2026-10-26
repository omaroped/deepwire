# VIEWED — D15 py-files adoption (viewed by w2, 2026-10-26)

The touched steps were re-shot and viewed (8 PNGs: ar/en × s2/s4 × 1440/390 —
all opened and read by w2 before the push, L10); the 390 shots show w1's
authored-at-phone composition, untouched by this commit. Steps s1/s3/s5 are
untouched by this commit — their pixels are identical to dev (no new PNGs;
the repo's existing evidence covers them).
Base: dev @ 8584a5c + the py-files adoption commit (working tree).

## Desktop 1440 (touched steps)
- `…-ar-s2-1440.png` / `-en-s2-1440.png` — the write row becomes the shared PyCodePanel (bar on the row; the Arabic literal keeps its Q3.5 CodeTspan island); PyVarsTable «المتغيرات»/variables below it (data.txt → "السطر الأول", one LRI…PDI isolate); buffer card + disk platter as on dev; clean.
- `…-ar-s4-1440.png` / `-en-s4-1440.png` — the with block becomes a 2-row shared panel with the green edge (additive stroke prop): `1 with open("data.txt") as f:` (bar) + the indented body line (the 4-space indent rides inside the row); the two lanes below as on dev; clean.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN, steps 2/4)
clip 0 · overlap 0 · textsize 0 · bidi 0 · codeorder 0.

## Scope notes
- Kit: CodeRow retired from the scene import (no callers left).
- Ledger: py-files joins the adopted nine; scene at 389 lines (≤ 400).
