task: FINISH-LINE §8 items 2+3 (CODE)   owner: w8   claimed: 2026-10-30T09:00Z   heartbeat: 2026-10-30T05:05Z
files: docs/team/claims/CODE-w8.md  tests/ci/rb-kit-only.test.mjs  tests/ci/no-external-resources.test.mjs
       package.json (test:ci line only)  src/components/animations/robotics/rb-kit/** (new kit modules + barrel)
       src/components/animations/robotics/rb-safety-kit.tsx  rb-ai-kit.tsx  rb-frames-kit.tsx
       rb-sensors-scene-parts-draw.tsx  rb-sensors-scene-mobile-cards.tsx  rb-actuators-scene-parts.tsx
       rb-actuators-scene-motors.tsx  rb-vision-scene.tsx
       docs/evidence/D/CODE/  docs/director/REPORTS.md (w8 entry only)
status: done — pushed a7516844 (§8.2+§8.3 laws red→green→wired; evidence docs/evidence/D/CODE/)
read-up-to: ORDERS 03:55 (Director IM via gateway) + repo tip 0c0ec42d (19:55 review)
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
