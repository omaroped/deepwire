# VIEWED — FL23 loop-one-clock · rb-frames round 1 (docs/evidence/D/D14/one-clock/rb-frames-r1/)

The law's own rows (law-red-before.txt, both in rb-frames-loop.tsx):
:143 GlowNode dur={8} (the P-star pulse) · :195 GlowNode dur={6} (the base pulse riding the rover).
DUR = 24 stays (the manifest-grepped `export const DUR = 24`, law-locked).

The fix (ONE class: two pulse sites rode private clocks; both ride DUR as period fractions,
rhythms preserved exactly, no visual re-draw):
- P star → inline circles (GlowNode's own values: core r 4.5→6.525, opacity 1↔.45; halo ring
  r 9→14.4, opacity .35↔0) pulsing **3 pulses per period** — one per 8 s beat, the exact old
  rhythm, as the 7-point keyTimes fraction PULSE_3_KT of DUR.
- Base pulse → inline circles (core r 4→5.8; ring r 8→12.8) pulsing **4 pulses per period** —
  one per 6 s, the exact old rhythm, as the 9-point keyTimes fraction PULSE_4_KT. The
  S300 motion-map claim `base-pulse:rover-lap` rides the replacement's carrier `<g>` exactly
  as GlowNode emitted it (the census keeps its claim). Pulse seams are value-continuous;
  keyTimes strictly monotonic, first 0, last 1.

Evidence: 4 before + 4 after PNGs ({ar,en} × {1440,390} in ?mode=loop,
scripts/fl23-loop-frames.mjs, terms + pause seeded, dev server 3100 in a single session —
the sandbox OOM-reaps long-lived dev servers, disclosed), manifests
fl23-rb-frames-before/after-frames.json (**21 SMIL sites per cell, before == after — parity**),
MD5SUMS.txt (4 + 4), law-red-before.txt / law-after.txt. Shot phase identical (3.2 s into the
24 s clock) so the pairs are diffable.

Opened by eye at 100 %: all 4 after frames (before kept for the diff):
- rb-frames-loop-ar-390.png / rb-frames-loop-ar-1440.png — the rover mid-lap on the dotted
  closed path; the world chip «العالم · ٢٫٩٠ ، ٠٫٩٠ م» with its dashed leader to the glowing
  amber P star (the star + halo render exactly as the helper drew them); the riding chip
  «المركبة · ٣٫٤٣ ، −٤٫٠٠ م» level under the rover (its bidi rendering is byte-identical to
  the before frame — untouched this round); caption «النقطة P ثابتة، وإطار العالم لا يقِتر
  أرقامها أبدًا» (beat 1) and the desc panel «مركبة تلف حول حلقة مغلقة…» both match the pixels.
- rb-frames-loop-en-1440.png / rb-frames-loop-en-390.png — "world · 2.90, 1.35 m" /
  "rover · 0.43, 0.40 m" chips truthful; the P star glowing; caption "P never moves — the
  world frame's numbers never change"; desc panel "A rover laps a closed path carrying the
  base and camera frames…" — matches. Composition is pixel-equal to before — the fix
  re-times, it does not re-draw.

Law state after: "✓ rb-frames: one period (24) covers 16 clock site(s) across 3 file(s) —
one clock" (law-after.txt; was 10 sites + 2 rows). The law stays UNWIRED in test:ci — 9 rows
remain across the other 5 loops (rb-see-think-act, rb-kinematics, rb-vision, rb-ai,
rb-safety), wired only once green per the standing discipline. w-frames' own law
tests/ci/rb-frames.test.mjs EXIT 0 (279 assertions); lint 0 errors; tsc 0.
