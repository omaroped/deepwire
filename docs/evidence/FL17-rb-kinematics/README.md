# FL17 — FINISH-LINE line 17 · rb-kinematics §5 audit (w5c lane)

Director 06:31: line 17 for rb-kinematics — one scene per call, AR+EN 390 frames per
scene, VIEWED.md states the literal digits and labels, wip push after each scene.
Split with w8b (claims/FL17-w8b.md): every OTHER rb-* concept is w8b's; rb-kinematics
stays w5c's (ORDERS 21:31 lineage).

## What DIRECTOR.md §5 orders for rb-kinematics (the audit checklist)
- B1 angle convention R4: angles relative to the PREVIOUS link, arcs drawn on the
  joints; the readout must match the drawing — q1 = +60° means the link rises 60°
  to the right.
- B2 tool position shown in METRES from the base frame, with a little axis triad.
- B3 the added step "FK is a chain of rotations": three transforms multiplying, each
  link lights up as its rotation is applied, tip position updates TERM BY TERM.
- B4 the loop: angles sweep ONE joint at a time, moving joint highlighted, its arc
  growing — never all three joints at once.
- Frame (line 17 itself): geometry, units (m, °) and numbers true; the CI geometry
  law (tests/ci/rb-kinematics.test.mjs) passes.

## Scene → checklist map (6 steps + loop; STEP_NAMES of the law: 0 meet … 5 why)
- s1 meet  — arm anatomy (link/joint/gripper/base) — geometry truth
- s2 dof   — B1 arcs on joints + DOF counter
- s3 fk    — B1 readout-matches-drawing + B2 metres + triad
- s4 chain — B3 term-by-term ledger
- s5 workspace — geometry truth (ring = l1+l2, SI units)
- s6 why   — DOF 3→6, the r2 one-digit-system card
- loop     — B4 one joint at a time

## Harness
- Standalone build reused (BUILD_ID at cbfb9e6a); rb src byte-identical to tip
  f0e85c4c (`git diff cbfb9e6c..HEAD -- src/components/animations/robotics/` = 0
  lines) — disclosed per PLAYBOOK §2 "build once, reuse it".
- shoot-scene.mjs: step deep link, AR+EN 390×844 DPR2, plain + focused (the stage's
  own ملء الشاشة affordance; the r1/r2 disclosure — the portrait column clips below
  the third pair), plus a DOM text dump (labels + digits as drawn, for the literal
  VIEWED quotes).
- Law: tests/ci/rb-kinematics.test.mjs (196 assertions) re-run at the wrap; per-scene
  verdicts cite the assertion names + the pixels.

Status: COMPLETE — 6 scenes + loop + law wrap; every §5 row TRUE; debts disclosed to their owners.
