# VIEWED — FL23 loop-one-clock · halo-sync r2 (rb-ai) — Director 19:58 PARTIAL fix

Scope: Director 19:58 found my r1 halos out of phase with their own r pulses — the value
list I wrote (".35;0;.35;.35;0;.35;.35;0;.35") duplicated the seam value, flatting 2 of
the 8 segments: **3 dips per 12 s period vs the 4 r pulses**. GlowNode's contract is one
opacity dip per pulse (".35;0;.35" per 3 s pulse → concatenated over 4 pulses:
".35;0;.35;0;.35;0;.35;0;.35").

The fix (ONE value list per halo, nothing else moves):
- rb-ai-loop.tsx RL-target halo (:141 block) → ".35;0;.35;0;.35;0;.35;0;.35" — 4 dips in
  step with the 4 r peaks.
- rb-ai-loop.tsx VLA-model halo (:192 block) → same alternating list.
- Cores and halo radii were already right per the review — untouched.

The law now asserts it (rule D, born RED → GREEN):
- RED on the pre-fix tree (halo-sync-r2/law-red-halo-sync.txt): rb-ai:141 + :192 among the
  4 rows ("3 dips vs 4 pulse(s), 2 duplicated seam value(s)").
- GREEN on the fixed tree (law-after-halo-sync.txt): rb-ai back to
  "✓ one period (12) covers 30 clock site(s) across 2 file(s) — one clock"; the law is
  again 45 concepts, 1 off-clock (rb-kinematics, w5's), 1 red row. Law stays UNWIRED.

Evidence: 4 after PNGs ({ar,en} × {1440,390}, ?mode=loop, single-session 3100 dev shots,
server warmed, no reap this round), manifest fl23-rb-ai-r2-after-frames.json
(**46 SMIL sites per cell — parity with r1**; values-only edit), MD5SUMS.txt, law
red/after above. Shot phase identical (3.2 s into the 12 s clock — the Q2 RL beat): the
RL node glow is visible in all four and renders as before at that phase; the corrected
dip rhythm differentiates only in later cycles, which is exactly what rule D pins.

Opened by eye at 100 %: all 4 after frames — the Q2 RL card unchanged from r1 (failed
attempts, reward cookies, policy path, node glow; AR/EN captions matching their desc
panels); nothing re-drawn, only the halos' later-cycle rhythm corrected under the new
assert.

Disclosures: my r1 claim is corrected in rb-ai-r1/VIEWED.md; the same seam defect sat in
rb-ros's r1 hub halo (outside the 19:58 two-commit scope) — fixed and re-shot in
rb-ros-r3/; the r1 REPORTS/msgs stamps are corrected to the real commit UTCs per the
same order (see the 19xxZ REPORTS entry).
