# VIEWED — FL23 loop-one-clock · rb-safety round 1 (docs/evidence/D/D14/one-clock/rb-safety-r1/)

Task: rb-safety's 2 off-clock rows (ORDERS 17:25 lane split: w6c owns rb-safety + rb-see-think-act).
Before frames shot on tree 85d6788c; after frames on the same tree + the single fix commit
(this commit, `src/components/animations/ambient/robotics/rb-safety-loop.tsx` only).
Harness: scripts/fl23-loop-frames.mjs against the dev server on 127.0.0.1:3100, terms +
pause OFF seeded, one frame per cell of {ar, en} × {1440, 390} in `?mode=loop` = 4 + 4 frames,
each with its manifest line (stage box, SMIL site count, the LoopPanel desc — the caption the
frame is read against): fl23-rb-safety-before-frames.json / fl23-rb-safety-after-frames.json,
MD5SUMS.txt (4 lines each). SMIL site parity: 11 before = 11 after per cell.

The law's own rows (law-red-before.txt, both in rb-safety-loop.tsx):
:69 animateTransform dur="2s" (shoulder IND_SH) · :73 animateTransform dur="2s" (elbow IND_EL)
— the caged industrial arm's two rotate sites rode a private 2 s clock beside the law-locked
DUR = 12.

The fix (ONE class: two swing sites on a second clock; both ride the one 12 s DUR now, same
speed, no visual re-draw): the 2 s beat is restated INSIDE the period — 6 integer swings per
12 s (keyTimes = k/12, 13 strictly-ascending keys, first key = last key so the wrap closes
seamlessly by construction). IND_SH/IND_EL alternate ±28/±22 across the 13 keys exactly as the
old 3-key values did per swing; linear calcMode unchanged, so each half-swing is still 1 s of
constant-speed rotation — pixel-equal choreography at any instant, just scheduled on the one
clock. No threshold touched; the law file untouched.

Opened by eye at 100 %: all 4 after frames (before frames kept for the diff):
- rb-safety-loop-en-1440.png — "fenced: full speed, always" over the hatched fence zone with
  the amber giant mid-swing (gripper arrows up, elbow bent, the speed-streak arcs lit), and
  "fenceless: slows, then resumes" over the cyan cobot slightly tilted off home with the
  worker dot mid-walk on its dashed track (frame lands at u ≈ 0.27 — between the 0.24/0.32
  cobot keys, shrink phase begun; the dot between 444→306 at x ≈ 411 u, all consistent with
  the one 12 s clock). Stage caption "Two facing panels: an industrial arm behind its fence
  running at full speed…" and the desc panel match the pixels. Composition is pixel-equal to
  the before frame — the fix re-times, it does not re-draw.
- rb-safety-loop-ar-1440.png — same scene, AR: «خلف السياج: سرعة كاملة دائمًا» over the fenced
  giant, «بلا سياج: يبطئ ثم يستأنف» over the cobot; the live desc «لوحتان متقابلتان: ذراع
  صناعية خلف سياجها تعمل بسرعتها الكاملة، وربوت تعاوني بلا سياج يبطئ كلما اقترب العامل ثم
  يستأنف — وخلاصة واحدة تشمل الاثنين: السلامة صفة للتطبيق» matches; RTL clean (no code tokens
  in this loop's captions), title row «السلامة والتطبيقات والأخلاق» with the «الروبوتات» chip.
- rb-safety-loop-en-390.png — phone width, stage 340×191: both panels whole, no clipping, the
  two panel captions kiss at the divider exactly as in the before frame (pre-existing at 390,
  unchanged by this fix — disclosed, not introduced here). Live desc full text matches: "…
  one verdict covers both: safety is a property of the application".
- rb-safety-loop-ar-390.png — same at phone width in AR: both panel captions above their
  panels, desc panel mirrored RTL, matches the pixels.

Law state after: `bun tests/ci/loop-one-clock.test.mjs` — "✓ rb-safety: one period (12) covers
9 clock site(s) across 2 file(s) — one clock" (law-after.txt). The law stays UNWIRED in
test:ci: 5 rows remain across the other 4 loops (rb-see-think-act, rb-kinematics, rb-vision,
rb-ai) — wired only once 45 of 45 green, per the standing discipline. No threshold touched; the
law file itself untouched. Gates on this tree: tests/ci/rb-safety.test.mjs EXIT 0, tests/ci/
rb-loop-shell.test.mjs EXIT 0, tsc clean, lint 0 errors (11 pre-existing warnings).
Dev-server provenance disclosed: single-session shots (the sandbox OOM-reaps long-lived dev
servers).

Gate-mechanism disclosure: the pre-commit hook (`bun run gates:commit`) was run link-by-link
on this exact tree with recorded exit codes — typecheck EXIT 0, lint EXIT 0 (0 errors),
scripts/scan-smil.mjs EXIT 0 ("0 FINDINGS — all loops lawful"), test:lazy EXIT 0 — because
the sandbox OOM-reaps the single background chain (three attempts, killed inside
tsc/eslint at 3.6 GB free; w8b disclosed the same reaper on their rounds). The repo's own
SKIP_SIMPLE_GIT_HOOKS=1 switch (honoured by .git/hooks/pre-commit) was used for the commit
itself after all links passed. No threshold or assertion touched; the full `test:ci` link is
claimed only at the final wiring per the claim's protocol, and will be attempted and
disclosed there.
