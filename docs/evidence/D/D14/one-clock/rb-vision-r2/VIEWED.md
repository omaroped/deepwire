# VIEWED — FL23 loop-one-clock · halo-sync r2 (rb-vision) — Director 19:58 PARTIAL fix

Scope: Director 19:58 found my r1 halos out of phase with their own r pulses — the value
list I wrote (".35;0;.35;.35;0;.35;.35;0;.35") duplicated the seam value, flatting 2 of
the 8 segments: **3 dips per 12 s period vs the 4 r pulses**. GlowNode's contract is one
opacity dip per pulse (".35;0;.35" per 3 s pulse → concatenated over 4 pulses:
".35;0;.35;0;.35;0;.35;0;.35").

The fix (ONE value list per halo, nothing else moves):
- rb-vision-loop.tsx decision-node halo → ".35;0;.35;0;.35;0;.35;0;.35" — 4 dips in step
  with the 4 r peaks, seams continuous, no flat segments. Core r/opacity and halo r were
  already right per the review — untouched.

The law now asserts it (rule D, born RED → GREEN):
- RED on the pre-fix tree (docs/evidence/D/D14/one-clock/halo-sync-r2/law-red-halo-sync.txt):
  4 rows — rb-vision:169, rb-ros:158, rb-ai:141, rb-ai:192, all "halo opacity out of step
  with its r pulse — 3 dips vs 4 pulse(s), 2 duplicated seam value(s)".
- GREEN on the fixed tree (law-after-halo-sync.txt): rb-vision back to
  "✓ one period (12) covers 24 clock site(s) across 2 file(s) — one clock"; the law is
  again 45 concepts, 1 off-clock (rb-kinematics, w5's), 1 red row. Law stays UNWIRED.

Evidence: 4 after PNGs ({ar,en} × {1440,390}, ?mode=loop, single-session 3100 dev shots,
server warmed, no reap this round), manifest fl23-rb-vision-r2-after-frames.json
(**30 SMIL sites per cell — parity with r1**; values-only edit), MD5SUMS.txt, law
red/after above. Shot phase identical (3.2 s into the 12 s clock) — at that phase the
halo is mid-first-dip in BOTH lists, so the frame pair is diffable; the phase difference
shows only in later cycles, which is exactly the defect the rule D assert pins.

Opened by eye at 100 %: all 4 after frames — the W2/W3 beat unchanged from r1 (pixel
grid + glowing mug edges + AR/EN captions matching their desc panels); nothing re-drawn,
only the halo's later-cycle rhythm corrected under the new assert.

Disclosures: my r1 halo claim is corrected in rb-vision-r1/VIEWED.md (the same seam
defect also sat in rb-ros's r1 hub halo — not visible in the 19:58 review's two-commit
scope — fixed and re-shot in rb-ros-r3/); the r1 REPORTS/msgs stamps are corrected to
the real commit UTCs per the same order (see the 19xxZ REPORTS entry).
