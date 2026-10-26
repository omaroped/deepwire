# VIEWED — D15 py-variables adoption (viewed by w2, 2026-10-26)

12 PNGs re-shot (ar/en × steps 1–4 × 1440/390) and all opened and read by w2
before the push (L10). py-variables HAS w1's mobile scene: every 390 shot shows
the authored-at-phone composition, untouched by this commit. Scene steps are
0-indexed (?step=2 → the assignment step, ?step=4 → the binding step — the two
steps this commit touches); steps 1/3 shots (intro box + reassignment) render
as on dev.
Base: dev @ cad5f3a + the py-variables adoption commit (working tree).

## Desktop 1440 (touched steps)
- `…-ar-s2-1440.png` / `-en-s2-1440.png` — the assignment step: the code line becomes the shared PyCodePanel (`1 x = 5 · name = "DeepWire"`, bar on the row, the authored per-glyph weights kept in one ReactNode row) + PyVarsTable «المتغيرات»/variables at the left (x → 5 fresh, name → "DeepWire"); the two NamedBoxes with their Checks as on dev; clean.
- `…-ar-s4-1440.png` / `-en-s4-1440.png` — the binding step: the aliasing line becomes the shared panel (`1 a = 100 · b = a`, bar) + PyVarsTable at the right (a → 100, b → 100 fresh — both names, one object); the tags + the amber object as on dev; clean.

## Scope note
StepReassign (step 3) keeps its hand-rolled code line deliberately: it dims ONE
glyph mid-row (the old 5 fades inside the line at delay 2.9) — a per-glyph
animation the panel's row model does not carry; documented here, not silently
dropped.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN, steps 2/4)
clip 0 · overlap 0 · textsize 0 · bidi 0 · codeorder 0.

## Scope notes
- Ledger: py-variables joins the adopted ten; scene 398 / mobile 400 lines
  (≤ 400 both — w1's phone test pins both).
- Labels live in py-variables-scene-texts.ts for this concept (varsTitle added).
