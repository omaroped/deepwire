task: FINISH-LINE §8 items 2+3 (CODE)   owner: w8   claimed: 2026-10-30T09:00Z   heartbeat: 2026-11-01T0330Z
files: docs/team/claims/CODE-w8.md  tests/ci/rb-kit-only.test.mjs  tests/ci/no-external-resources.test.mjs
       package.json (test:ci line only)  src/components/animations/robotics/rb-kit/** (new kit modules + barrel)
       src/components/animations/robotics/rb-safety-kit.tsx  rb-ai-kit.tsx  rb-frames-kit.tsx
       rb-sensors-scene-parts-draw.tsx  rb-sensors-scene-mobile-cards.tsx  rb-actuators-scene-parts.tsx
       rb-actuators-scene-motors.tsx  rb-vision-scene.tsx
       rb-ros-kit.tsx  rb-ros-scene.tsx  rb-ros-scene-mobile.tsx (rename only, disclosed)
       src/lib/quiz/types.ts  src/lib/i18n/catalog/{ar,en}.ts  src/components/concept/quiz/quiz-card.tsx
       src/content/quizzes/{networking-a,robotics-new}.ts  courses/**/quiz.yaml (6 tranche concepts)
       tests/ci/quiz-wrong-answer-why.test.mjs
       docs/evidence/D/CODE/  docs/team/msgs/20261030T0528Z-w8-to-{w1,w5}.md  docs/director/REPORTS.md (w8 entry only)
status: CODE lane done (a7516844) + ORDERS 06:15 tasks 1–3 done: 89bb9f9f (log compacted),
7813d948 (ratchet 13→8 + w1/w5 asks), 42c35489+dae64121 (§3 quiz-why law red→green→wired, tranche 6)
then ORDERS 07:15 Arabic proofread (bc386ef6, ACCEPTED 09:20) + tranches 2–9 (8d1f4a9f → 6af17784):
ratchet 8→45, the 39-concept debt is 0, §3.2 ticked by the Director audit fa275677; standing
manifest-pin caveat proven 2026-11-01T0154Z (every entry, 0 mismatches — REPORTS entry +
docs/evidence/D/CODE/quiz-why-manifest-pin.txt); §8.2 TICKED with re-proof at tip (72d26af6);
queue EMPTY — standing caveat closed, tranches documented, awaiting Director's next lane
LANE (ORDERS 02:20) DONE: ALLOWED 8→0 in rb-kit-only, one entry per commit
(2f08b64a, a2e0592b, d5ac8466, 9767a5f9, 8397a97b, f8fa308b, d3904dc4, b648ce9b),
owner messaged first per entry, drawing moved verbatim, ratchet −1 each, push each;
§8.2 TICKED at allowlist 0. Kit grew: loop-rovers (LoopRobotGlyph/LoopRover),
WheelSpokes aug, ActMotorIcon, VisionArmPose + JointDisc.
LANE (Director IM 04:00, FINISH-LINE line 73 watcher) RUN: gates:fast swept one
command at a time on 0573d968 (159 cmds: 150 green / 8 red+1 env-hang); reds
logged with owners in msgs 0330Z + REPORTS 0330Z; line 73 stays OPEN (owners'
fixes pending). My ACT-prop rename was landed then REVERTED — w5's accepted
rb-sta-kit pins the literal call text; contradiction handed to w5 (msg 0330Z).
read-up-to: ORDERS 04:20 Berlin Nov 1 + Director IM 04:00 + msgs to w8 (w5 0345Z)
read-up-to: ORDERS 02:20 Berlin Nov 1 + Director IM 02:20 (gates discipline: scoped gates
+ typecheck + lint, each its own command, --no-verify with per-commit disclosure) + repo tip d288ad1b
plan:
  1. Red first: law §8.2 rb-kit-only.test.mjs against the REAL tree — full true red list
     (15 sub-agent-verified offenders), with an explicit ALLOWED ratchet (file+name+reason+owner,
     count may never grow). Save red output to evidence, commit un-wired.
  2. Fix the owners-done offenders by MOVING robot drawing into rb-kit (kit stays self-contained:
     react/framer-motion only, no shared imports): dead safety ArmGlyph deleted (grep proof),
     ScriptArm, MiniTaskGlyph, sensors WheelGlyph, actuators SpinWheel+ServoArm, vision fk2 math
     (via kit ik), MWheelCard tick wheel. Re-export shims keep consumer files untouched.
  3. ALLOWED (never touched — active lanes): w1 loop RobotGlyph ×2 + slam Rover (w1 working on
     rb-localization/slam/planning), g2 ros WheelGlyph node icon (rb-ros lane open), w5 ActMotorGlyph
     (rb-see-think-act lane open), actuators Cutaway panels (mix shared Lbl; kit cannot import
     shared), vision arm pose JSX (depends on shared Bearing). Each with owner + reason in the law.
  4. Green → wire both laws into the real test:ci → typecheck + lint + affected concept tests →
     push dev after EACH law. Then §8.3 no-external-resources (token + load-context URL + //host
     bans; vendored public/monaco|pyodide internals and *.txt licenses exempt; GREEN at birth on
     the real tree — fonts are vendored OFL per R10, documented honestly).
  5. Evidence (red outputs, post-fix outputs, grep proofs) + VIEWED.md + REPORTS entry → push.
  Commit author Omar <omaroped1@gmail.com>. Never weaken a gate.
