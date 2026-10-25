# VIEWED — D15 shared Python code panel (w2, 2026-10-25)

The §8 model adoption (py-loops first): ONE shared PyCodePanel + PyVarsTable
(src/components/animations/python/py-code-panel.tsx), the kits' hand-rolled
rect+CodeRow pairs retired in the desktop steps. Every PNG below was opened
and read before this line. vt guided 1440 AR+EN steps 1–5: textsize/overlap/
clip/bidi ALL 0 (visual-truth-guided-py-loops-1440.json); the 390 walk renders
w1's phone composition (my panel is desktop-scoped and does not render there).

| file | what I verified in the pixels |
|---|---|
| w2-guided-py-loops-ar-s1-1440.png | the panel: line number ١ (wait — Latin "1" by design: code tokens stay Latin), the `for item in basket:` row token-coloured, the highlight bar UNDER the glyphs, and «المتغيرات» table with item → تمر carrying the green fresh edge; ReadoutCard «الحالي» untouched beside it |
| w2-guided-py-loops-en-s1-1440.png | same: "variables / item تمر", the bar on the for line, nothing clipped |
| w2-guided-py-loops-ar-s3-1440.png | `while count > 0:` panel with the bar + the lamp/counter stage intact |
| w2-guided-py-loops-en-s3-1440.png | same, EN labels clean |
| w2-guided-py-loops-ar-s5-1440.png | the TWO-line panel: `for item in box …` + `else: print(«خلاص»)` with the Q3.5 CodeTspan island intact, the bar on line 2, the green else-glow aligned to the new row geometry (the old y 190 floating box is gone) |
| w2-guided-py-loops-en-s5-1440.png | same, EN narration; the island renders inside the panel row |
| w2-guided-py-loops-{ar,en}-s{1,3,5}-390.png | the 390 walk renders the phone composition (w1's lane) — unchanged by this commit, recorded as the honest "my surface is not on phone yet" |

Laws: tests/ci/py-code-panel.test.mjs (L1 exports · L2 paint order + data-dw-code ·
L3 no Arabic literals in the machinery · L4 adoption ledger, py-loops first ·
L5 fresh-write marker), wired into test:ci before py-loops-loop. Full test:ci
green (L7).
