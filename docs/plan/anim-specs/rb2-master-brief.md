# RB2 MASTER BRIEF — robotics guided scenes + ambient loops, network-grade

Omar directive: the 13 archetype-shell robotics concepts get BESPOKE animated
scenes and ambient loops built in the exact code style of the networking
section (packets-scene is the gold standard). "Precise concept written and
drawn. Same style code as the network. No overlapping text. Show creativity."

This file is the single creative + technical contract. Per-concept sections
below give the full 5-step choreography. Agents implement faithfully.

---

## 1 · THE HOUSE STYLE (copy exactly — read these files first)

1. `src/components/animations/networking/packets-scene.tsx` — the gold
   standard: header comment block (the through-line, numbered steps),
   960×540 `Scene`, per-step subcomponents, motion.g keyframe choreography
   with `times` arrays, exact geometry, explicit coordinates.
2. `src/components/animations/robotics/rb-see-think-act-scene.tsx` — the
   robotics exemplar (imports, ACC, step routing, labels usage).
3. `src/components/animations/motion.ts` — INTRO / VISIBLE / SCENE_EASE.
4. `src/components/animations/text-prims.tsx` + `marks.tsx` + `devices.tsx`
   + `note-card.tsx` — Lbl / Chip / Note / Card / Device / Wire / Check /
   Cross / Bearing / DimLine / Aura / MotionTrail APIs.
5. `src/components/animations/ambient/shared.tsx` — the loop engine:
   Amb / ALbl / AChip / Wire2 / FlowDot / GlowNode / PhaseDot / Timed /
   Ripple / pulseAnim / windowKeyTimes (ALL SMIL helpers are sanctioned
   HERE ONLY).
6. `src/components/animations/ambient/robotics/rb-localization-loop.tsx`
   + `rb-localization-loop-texts.ts` — the loop exemplar + texts shape.
7. `courses/robotics/concepts/<id>/content.yaml` — the AR/EN truth for
   titles, step ids, narrations. Scenes must MATCH the narration (never
   contradict it; ideally the picture IS the narration).

## 2 · LAWS (gate-enforced — violating any fails CI)

- Guided scenes: **framer-motion ONLY. ZERO SMIL** (`scan-smil.mjs`).
  `Aura pulse` + `Bearing active` are the only sanctioned SMIL (pre-gated
  primitives). No `<animate*>` tags in scene files, ever.
- `import { motion } from "framer-motion"` — plain `motion`, NOT `m`
  (m/LazyMotion is a NO-GO, decided with evidence).
- Import motion tokens: `import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion"`.
- Colors ONLY via CSS vars: `var(--mod-robotics)` accent = `ACC`,
  `var(--net-cyan|green|amber|violet)`, `var(--danger)`,
  `var(--card|--panel|--hairline|--ink|--ink-2|--ink-3|--stage-bg)`.
  Glow class for robotics movers: `dw-glow-robotics`.
- **AR-truth law: no Arabic literals in .tsx.** ALL Arabic + English prose
  lives in the labels module (`rb-<id>-scene-labels.ts`, typed interface +
  `Record<"ar"|"en", Labels>`). Latin identifiers (PWM, P/I/D, θ1, /cmd_vel,
  ISO 10218, numbers, units) may be literals in .tsx — they are terminology.
- **No inline bilingual** in .tsx (no `lang === "ar" ? x : y` pairs).
- Labels ≥ 12px on the 960×540 stage (14 for titles, 20 for the scene
  title); loop ALbl ≥ 12px on 480×270.
- **No text overlap**: two-line fields (label above, value below) when long;
  `anchor="start"` with explicit x for left-anchored runs; never draw a Lbl
  over a stroke or another Lbl; chips get measured width automatically —
  never hand-guess widths; keep ≥ 8px clearance between text bboxes and
  glyph edges. The audit detectors (overlap/occlusion/bounds/textsize) run
  on every scene and goldens require a 0-violation frame.
- Scene root is direction:ltr; only label strings localize.
- File size ≤ 390 lines per file (ratchet). If a scene needs more, split
  glyph helpers into `rb-<id>-kit.tsx` (imported by the scene only).
- Geometry stays inside 40..920 × 40..500 (the BlueprintFrame corners +
  DWG title block live at bottom-left: keep (14..302, 502..523) CLEAR).
- Title: `<Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>` then
  a per-step hint line at y≈100 size 14 `fill="var(--ink-2)"`.
- Every scene: `export function Rb<Cap>Scene({ step, stepT = 0, labels }: GuidedSceneProps<Rb<Cap>Labels>)`
  with 5 explicit `step === n` branches. Use `stepT` (0..1) for at least one
  deterministic continuous beat per scene (freeze-audit-visible).
- `dwg="DWG RBT-<nn> · <NAME>"`, `accentVar={ACC}` where ACC
  = `var(--mod-robotics)`.

## 3 · AMBIENT LOOP LAWS (engine-sanctioned SMIL is allowed here)

- 480×270 `Amb`, `DUR = 12` (12s cycle), ALL animated elements phase-locked
  to the 12s clock (sub-periods must tile 12: 2,3,4,6 s; begin offsets on a
  0.12s grid so phases survive the wrap seam).
- Use `Timed` / `pulseAnim` / `windowKeyTimes` / `PhaseDot` / `FlowDot` /
  `Wire2` / `GlowNode` / `Ripple` — never hand-roll keyTimes lists.
- Component: `export function Rb<Cap>Loop({ lang }: AmbientSceneProps)`;
  texts via `rb-<id>-loop-texts.ts`: typed LoopTexts + TEXTS record +
  `RB_<ID>_LOOP_LABELS = { ar, en }` (the one-line desc — take its meaning
  from content.yaml `loop:` but you may polish grammar).
- `Amb title={L.ariaTitle}` — NO EN prose literal in the component.
- Keep it airy: ≤ 7 labels per loop, font ≥ 12, nothing overlapping; the
  loop must read at 260px card width.
- Guided-scene style does NOT apply here (no framer, no Scene) — pure SMIL
  SVG like the exemplar.

## 4 · SHARED VISUAL GRAMMAR (the robotics look)

- Blueprint stage: dot grid + vignette come free from `Scene`.
- Robot glyph vocabulary (draw per scene, local helpers):
  - `RoverGlyph` — rounded body rect + two wheels + eye dot(s).
  - `ArmGlyph({ angles })` — 2-3 revolute links via nested
    `transform={rotate(a) translate(len)}` chains + `Bearing` joints.
  - `MotorGlyph` variants: brushed (commutator drum + brushes),
    brushless (stator ring + magnet rotor), servo (box + horn).
  - `SensorFan` — rotating ray fan (lidar).
- Motion vocabulary: `motion.g` opacity/pos keyframe arrays with `times`;
  linear ease for travel; Wire `flow` for energy/data on wires; Aura behind
  live elements; MotionTrail behind fast movers; Check/Cross for verdicts.
- Stagger rhythm `0.25s` (STAGGER law) for sibling pop-ins; scene beats
  land within ~4s so the player never feels dead.

## 5 · PER-CONCEPT CREATIVE BRIEFS (13 guided scenes)

Stage zones: title y54 · hint y100 · stage y120–460 · verdict/footer
y470–500 (never overlapping the DWG block at bottom-left).

### 5.1 rb-pid — DWG RBT-02 · PID LOOP (closed-loop control)
- S0 what — the four stations in a ring: target card (top-left, flag icon),
  controller box (top-right), rover (bottom-right), sensor disc
  (bottom-left); curved flow arrows connect them clockwise. Beat: a cyan
  command dot leaves the target at t≈0.3, linear-travels to the controller;
  rover nudges right 24px with MotionTrail; a green measurement dot flies
  back to the controller. Second cycle at t≈2.0 runs on the same path (the
  loop is the point). Label the four edges with the labels.edges keys.
- S1 error — focus bracket zooms on a gauge strip: a setpoint line (green,
  dashed) at top, a measured bar (cyan) below; the vertical gap between
  them is bracketed by a red DimLine; the gap number flies out as a big
  Lbl (size 26, weight 800, red→amber) toward a controller chip. stepT
  drives the measured bar approaching the setpoint line (gap shrinks).
- S2 pid — the controller opens into 3 lanes: P spring glyph (amber),
  I tank filling (cyan, fill height animated), D damper glyph (violet).
  Each lane a mini card with its graph: P instant spike, I slow ramp,
  D early dip (three tiny polylines drawing via pathLength). Streams merge
  into one arrow → "u(t)" chip. Chips: P/I/D letter + one-word role.
- S3 tuning — strip-chart race: ONE track, TWO runs drawn sequentially —
  run A (P-only, amber): overshoots flag + rings 2.5 decaying oscillations
  (path draws left→right 1.6s); fades to 0.25; run B (PID, green): clean
  settle on the flag (draws 1.6s). A cart glyph rides run B's tip. stepT
  gates which curve is drawn (deterministic).
- S4 everywhere — 4 vignettes in a row (fridge, drone, Mars arm, valve):
  each a small card with a mini loop glyph (circular arrow) + name; they
  pulse in sequence (Aura pulse=false, static glows staggered); footer chip:
  the summary title.
- Loop rb-pid-loop — rover converging on a flag: measure→error→correct→move
  cycle; the gap bracket shrinks each cycle; rover settles at flag and
  Aura calms (thirds: approach, settle, calm).

### 5.2 rb-fsm — DWG RBT-03 · STATE MAP
- S0 moods — 5 state pills: idle (left-center), patrol (top-center),
  obstacle-detected (right, amber), avoid (bottom-right, violet),
  resume (bottom-left, cyan); entry arrow into idle. Pills pop with
  STAGGER; none active. Transition arrows as rounded orthogonal routes.
- S1 mission — idle fills with ACC glow (Aura pulse=false); event chip
  "start" rides the idle→patrol arrow (motion.g linear travel); patrol
  activates; a rover glyph appears on a mini patrol path below and starts
  bobbing along (stepT drives position along the path, linear).
- S2 event — sensor ping: radar arcs from the rover; obstacle-detected
  flashes amber (opacity keyframes [0,1,0.3,1]); arrow patrol→obstacle
  fires; the rover FREEZES mid-path (a red Cross + exclamation chip);
  frozen pose = the paused bob.
- S3 react — avoid activates: dashed detour polyline around a box draws
  itself (pathLength 0→1); rover follows it (offset-path not needed —
  keyframe x/y arrays along the detour); then resume pill activates, arrow
  back to patrol; rover rejoins the patrol path behind the box.
- S4 loop — the whole map runs autonomously on stepT: active glow hops
  idle→patrol→obstacle→avoid→patrol→… with event chips riding each arrow
  in sequence (times array over the step). Footer: "one state at a time"
  chip.
- Loop rb-fsm-loop — active glow hops the 5 pills; event chips ride arrows;
  closes the cycle every 12s (5 hops × ~2.2s + settle).

### 5.3 rb-ros — DWG RBT-04 · ROS GRAPH
- S0 nodes — a giant monolith box (crossed with danger Cross) splits into
  3 node cards: /camera (cyan eye), /planner (violet brain), /driver
  (amber gear). Split choreography: monolith fades while 3 cards pop from
  its center outward (STAGGER).
- S1 topics — wires connect camera→planner and planner→driver; topic
  chips ride the wires mid-point: `/image` (cyan), `/cmd_vel` (violet).
  Wire flow=true slow.
- S2 flow — message payloads: small photo-frame glyphs flow camera→planner
  (3 staggered, linear, park+dissolve); cmd arrow glyphs flow planner→
  driver; the driver's wheel glyph rotates (framer rotate Infinity —
  sanctioned? NO — framer is fine in guided; use framer `animate={{ rotate: 360 }}`
  Infinity on the wheel only if it reads; else stepped keyframe nudge).
  Footer: "nodes talk, nobody reaches inside".
- S3 sim — two columns: SIM (grid world card) vs METAL (real rover card);
  the 3-node graph hovers BETWEEN them; nodes hop from the sim column to
  the metal column one-by-one (keyframe x arrays) proving "same code".
  Chip: the sim/metal bridge label.
- S4 tf — mini TF tree: world → base → camera → ball; edges light
  sequentially (pathLength draws); each edge labeled transform chip;
  footer: the shared-language summary.
- Loop rb-ros-loop — three node chips, two Wire2 wires; image dots flow
  one way, cmd dots the other; a wheel GlowNode turns; endless.

### 5.4 rb-actuators — DWG RBT-05 · MOTORS
- S0 convert — command chain: PWM chip "75%" → ESC box → coil ring →
  shaft: a dot rides the chain; the shaft's rotation arcs intensify
  (3 arc segments opacity 0.3→1 staggered) as the dot lands.
- S1 brushed — motor cross-section: commutator drum (6 segments), two
  carbon brushes pressing; sparks = 3 tiny amber lines flickering via
  framer opacity keyframes at staggered delays; WEAR gauge (24/130 filled,
  static). Drum rotates (framer rotate 360×2, linear, 3s).
- S2 brushless — stator ring of 6 coils in 3 phase groups (A/B/C chips at
  group angles); magnet rotor (2 lobes) spins; coils fire in sequence
  (opacity pulses at 1.2s offsets — A then B then C); air-gap DimLine.
- S3 servo — servo box + horn; commanded-angle chip "90°"; horn rotates
  0→90 (framer rotate, EASE, 1.2s); internal feedback arc + sensor dot
  glow; then retarget "45°" and it eases back (stepT selects phase A/B).
- S4 choose — 3 comparison columns: brushed / brushless / servo; each
  header a mini glyph (drum, ring, box+horn) with characteristic motion
  (continuous spin / fast spin / stepped snap); rows: cost, strength,
  precision chips (labels from labels file).
- Loop rb-actuators-loop — three motor mini-glyphs in thirds: brushed
  spins throughout; brushless accelerates then settles (speed arcs breathe);
  servo snaps to an angle, holds, snaps back.

### 5.5 rb-sensors — DWG RBT-06 · SENSOR SUITE
- S0 inside-out — rover center; 4 sensor cards orbit: encoder (wheel,
  cyan), IMU (level bubble, green), camera (eye, violet), lidar (fan,
  amber). Pop order inside→out (encoder first). Spokes wire to the body.
- S1 encoder — big wheel with 12 tick marks rotating; a tick counter Lbl
  increments with stepT (deterministic Math.floor(stepT*24)); ticks feed a
  register box (small squares filling). Badge chip: proprioceptive.
- S2 imu — an IMU board rocking ±12° (framer rotate keyframes); gravity
  arrow stays down (world-fixed) while the board tilts; tilt-angle readout
  follows stepT; gyroscope ring + accelerometer mini-glyph.
- S3 camera — a frame with 6×4 pixel grid; a ball inside; shutter flash
  (white overlay opacity keyframe) then pixels tint toward the ball
  (grid cells near ball fill violet at staggered delays). Eye badge.
- S4 lidar — room outline (2 walls + corner); rover with rotating ray fan;
  3 rays end in dots on walls with distance chips (readouts deterministic);
  fan sweep via rotate keyframes with pause at readings.
- Loop rb-sensors-loop — rover center; four sense pulses around: encoder
  ticks (dots), IMU board tilt, camera flash, lidar fan sweep — quartered.

### 5.6 rb-kinematics — DWG RBT-07 · DOF & FK
- S0 meet — 3-joint arm at rest: base plate + Bearing n=1,2,3 + 2 links +
  gripper; joint/link labels with DimLine callouts; blueprint feel.
- S1 dof — each joint lights in sequence with a rotation-arc glyph; DOF
  counter chip ticks 1→2→3 (stepT gates each count).
- S2 fk — left panel: 3 angle sliders θ1/θ2/θ3 (chips + tick rails); the
  arm's joints rotate to the set angles (framer rotate to targets with
  EASE, staggered); right panel: output chip "(x, y)" updates at the tip
  (deterministic from the drawn pose); arrows: angles IN (left), position
  OUT (right).
- S3 workspace — the arm sweeps through its reach (slow keyframe sway);
  tip leaves a glowing dotted trace (pre-drawn dotted annulus fading in
  with stepT — deterministic, cheaper than path drawing); DimLine radius;
  chip: reach ring label.
- S4 why — industrial 6-joint arm silhouette; 3 position arrows (x/y/z)
  + 3 rotation arcs (roll/pitch/yaw) light in pairs; counter 3→6; verdict
  chip: position + orientation.
- Loop rb-kinematics-loop — 3-joint arm sways slowly (FK chain per engine
  rule 5: nested rotate with shared dur); tip traces glowing arc on the
  reach ring; "DOF 3" chip steady.

### 5.7 rb-ik — DWG RBT-08 · INVERSE KINEMATICS
- S0 flip — FK: θ chips → arm → tip dot (arrows left→right); the arrows
  REVERSE (flip to right→left, violet) and the tip dot becomes a glowing
  TARGET: "give me the target, I compute the joints".
- S1 two — 2-link arm + target dot; TWO ghost poses drawn: elbow-up
  (violet, opacity .8) and elbow-down (cyan, .8) both touching the same
  target; solver chip picks one (the other fades to .15). Base + links via
  ArmGlyph twice with mirrored elbow angle.
- S2 unreachable — reach boundary circle (dashed, ink-3); target slides
  outward past it (keyframe travel); arm stretches to full extension
  pointing at it — never touches (gap bracket + Cross on the target);
  target slides back in → arm reaches it (Check). stepT drives the slide.
- S3 hard — iteration hopscotch: 4 ghost arm poses (very low opacity)
  at progressively better angles + a solver dot hopping pose-to-pose
  (linear keyframes), converging on the solution; chips: "FK: one pass" /
  "IK: iterate".
- S4 everywhere — 3 tiles: drawing pen to line, walking foot to foothold,
  surgical tool to point — each a mini arm + target dot arriving (staggered
  arrivals with Check marks).
- Loop rb-ik-loop — 2-link arm chases a target dot roaming a small circuit;
  elbow flips up/down at waypoints; at the far edge the arm snaps straight
  (unreachable beat) then resumes chasing.

### 5.8 rb-frames — DWG RBT-09 · COORDINATE FRAMES
- S0 frames — one ball (center); 3 axis-triads around it: world (green,
  floor corner), base (ACC, rover), camera (violet, eye); 3 coordinate
  chips each reading DIFFERENT numbers for the same ball; the ball never
  moves.
- S1 transform — edge base→camera: translation arrow (DimLine + arrowhead)
  + rotation arc glyph; a transform chip "R · t"; the ball's two coordinate
  chips connect through the edge (dotted lines).
- S2 tree — TF tree: world → base → camera → ball (vertical chain of
  pills); a query pulse travels ball→world (PhaseDot-style linear keyframes
  in framer) lighting each hop; chips on edges.
- S3 rotate — camera triad rotates 40° (framer rotate keyframes, EASE);
  ball static; camera-frame chip numbers FLICKER to new values (opacity
  swap keyframes on two number labels); world chip stays — "numbers move,
  truth doesn't".
- S4 everywhere — the tree again with ROS badge (tf2 chip); footer: every
  robot speaks transforms (summary chip).
- Loop rb-frames-loop — the ball center; 3 frame chips alternate their
  number readouts (Timed windows); tree branches light one after another.

### 5.9 rb-slam — DWG RBT-10 · SLAM
- S0 puzzle — two interlocked rings labeled map? and pose? (chips on
  ring tops); arrows both directions between them; question badge center.
- S1 fan — corridor: two wall polylines (top/bottom); rover travels
  left→right; lidar fan rotates; wall strokes DRAW progressively behind
  the rover (pathLength keyframed on both walls, timed to rover position);
  dots where rays hit.
- S2 drift — second pass: the map redraws OFFSET (ghost walls at +6px,
  amber, opacity .5); drift badge chip grows (two small bars diverging);
  the rover's path bends (subtle).
- S3 closure — the rover re-enters the corridor start; recognition flash
  (Aura burst at the start node); loop-closure chip; the ghost walls SNAP
  onto the true walls (framer x/y keyframes, EASE, 0.8s); error bars
  collapse to zero; map straightens.
- S4 everywhere — 3 tiles: vacuum (room outline + spark), warehouse
  (aisles), self-driving (blocks); each tile a tiny map thumbnail with a
  route stroke.
- Loop rb-slam-loop — rover patrols a corridor loop; fan paints walls;
  pose drifts a little (rover + map ghost offset breathing); at cycle end
  the loop closes and the map pulls straight (D-010-style erase/redraw).

### 5.10 rb-planning — DWG RBT-11 · PATH PLANNING
- S0 setup — 10×6 grid room; start cell (rover, green), goal cell (flag,
  violet), 3 obstacle blocks (amber panels); chips label start/goal.
- S1 wave — cost wave floods FROM the goal: cells fill in ring order
  (deterministic ring assignment precomputed; cells pop with per-ring
  delays; numbers 1..N appear in a few sample cells); wave bends around
  obstacles (ring computation respects them).
- S2 trace — from start, the path reads downhill: arrows in cells point
  to lower-cost neighbors; the path cells light sequentially toward the
  goal; a rover dot rides the lit path (linear keyframes).
- S3 smooth — the blocky path polyline draws (ink-3 dashed); a spline
  curve overtakes it (green, pathLength draw); rover re-drives on the
  spline; chips: grid path vs smoothed path.
- S4 alternatives — RRT: random tree branches grow from start (8-10
  precomputed branches, pathLength staggered draws, low opacity); one
  branch reaches the goal (glows); chips: tight rooms → grid wave, open
  halls → sampled tree.
- Loop rb-planning-loop — wave floods the mini grid; path reads against
  the current; smoothing curve draws; rover drives it; resets seamlessly
  (12s: flood 0–0.45, trace 0.45–0.7, smooth+drive 0.7–0.95, reset fade).

### 5.11 rb-vision — DWG RBT-12 · COMPUTER VISION
- S0 pixels — a cup silhouette (drawn as a simple mug outline) dissolves
  into a pixel grid (like packets' dissolve: assembled mug fades as grid
  cells fade in with sampled gray fills); "raw numbers" chip.
- S1 edges — brightness gradient cells; the mug's OUTLINE lights as a
  glowing contour (stroke draw pathLength) where brightness jumps; edge
  detector chip; a small gradient legend (dark→light squares).
- S2 features — corner keypoints pop (small violet crosses at handle/
  spout/rim, staggered); second mini-frame slides in; match lines connect
  corresponding features between frames (dotted cyan lines drawing).
- S3 detect — bounding box snaps onto the mug (rect draws + handles);
  label chip "mug · 0.94" + confidence bar filling; low-confidence ghost
  box on a second object fades (keep-searching beat).
- S4 decide — the detection flows to a decision node: mini arm reaches
  and grasps the mug (2-link ArmGlyph arrive + grip close); chain chips:
  see → decide → act.
- Loop rb-vision-loop — frame enters (photo rect slides); pixels; edges
  glow; features match; box snaps; decision arrow fires; frame resets —
  all on the 12s clock in 5 Timed windows.

### 5.12 rb-ai — DWG RBT-13 · AI IN ROBOTICS
- S0 scripted — production line: arm repeats identical pick-place ×3
  (deterministic keyframe loop 3 reps); a box appears OFF-position → the
  arm grabs air (Cross + brittleness chip); opacity 0.4 on the 4th rep.
- S1 rl — sim card: robot dot + target + reward cookies (small circles);
  trial paths: 3 failed ghosts (faded, Cross at ends) then one glowing
  path (green, draw) collecting rewards; policy chip ticks +score.
- S2 sim2real — sim grid world left, real floor right; a skill glyph
  (spring/gesture icon) flies sim→real on a dashed arc; texture chips
  (light/shadow/friction) scatter on the sim card = domain randomization.
- S3 vla — one model card center; image glyph (eye) + language chip
  ("bring the red block" — label from labels file) + motion out (arm
  glyph) — three streams merge into the card with flowing dots.
- S4 today — horizontal timeline 1961→RL→sim2real→VLA with 4 milestone
  nodes (staggered pops); today marker glows; footer: the summary title.
- Loop rb-ai-loop — quarters: scripted arm cycle → RL training dots →
  skill transfer arc → VLA merge; a running progress line beneath.

### 5.13 rb-safety — DWG RBT-14 · SAFETY
- S0 caged — industrial arm (fast, aggressive arcs) inside a hatched
  fence zone (diagonal hatch pattern rect); worker glyph OUTSIDE the
  fence; danger chip on the fence line.
- S1 cobot — same floor, NO fence: cobot arm + worker approaching; as the
  worker's hand nears, the arm's speed arcs SHRINK and it eases to a stop
  (framer scale/opacity on arcs + rotate stopping) — collaborative zone
  chip (green).
- S2 standards — certificate card center: ISO 10218 / TS 15066 chips +
  2025 edition line; stamp glyph; chip: certificate goes to the
  application.
- S3 sss — speed-and-separation: concentric rings around the robot
  (green outer, amber mid, red inner); worker dot approaches on stepT;
  robot speed bar (right panel) drops as each ring is crossed
  (deterministic thresholds); separation readout chip.
- S4 ethics — 3 question chips (jobs / accountability / privacy) around
  a scale glyph; verdict banner: safety is a property of the application.
- Loop rb-safety-loop — split panel: fenced arm full speed (left) vs
  cobot slowing as worker approaches then resuming (right); verdict chip
  under both at cycle end.

## 6 · LABELS MODULE SHAPE (per scene)

```ts
export interface Rb<Cap>Labels {
  title: string;
  s1Hint: string; s2Hint: string; s3Hint: string; s4Hint: string; s5Hint: string;
  /* ...concept-specific keys (nodes, edges, captions, verdicts)... */
}
export const RB_<ID>_SCENE_LABELS: Record<"ar"|"en", Rb<Cap>Labels> = { ar: {...}, en: {...} };
```
AR first (truth), EN mirror. Ground every string in the concept's
content.yaml narration — no invented facts, no filler. Keep strings SHORT
(scene labels, not paragraphs): hints ≤ 70 chars, captions ≤ 40.

## 7 · DELIVERABLES PER CONCEPT

1. `src/components/animations/robotics/rb-<id>-scene.tsx` (guided, framer)
2. `src/components/animations/robotics/rb-<id>-scene-labels.ts`
3. `src/components/animations/ambient/robotics/rb-<id>-loop.tsx` (SMIL 12s)
4. `src/components/animations/ambient/robotics/rb-<id>-loop-texts.ts`
(scene.yaml + adr-lite.md are authored by the orchestrator, NOT agents.)
