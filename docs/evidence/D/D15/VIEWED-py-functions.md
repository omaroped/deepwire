# VIEWED — D15 py-functions adoption (viewed by w2, 2026-10-26)

All 20 PNGs in this folder opened and read by w2 before the push (L10).
Base: dev @ 28a148d + the py-functions adoption commit (working tree).

## Desktop 1440 (the D15 shared panel — my lane)
- `w2-guided-py-functions-ar-s1-1440.png` — panel `1 def greet(name):`, bar on row 1, def-badge chip aligned with the row; machine chassis below; no collisions.
- `w2-guided-py-functions-ar-s2-1440.png` — panel `1 greet("سارة")` (CodeTspan island row) with bar; the frame renders as PyVarsTable (title «الإطار المحلي», row name → "سارة" green + fresh edge); argument chip mid-flight, arrow into the funnel; clean.
- `w2-guided-py-functions-ar-s3-1440.png` — 2-row panel: `1 return greeting` bar, `2 print("لن يعمل")` dimmed (the dead line, opacity rides stepT); dock at right; clean.
- `w2-guided-py-functions-ar-s4-1440.png` — def panel (no bar) + call panel `2 tea(2)   # cups = 3` (bar); gap label; scope boxes + cups chip; clean.
- `w2-guided-py-functions-ar-s5-1440.png` — 4-row panel, bar + green glow on the docstring row (re-aligned), lens sits ON the doc row (re-targeted y 228→206), help card; docstring chip; clean.
- `w2-guided-py-functions-en-s1-1440.png` — same as AR s1, EN labels, "defined, not executed" chip aligned; clean.
- `w2-guided-py-functions-en-s2-1440.png` — vars table "the local frame" / name → "سارة" fresh; Note card; clean.
- `w2-guided-py-functions-en-s3-1440.png` — dead line dimmed under the bar'd return row; clean.
- `w2-guided-py-functions-en-s4-1440.png` — both panels + scope boxes + landed cups chip; clean.
- `w2-guided-py-functions-en-s5-1440.png` — docstring row bar + glow + lens aligned; clean.

## Phone 390 (w1's mobile composition — regression check only)
All 10 (`ar/en × s1–s5`): the authored-at-phone layout renders unchanged (my commit touches
only the desktop step area + the kit's retired CodePanel; the mobile scene does not import it).
Every label ≥ 16 u, no Arabic/EN mix, no collisions at the captured instants.

## vt (visual-truth, DW_BASE localhost:3210)
- 1440 AR+EN s1–s5: clip 0, overlap 0, occlusion 0, chrome 0, textsize 0, bidi 0, stageclip 0, codeorder 0.
- 390 AR+EN s1–s5: all 0 EXCEPT one timing-flaky `overlap:1` on s4 (the mobile cups chip
  mid-flight vs the count row) — REPRODUCED ON UNMODIFIED DEV (stashed my diff, same finding,
  ar there / en here ⇒ capture-timing flake, not a regression). w1's lane; noted to w1.
