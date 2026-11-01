# FL24 — FINISH-LINE line 24: the per-course 6-frame step-change strips (w6)

Director's IM 06:00 / ORDERS 06:08: for one concept each of networking,
python and robotics, 6 frames across a step change (every 50 ms) at 1440
and 390, AR+EN, read frame by frame — the old state fades or moves,
nothing pops — with motion-jumpcut staying wired green.

## Method (same build the law gates)

`scripts/fl24-step-strips.mjs` (committed next to this file), the FL2
recon harness re-targeted: CDP `Page.startScreencast` (png, every frame —
the compositor's real output), the chrome step button clicked
(`aria-label` «الخطوة التالية» / «Next step» — the law's own buttons),
the 6 strip frames picked from the stream nearest
0 / 50 / 100 / 150 / 200 / 250 ms from the click, cropped to the
`.dw-stage-frame` stage box, composed 3×2 with per-frame ms captions.
Specimens = the motion-jumpcut law's own (FL2 header), so the strips
visually prove exactly what the wired law contractually gates:

| course | concept | transition |
| --- | --- | --- |
| networking | dns | s1 → s2 |
| robotics | rb-kinematics | s2 → s3 (the D3 morph specimen) |
| python | py-loops | s1 → s2 |

Matrix {ar, en} × {1440×900 DPR1, 390×844 DPR2} = 12 strips, 72 frames,
all captured 2026-11-01 ~05:1xZ on the standalone build of this push
(server 127.0.0.1:3100, terms+settings seeded, pause off).

## The frame-by-frame read (all 12 strips, each at 100 %)

Every strip: **the old state persists and fades/moves across ≥ 3 frames
while the entering step rises over/after it — no single-frame
disappearance (no pop) anywhere.** Per strip:

- `dns-step-strip-ar-1440.png` (+83/+83/+116/+151/+213/+269): old step
  (browser, server, example.com pill, caption) intact through +116; at
  +151 the old content dissolves ~50 % OVER the entering resolver
  wireframe; +213 old ≈ 15 % remnants; +269 new step settled. Fade ✓
- `dns-step-strip-en-1440.png` (+77/+77/+113/+144/+197/+247): same
  shape, cleanest metric (0.004); old caption crossfades into the
  entering card. Fade ✓
- `dns-step-strip-ar-390.png` (−6 pre-click/+45/+93/+144/+193/+242):
  old full through +45; +93 old ~65 % with the entering «استعلام
  تكراري» label over it; +144/+193 ghost late (old ~35 % → ~15 %);
  +242 settled Browser→(المحلل). Fade ✓
- `dns-step-strip-en-390.png` (−7/+51/+92/+144/+192/+244): the
  ghost-over-entering signature clearest — at +92 OLD content ≈ 55 %
  AND the entering purple "Recursive query" label+arrow both visible;
  old gone by +244. Fade ✓
- `rb-kinematics-step-strip-ar-1440.png` (+117/+117/+117/+154/+181/+255):
  s2 old state holds through +154; at +181 the kit ARM IS MID-MORPH
  (pose visibly tweened — §7 T1), old captions dimming; +255 arm near
  the new pose, DOF pill fading. The persistent arm never leaves the
  stage. Morph ✓
- `rb-kinematics-step-strip-en-1440.png` (+84/+84/+84/+148/+199/+252):
  the strip carrying the manifest's HARDCUT flag (maxJump 0.683) — read
  frame by frame: old state full through +148, at +199 the arm pose is
  tweening continuously (x, y labels entering faint), old captions
  fade; +252 arm still morphing toward the new pose. **No pop** — the
  flag is the FL2-documented benign artifact (the step-change commit
  blocks the main thread ~100 ms, so the screencast straddles it and a
  working crossfade shows the same single-step similarity collapse as a
  cut; the law — not the pixel metric — is the arbiter, and the law
  PASSes on this specimen). Morph ✓
- `rb-kinematics-step-strip-ar-390.png` (−9/+72/+105/+152/+202/+251):
  arm tweens low-bent → raised across +152→+251 (orange end-effector,
  red/green axis arrows entering), captions fade ~100→20 %.
  maxJump 0 — no single-step collapse. Morph ✓
- `rb-kinematics-step-strip-en-390.png` (−8/+55/+95/+148/+196/+244):
  same shape; arm rotating up from +148 with the axis arrows entering,
  captions fading. Fade+morph ✓
- `py-loops-step-strip-ar-1440.png` (+95/+95/+95/+155/+193/+247):
  node chain + side cards hold through +155; +193 old ≈ 40 % with the
  entering basket box rising; +247 old ≈ 15 %, new step forming. Fade ✓
- `py-loops-step-strip-en-1440.png` (+85/+85/+114/+149/+197/+245):
  same shape (metric 0.206). Fade ✓
- `py-loops-step-strip-ar-390.png` (−10/+55/+109/+148/+197/+247): the
  explicit ghost-over-entering frame — at +148 the OLD chain ≈ 35 % and
  the entering range(5) box are simultaneously visible, subtitles
  crossfading. Fade ✓
- `py-loops-step-strip-en-390.png` (−9/+48/+102/+150/+197/+248): same
  shape; at +150 old item pill + chain ≈ 25 % under the entering
  range(5) box, "the bound is excluded" label rising. Fade ✓

The equal-ms triples on the 1440 rows (e.g. +84/+84/+84) are the
commit-block stall: the compositor delivers no frames while React
commits (~100 ms), so targets 0/50/100 land on the same frame. That is
the documented artifact, not a page defect — and it is also why the
pixel metric alone cannot arbitrate (FL2 README).

## The metric (secondary — recorded, not the arbiter)

`fl24-strips.json`: per strip the picked offsets + drift, the
FL2-calibrated jump-fraction scan over the transition window
(hard cut ⇔ maxJump > 0.55). 10/12 continuous (maxJump 0.004–0.5);
rb-kinematics-EN-1440 0.683 (the annotated straddle artifact, read
clean above); rb-kinematics-AR-390 maxJump 0 (its "underchanged" tag is
only the changed-cell count at phone scale — the arm region is small in
cell terms; the frames above are the verdict).

## Law link — motion-jumpcut stays wired green

`node tests/ci/motion-jumpcut.test.mjs` re-run on this tree immediately
after the captures (same build, same specimens, 2026-11-01 ~05:2xZ):
selftest 4/4 (correct crossfade passes; missing-leave, mis-sized-clone,
frozen-ghost all FAIL as designed) + live 8/8
(dns next/prev, rb-kinematics next/prev, py-loops next/prev, dns
PAUSED, rb-kinematics REDUCE) → **exit 0, "the leave/enter contract
holds everywhere"**. The law is wired in test:ci (append-only, at the
chain end block) and is untouched by this task — no src/ change at all.
