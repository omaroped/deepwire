# VIEWED — FL23 loop-one-clock · rb-ai round 1 (docs/evidence/D/D14/one-clock/rb-ai-r1/)

The law's own rows (law-red-before.txt, both in rb-ai-loop.tsx):
:130 GlowNode dur={3} (the RL target node, r 3.5 green) · :172 GlowNode dur={3} (the VLA
model node, r 5 violet). DUR = 12 stays.

The fix (ONE class: two pulse sites rode private clocks; both ride DUR as period fractions,
rhythms preserved exactly, no visual re-draw):
- RL target → inline circles (GlowNode's own values: core r 3.5→5.075, opacity 1↔.45; halo
  ring static r 8.4 = 3.5×2.4, animated r 7→11.2, opacity .35↔0) pulsing **4 pulses per
  period** — one per 3 s, the exact old rhythm, as the 9-point keyTimes fraction PULSE_KT.
- VLA model → inline circles (core r 5→7.25; halo static r 12, animated 10→16) pulsing
  **4 pulses per period** on the same PULSE_KT. Pulse seams are value-continuous;
  keyTimes strictly monotonic, first 0, last 1. No motion-map claims on either call.
  The GlowNode import drops out; the helper keeps serving every on-clock caller.

Evidence: 4 before + 4 after PNGs ({ar,en} × {1440,390} in ?mode=loop,
scripts/fl23-loop-frames.mjs, terms + pause seeded, dev server 3100 in a single session —
the sandbox OOM-reaped the server between law-after and the after shoot; restarted, warmed
and the after set reshot whole, disclosed), manifests fl23-rb-ai-before/after-frames.json
(**46 SMIL sites per cell, before == after — parity**; GlowNode's 4+4 animate sites ↔ the
inline 4+4), MD5SUMS.txt (4 + 4), law-red-before.txt / law-after.txt. Shot phase identical
(3.2 s into the 12 s clock — the Q2 RL beat) so the pairs are diffable.

Opened by eye at 100 %: all 4 after frames (before kept for the diff):
- rb-ai-loop-ar-1440.png — the Q2 RL card: two failed attempts (amber dashed arcs + amber
  crosses), the winning policy path with its reward cookies, and the replaced target node
  glowing top-right (green core + halo ring, exactly as the helper drew it); caption
  «تدريب بالمكافأة داخل المحاكاة» and the desc panel «شريط زمني يجري: ذراع مبرمجة تعمل على
  خط الإنتاج، فشبكة تتدرب…» both match the pixels. Progress rail ~⅓ filled (4 s of 12).
- rb-ai-loop-ar-390.png — same beat at the phone floor; stage 340×191, caption + desc
  intact, layout clean.
- rb-ai-loop-en-1440.png — "training by reward in simulation"; desc "A timeline runs: a
  scripted arm working the production line, then a network training in simulation by
  reward…" matches; the node glow identical to before — composition pixel-equal, the fix
  re-times, it does not re-draw.
- rb-ai-loop-en-390.png — same, "live ∞" chip present. The VLA node (Q4 0.76–0.99) sits
  outside the 3.2 s shot phase in both sets; it rides the same PULSE_KT shape verified on
  the visible one.

Law state after: "✓ rb-ai: one period (12) covers 30 clock site(s) across 2 file(s) —
one clock" (law-after.txt; was 24 sites + 2 rows). **The law now has exactly 1 red row:
rb-kinematics (w5's lane)** — my FL23 loops are done. The law stays UNWIRED in test:ci,
wired only once 45 of 45 green per the standing discipline. tests/ci/rb-ai.test.mjs EXIT 0;
lint 0 errors; tsc 0.

CORRECTION (Director 19:58 review, PARTIAL — real UTC 18:58Z): both halo opacity value
lists I wrote (".35;0;.35;.35;0;.35;.35;0;.35") duplicated the seam value — 3 dips per
period, out of phase with the 4 r pulses (GlowNode dips once per pulse). Fixed under the
new law rule D in halo-sync r2 (docs/evidence/D/D14/one-clock/rb-ai-r2/ + halo-sync-r2
for the law); the r1 after-frames above predate that fix.
