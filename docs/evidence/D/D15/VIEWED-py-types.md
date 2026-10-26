# VIEWED — D15 py-types adoption (viewed by w2, 2026-10-26)

8 PNGs re-shot (ar/en × steps 4/5 × 1440/390) and all opened and read by w2
before the push (L10); py-types has w1's mobile scene — the 390 shots show the
authored-at-phone composition, untouched by this commit. Steps 1–3 are untouched
by this commit (their pixels are identical to dev).
Base: dev @ 5c5f85f + the py-types adoption commit (working tree).

## Desktop 1440 (touched steps)
- `…-ar-s4-1440.png` / `-en-s4-1440.png` — the rejected item-write becomes the shared PyCodePanel (`1 s[0] = "z"`, bar on the row) with the TypeError! rejection chip riding at its authored spot; the sealed Unicode cell above; clean.
- `…-ar-s5-1440.png` / `-en-s5-1440.png` — the dynamic-typing line becomes the shared PyCodePanel (`1 x = 5 … x = "خمسة"`, bar; the Arabic literal rides the row as on dev) + PyVarsTable «المتغيرات»/variables at the right (x → "خمسة", one LRI…PDI isolate, fresh); the fixed name tag + the str object below; clean.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN, steps 4/5)
clip 0 · overlap 0 · textsize 0 · bidi 0 · codeorder 0.

## Scope notes
- Ledger: py-types joins the adopted eleven; scene at 370 lines (≤ 400).
- The Arabic string in s5's row renders exactly as on dev (a plain green tspan
  inside the data-dw-code row — not a loop code-line site; no change made).
