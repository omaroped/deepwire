# VIEWED — FL23 loop-one-clock · rb-vision round 1 (docs/evidence/D/D14/one-clock/rb-vision-r1/)

The law's own row (law-red-before.txt, in rb-vision-loop.tsx):
:158 GlowNode dur={3} (the decision-node pulse at the arrow's landing). DUR = 12 stays.

The fix (ONE class: one pulse site rode a private clock; it rides DUR as period fractions,
rhythm preserved exactly, no visual re-draw):
- Decision node → inline circles (GlowNode's own values: core r 5→7.25, opacity 1↔.45; halo
  ring static r 12 = 5×2.4, animated r 10→16, opacity .35↔0) pulsing **4 pulses per period** —
  one per 3 s, the exact old rhythm, as the 9-point keyTimes fraction PULSE_KT of DUR
  (same shape rb-frames/rb-ros accepted). Pulse seams are value-continuous; keyTimes strictly
  monotonic, first 0, last 1. No motion-map claim on this call — nothing to carry over.
  The GlowNode import drops out; the helper keeps serving every on-clock caller.

Evidence: 4 before + 4 after PNGs ({ar,en} × {1440,390} in ?mode=loop,
scripts/fl23-loop-frames.mjs, terms + pause seeded, dev server 3100 in a single session —
the sandbox OOM-reaped the server mid-shoot once; restarted and reshot the after set whole,
disclosed), manifests fl23-rb-vision-before/after-frames.json (**30 SMIL sites per cell,
before == after — parity**; GlowNode's 4 animate sites ↔ the inline 4), MD5SUMS.txt (4 + 4),
law-red-before.txt / law-after.txt. Shot phase identical (3.2 s into the 12 s clock) so the
pairs are diffable.

Opened by eye at 100 %: all 4 after frames (before kept for the diff):
- rb-vision-loop-ar-1440.png — the photo seated, the 6×6 pixel grid filled with the mug/handle
  cells hot in violet, the mug edges glowing (W3), caption «شبكة البكسلات تمتدُّ» and the desc
  panel «صورة تدخل: بكسلات، فحواف مضيئة، فملامح تُطابق…» both match the pixels.
- rb-vision-loop-ar-390.png — same beat at the phone floor; stage 340×191, caption + desc
  intact, layout clean.
- rb-vision-loop-en-1440.png — "the pixel grid fills" caption; desc "A frame enters: pixels,
  then glowing edges, then matching features, then a detection box…" matches.
- rb-vision-loop-en-390.png — same, "live ∞" chip present; composition pixel-equal to before
  — the fix re-times, it does not re-draw. The re-timed node glow lives in W5 (0.86–0.94),
  outside the 3.2 s shot phase in both sets, so no seam shows in any frame.

Law state after: "✓ rb-vision: one period (12) covers 24 clock site(s) across 2 file(s) —
one clock" (law-after.txt; was 21 sites + 1 red row). The law stays UNWIRED in test:ci —
3 rows remain (rb-kinematics w5's, rb-ai next for w8b), wired only once green per the
standing discipline. tests/ci/rb-vision.test.mjs EXIT 0 (103 assertions); lint 0 errors;
tsc 0.

CORRECTION (Director 19:58 review, PARTIAL — real UTC 18:58Z): the halo opacity value
list I wrote (".35;0;.35;.35;0;.35;.35;0;.35") duplicated the seam value — 3 dips per
period, out of phase with the 4 r pulses (GlowNode dips once per pulse). Fixed under the
new law rule D in halo-sync-r2 (docs/evidence/D/D14/one-clock/halo-sync-r2/); the r1
after-frames above predate that fix. The r2 set is the truthful one for the halo.
