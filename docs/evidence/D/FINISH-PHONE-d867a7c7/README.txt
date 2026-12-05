Phone sweep 390 — final tree d867a7c7 (branch finish/phone-sweep)

Command (production standalone build, 390x844, isMobile, DSF 2, terms seeded,
playback paused, every step button clicked, 3.2 s settle):
  DW_CHROME=<chromium> bun scripts/phone-sweep.mjs <outDir>

Coverage: 45 concepts (networking 15, robotics 15, python 15) x 5 steps x AR+EN.
sheets/<course>-<id>.png: one row per locale (AR top, EN bottom), one cell per step,
the full phone screen. Every sheet was looked at.

findings.json: horizontal scroll 0, text under 12 px 0, clipped text 0,
Latin in AR narration 0. "overlap" 51 rows, all in python, all of one kind:
the two wrapped lines of the same 2-line caption at the 16 u pitch (the AR
font's line boxes touch). Not two labels colliding; left as systemic (many
laws pin the hint pitch; py-dicts belongs to PR #7).

Laws on this tree: see the PR (test:ci per law, stage-fit-all at 390).
