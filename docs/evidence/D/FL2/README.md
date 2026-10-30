# FL2 — FINISH-LINE §2 box 2: «Changing a step never jump-cuts» (w6)

Director's lane (12:0x Oct 30): FINISH-LINE §2 / DIRECTOR.md §7 — a 6-frame
strip per course proving a step change never jump-cuts, law red-first, then
fix the worst offender.

## The defect (RED, tip 8aaeb8de and earlier)

Every course jump-cuts on the LEAVE side. 390×844 DPR2 screencast of real
step changes (scripts/fl2-motion-recon.mjs, CDP screencast ~60 fps):

- `red/` — one 6-frame strip per course from the PRE-fix build: old content
  fully present at +40 ms, GONE at +46/+42 ms (dns: card gone between
  baseline and +153 ms; rb-kinematics: the Meet card gone at +46 ms leaving
  an empty stage for ~600 ms; py-loops: the whole scene gone at +42 ms).
- `lawtest-red.txt` — the final law (see below) on the pre-fix build: 8/8
  live checks fail — «no stage-boundary mechanism mounted … no leave/enter
  transition exists».

Root causes (fiber + mutation probes, all in the commit history):
1. networking/python scenes swap step subtrees with NO transition at all
   (`{step === N ? <X/> : null}`).
2. the §7 morph scenes (rb-kinematics among them) run their morph clock
   (fiber-verified u 0.06→0.89) but the T2 leave layer REMOUNTS the old
   step's components fresh — their framer `initial` opacity-0 intros render
   the leave layer EMPTY, so the leaving content is never visible. On
   rb-kinematics the DOF step has no kit arm, so the arm also snaps to its
   new anchor.

## The fix

ONE shared mechanism at the stage boundary — `StepCrossfade`
(src/components/animations/step-crossfade.tsx), wrapped around both
`guided.Scene` call sites in concept-overlay.tsx:

- BEFORE the new step's first paint, the previous commit's stage content is
  CLONED (real settled DOM — framer intros cannot replay inside it) into
  `.dw-step-ghost`, which fades out over the 200 ms leave budget (T2),
  while the live layer fades the entering step in over 250 ms.
- The snapshot refreshes on every overlay commit (throttled 120 ms) and
  IMMEDIATELY on a stage-height change — the SSR-safe narrow flip renders
  the desktop composition first; a stale mount-time clone ghosted a 191 px
  desktop stage over a 593 px phone stage (caught and fixed during this
  lane; the law's height check pins it).
- A settle clone 650 ms after every step change pins the ghost to the
  SETTLED state — the next transition never ghosts a mid-intro frame.
- Scene-internal morphs (useStepMorph, T1) keep running underneath — the
  clone starts at the same settled pose, so the reveal is seamless.
- Under `html[data-paused]` and prefers-reduced-motion both fades complete
  instantly (the accepted D21 arrival-exception pattern in globals.css).
- Deep links / gates / screenshots: fresh mounts have NO transition (T6).

## The law

`tests/ci/motion-jumpcut.test.mjs` (wired into test:ci, append-only at the
chain end): the §7 T2 leave/enter CONTRACT, verified per rAF samples on the
real build at 390×844 DPR2 touch for one specimen per course
(networking/dns, robotics/rb-kinematics, python/py-loops) × {next, prev}
(T5), plus PAUSED and REDUCE instant-completion contracts:

1. LEAVE — within 150 ms of the click a leave layer exists holding the
   previous step's content (same root tag, height within 15 % of the
   pre-click stage — a stale/mis-sized clone fails), opacity ≥ 0.6 at the
   commit, MONOTONE decay, emptied (or ≤ 0.15) within 260 ms.
2. ENTER — the live layer starts ≤ 0.5 and reaches ≥ 0.85 within 320 ms.
3. PAUSE/REDUCE — the same step change completes instantly (≤ 60 ms).

Anti-vacuous selftest (synthetic stage, runs first): a correct ghost
passes; missing-leave, mis-sized-clone and frozen-ghost shapes all FAIL.

Detector history (honest): two pixel-similarity detectors were calibrated
first (changed-cell jump-fraction, then similarity-cliff / vanish-gap over
screencast frames) and BOTH provably cannot separate the defect from a
benign artifact — the step-change commit blocks the main thread ~100 ms, so
delivered frames straddle the commit and a WORKING crossfade shows the same
single-step similarity collapse as a cut (full s-paths for both builds are
in the commit history and recon.json). The mechanism IS the §7 T2
requirement; the human-visible proof is the strips below.

## The strips (the deliverable — green, this build)

- `dns-step1-2-strip.png` — baseline/+27 ms old step; +157 ms the ghost
  mid-dissolve (old content ≈ 50 % opacity OVER the entering resolver
  step); +257–472 ms the new step settling. No jump.
- `rb-kinematics-step1-2-strip.png` — the same shape; the kit arm persists
  across every frame (T1 untouched).
- `py-loops-step1-2-strip.png` — the same shape at +149 ms.
- `red/` — the same three strips from the PRE-fix build for contrast.
- All strips read at 100 %; VIEWED.md records the per-file reading.

## Perf guard

`bun tests/ci/perf-budget.test.mjs` PASS and `node scripts/measure-d19-cwv.mjs`
PASS on the fixed build (LCP 1656–2108 ms, CLS ≤ 0.0003 — D19 budgets hold;
the snapshot adds a throttled ≤ 120 ms-cadence cloneNode of ~1–3 ms).
