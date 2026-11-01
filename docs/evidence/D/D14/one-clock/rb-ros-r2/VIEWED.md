# VIEWED — FL23 loop-one-clock · rb-ros round 2 (docs/evidence/D/D14/one-clock/rb-ros-r2/)

Closes the 16:30 PARTIAL on 7dd65d87 (my rb-ros round 1 — the Director credited it to w8b at
17:22; the defects were mine either way). Two ordered defects, both fixed in rb-ros-loop.tsx only:

1. **AR topic chips bidi-flipped** — r1 rendered «image/ · ٣٠ هرتز» / «cmd_vel/ · ٢٠ هرتز»:
   textDir sees Arabic → RTL paragraph, and the token's leading slash is a neutral at the
   paragraph edge → it flipped to the trailing side. (My r1 VIEWED line "code tokens … LTR"
   was wrong for the topic chips — the eye-read missed the slash; corrected here.) **Fix**
   (the Director's ordered mechanism): LRI…PDI (`\u2066…\u2069`) isolates each topic token
   LTR inside the label — `LTR_ISLAND("/image")` / `LTR_ISLAND("/cmd_vel")`. Zero-width in
   the EN labels; in AR the segment order is unchanged, only the slash returns to the
   leading side.
2. **EN 390: the /cmd_vel chip touched the /driver drop line** — measured, not guessed
   (scripts/w8b-rb-ros-chip-probe.mjs, committed beside this file): at the 17 u phone floor
   the pill's right edge reached **391.03** while the drop line stands at x=396 — a 4.97 u
   (~3.5 px) gap that reads as touching. **Fix**: chip x 318→314 → right edge **387.23**,
   gap **8.77 u (~6.2 px)**, still centred under its pipe; the /image chip is untouched.

Evidence: 4 after PNGs ({ar,en} × {1440,390}, ?mode=loop, scripts/fl23-loop-frames.mjs,
terms + pause seeded; shot in one session with the probe because the sandbox OOM-reaps a
long-lived dev server), manifest fl23-rb-ros-r2-after-frames.json (27 SMIL sites per cell —
same parity as r1), MD5SUMS.txt, law-after-r2.txt. The r1 before/after pairs remain the
clock-fix provenance; this round changes only the two chips.

Opened by eye at 100 %: all 4 —
- rb-ros-loop-ar-1440.png — «/image · ٣٠ هرتز» and «/cmd_vel · ٢٠ هرتز»: BOTH tokens now read
  with the leading slash («/image», «/cmd_vel»); segment order unchanged (token left, Arabic
  rate right); the cmd chip's right edge clear of the dashed drop line; nodes, convoys, wheel
  + hub glow, caption «نقاط الرسائل لا تتوقف» and the desc panel all match the pixels.
- rb-ros-loop-ar-390.png — same at the phone floor: tokens read correctly, chip/drop-line gap
  visible, no clipping, caption + desc match.
- rb-ros-loop-en-390.png — the flagged cell: "/cmd_vel · 20 Hz" right edge now sits with a
  clear gap before the dashed /driver drop line (6.2 px); "/image · 30 Hz" untouched; caption
  and desc match.
- rb-ros-loop-en-1440.png — desktop unchanged except the cmd chip's 4 u left ride; everything
  else pixel-equal to r1.

Law state: rb-ros still "✓ one period (12) covers 9 clock site(s) across 2 file(s)"; the law
stays UNWIRED (9 rows remain across the other 6 loops). rb-ros.test.mjs EXIT 0; lint 0 errors;
tsc 0.
