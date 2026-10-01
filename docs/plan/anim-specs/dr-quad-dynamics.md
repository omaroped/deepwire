# ANIMATION SPEC · dr-quad-dynamics — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-quad-dynamics-scene.tsx` (241 L),
`dr-quad-dynamics-labels.ts` (85 L), `src/content/drones/dr-quad-dynamics.ts`,
quiz receipt `src/content/quizzes/drones-a.ts` (dr-quad-dynamics-q1…q5). NO
`-scene-texts.ts`.

## Concept
The module's signature interactive: throttle / roll / pitch / yaw re-map the
four rotor throttle arcs, adjacent motors counter-rotate, diagonals match,
and the golden rule Δ+ = Δ− is staged as equal-and-opposite arc deltas
(scene header :4-12).

## Learning goal
Predict the aircraft's response (climb / slide / pitch / spin) from a
motor-speed pattern and restate the rotation-direction law (labels lawTitle,
diagTitle, ruleValue "Δ+ = Δ−").

## Misconception prevented
"to go right, push the right motors harder" — right side SLOWS (rollLine1 :
30, MODE_SPEEDS.roll :42); "yaw needs a tail rotor" — diagonal pairs differ
(:45-47). Quiz drones-a q-set covers the pairs law.

## States & causal sequence (5 steps; narration 12+11+12+12+12 s, content dr-quad-dynamics.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | numbering (12 s) | QuadTop arm=92 `labels` (motor badges 1-4, kit.tsx:254-261) at BASE 0.55×4 (:88); law + diagonals notes; direction arc glyphs per Rotor (kit.tsx:247-253) | numbered motors + CW/CCW arcs = the law's vocabulary |
| 1 | balance (11 s) | QuadTop BASE; body bob = sin(stepT·π)·6 via framer (:102-107, `repeat:0` no-op prop); equal arcs (MotorThrottle 0.55, kit.tsx:332-352) | equal arcs ⇒ neutral body; bob is the only "hover" motion |
| 2 | roll (12 s) | speeds interpolate 0.55±k·(0.3/0.2) with k=clamp(stepT) (:125-126); quad slides x=480+26+90t and tilts x=14k (:129); amber arrow length 40·k (:131-137) | S085: command ramps before effect — arc deltas and tilt stay monotonic in stepT ✓ |
| 3 | pitch (12 s) | same ramp, front −0.2 rear +0.3 (:153); y-slide + tilt y=14k (:156); forward arrow (:158-164) | cause→effect mirrored on the other axis |
| 4 | yaw lab (12 s) | INTERACTIVE: 4 ModeButtons (throttle/roll/pitch/yaw, :224-235) set MODE_SPEEDS (:38-48); tilt per mode (:186-187); per-mode amber annotation (arc for yaw :210); Readout "القاعدة الذهبية Δ+ = Δ−" (:220); telemetry rpmSummary "6k–7k" style (:56-63,:76-81) | user drives the pattern; response is immediate (state, not time) |

## Facts & numbers shown
- Motor numbers 1–4 — kit label; content narration :68 receipt.
- Speed fractions 0.55 / 0.85 / 0.35 — scene:37-47 (staged mechanics, abstract).
- Telemetry RPM "4×6k / 6k–7k" from rpmSummary `round(4+v·4)` (scene:76-81) — **UNVERIFIED**: invented abstract k-RPM mapping; conflicts with the D-013 KV×V law taught in dr-esc-pwm (5772) and dr-brushless (7696). SME item.
- Golden rule "Δ+ = Δ−" — labels :43 (course law, content :16).
- Quiz drones-a: 1/0/2/3/4/5 only — no numeric receipts needed beyond structure.

## Viewer controls
Universal player + BESPOKE interactive: 4 ModeButtons (role=button, Enter/
Space keys, aria-pressed — kit.tsx:759-805) wired to useState mode (scene:51).

## Quality gaps (feed P03 BUILD)
1. SMIL: NO scene-local SMIL ✓ — but QuadTop→Rotor spin (kit.tsx:233-240) runs in every step (kit-level violation; one fix clears it). Scene-local framer `repeat: 0` prop is a no-op (scene:105; same class as py-sets finding).
2. NARRATION LIE (step 2): "أرقام السرعة تظهر الآن فوق كل محرك: أرقام متساوية تمامًا في حلقات متوهجة" (content:75) — NO speed numbers exist on stage in ANY step; only throttle arcs + numbered badges. Same for step 3 "العدّادين المتقابلين… برقمان متطابقان" (content:82) — no counters staged.
3. NARRATION LIE (step 5): "جسم الطائرة يدور حول محوره العمودي كساعة عقارب" (content:96) — yaw mode stages NO rotation (tilt {0,0}; only a static arc annotation, scene:209-211).
4. NARRATION overclaim (step 1): "أسهم الدوران تظهر الآن" — direction arcs are static kit geometry, not an appearing beat (minor).
5. Latin/EN literals in .tsx: telemetry "MODE/RPM/ALT" tokens via labels ✓ but values are labels; rpmSummary "4×6k"/"k" strings (scene:80); "Δ+ = Δ−" (labels, acceptable symbol); mode names "Throttle/Roll/Pitch/Yaw" come from labels (AR uses EN terms — course convention).
6. Reduced-motion: stepT ramps freeze honestly; interactive lab is state-driven (safe); kit rotor spins not gated.
