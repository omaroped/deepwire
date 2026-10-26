# VIEWED — D15 py-sets adoption (viewed by w2, 2026-10-26)

All 20 PNGs in this folder re-shot with a settled capture (the shot script's
post-terms wait raised 1.6 s → 3.6 s so late Fades render) and opened by w2
before the push (L10); the 390 set spot-checked in detail at ar s1 + en s3 —
every 390 shot shows the same phone-hidden note card (py-sets is phoneHidden,
w1's wave-2 lane).
Base: dev @ 7a4913c + the py-sets adoption commit (working tree).

## Desktop 1440 (the D15 shared panel — my lane)
- `…-ar-s1-1440.png` / `-en-s1-1440.png` — settled-set panel `1 my_set = {3, 7, 9}` with bar; PyVarsTable «المتغيرات»/variables in the bottom-left clear zone (my_set → {3, 7, 9}); the verdict chip stamps free of the table (a first placement at the panel's foot was overlapped by the chip — caught by viewing the settled state, moved to x=60); Venn + dissolve chips; clean.
- `…-ar-s2-1440.png` / `-en-s2-1440.png` — len readout panel settled at `1 len(my_set) = 3` (the 4 → 3 crossfade rides a ReactNode row inside the panel); membership card; empty-slot glow; clean.
- `…-ar-s3-1440.png` / `-en-s3-1440.png` — union panel `1 s1 | s2 = {1, 2, 3, 4, 5}` (token row, coloured operators) with bar + Check; flooded Venn; clean.
- `…-ar-s4-1440.png` / `-en-s4-1440.png` — intersection panel `1 s1 & s2 = {3}` with bar + Check; shared-region glow; clean.
- `…-ar-s5-1440.png` / `-en-s5-1440.png` — untouched step (hash vs list race); renders as on dev; clean.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN, steps 1–5)
clip 0 · overlap 0 · textsize 0 · bidi 0 · codeorder 0.

## Scope notes
- Kit: the local CodePanel/CodeText copies retired (L1); no other file imports them.
- Ledger: py-sets joins the adopted five in tests/ci/py-code-panel.test.mjs.
- Scene at 391 lines (≤ 400 budget respected).
- scripts/w2-guided-shots.mjs (w2's own tool): settle wait 1.6 s → 3.6 s — stills
  now show the settled end state a learner sees after the step finishes.
