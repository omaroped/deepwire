task: FL2 — FINISH-LINE §2 motion: step changes never jump-cuts (6-frame strip per course, DIRECTOR.md §7)   owner: w6   claimed: 2026-10-30T1250Z   heartbeat: 2026-10-30T1250Z
files: scripts/fl2-motion-recon.mjs (new)  tests/ci/motion-jumpcut.test.mjs (new)  src/components/animations/step-crossfade.tsx (new)  src/components/animations/shared.tsx (barrel export line)  src/components/concept/concept-overlay.tsx (wrap both guided.Scene call sites)  src/app/globals.css (dw-step-* classes + paused/reduce instant-complete exceptions — the accepted D21 pattern)  package.json (test:ci append only)  docs/evidence/D/FL2/  docs/director/REPORTS.md (entry)  docs/team/claims/FL2-w6.md  docs/team/msgs/
status: in-progress
read-up-to: 20261030T1100Z-w0-to-director.md
plan: >
  Lane (Director 12:0x): FINISH-LINE §2 box 2 — «Changing a step never jump-cuts
  (DIRECTOR.md §7). A 6-frame strip proves it for each course.» Law red-first, then
  fix the worst offender. Own files only, one task per commit, push each.
  RECON (done, scripts/fl2-motion-recon.mjs, docs/evidence/D/FL2/recon.json): CDP
  screencast of REAL step changes at 390×844 DPR2 (pause off), changed-cell
  jump-fraction metric — a jump-cut = one frame step flips > 55 % of what changes.
  ALL THREE courses red: networking/dns maxJump 0.92/0.99, robotics/rb-kinematics
  1.0/0.91, python/py-loops 0.94/0.96 — the leave side is a naked cut everywhere.
  Root cause (fiber + mutation probes): (a) networking/python scenes swap step
  subtrees with NO transition at all; (b) the §7 morph scenes' T2 leave layer
  REMOUNTS the old step's components fresh, whose framer initial opacity-0 intros
  render the leave layer EMPTY — the morph clock runs (fiber u 0.06→0.89 verified)
  but the leaving content is never visible; the arm snaps to its new anchor.
  NEXT: law tests/ci/motion-jumpcut.test.mjs red-first (3 specimens × next+prev,
  synthetic hard-cut/crossfade/morph selftest so the detector cannot pass vacuously),
  then ONE shared fix at the stage boundary (StepCrossfade — clone the committed
  stage DOM into a leave ghost before the new step's first paint, fade 200 ms; enter
  fades 250 ms; scene-internal morphs keep running underneath; paused/reduce
  complete instantly per the accepted D21 exception pattern), then green + after
  strips per course + wiring + VIEWED + REPORTS. nat step-control stays w3; FAB/h2
  graze stays w7.
