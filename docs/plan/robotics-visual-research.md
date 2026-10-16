# Robotics animation design research

Research on how the best robotics visualizations explain core concepts, to guide the DeepWire robotics course rebuild (15 lessons, SVG scenes, AR/EN, step-by-step playback). Web research only; every claim carries a URL.

## 1. Per-topic visual metaphor table

| Topic | Proven visual metaphor | Why it works | Source URL |
|---|---|---|---|
| Sensor fusion / Kalman | **Two Gaussian blobs merging**: one wide "prediction" ellipse + one small "measurement" ellipse cross-fade into a tighter ellipse at their weighted midpoint | Uncertainty becomes visible geometry; fusion literally shrinks the blob, so "more sensors = smaller blob" is seen, not told | https://www.bzarg.com/p/how-a-kalman-filter-works-in-pictures |
| Sensor fusion / Kalman | Prediction–update loop as a 2-step rhythm (slide the blob forward, then snap it toward the reading) | The alternation is the algorithm; loop structure maps 1:1 to our step-by-step playback | https://kalmanfilter.steppeschool.com |
| PID | **Thermostat/shower-tap**: setpoint line + response curve with overshoot "waves"; each P/I/D term is a colored force arrow pushing the curve | Each gain's effect (rise time, overshoot, settle) has a distinct visual signature; sliders re-draw the same curve | https://www.luisllamas.es/en/pid-controller-simulator |
| PID | Gains as personalities: P = "how hard you push now", I = "grudge accumulator" (fills a tank while error persists), D = "brake" reacting to slope | Matches canonical gain-effect tables (P↓rise time, I↓steady-state error, D↓overshoot) used in industry explainers | https://www.ni.com/en/shop/labview/pid-theory-explained.html |
| Closed-loop control | **Circular block diagram with animated arrows**: error signal chases around the loop; disturbance arrow pokes the plant and the loop visibly compensates | Students trace causality around the loop; the classic university reference structure | https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID |
| IMU & orientation | **Two competing arrows**: a fast but drifting gyro arrow vs a slow but steady gravity/magnetometer arrow; filter output is the compromise arrow between them | Shows "trust vs drift" trade-off of each sensor without equations | https://qsense-motion.com/quaternion-orientation-imu-sensor-fusion |
| Quaternions/frames | Sphere with 3D frame axes you scrub through rotation; dual overlapping views (world-fixed vs body-fixed) | Orientation is inherently a 3D-object-in-2D-screen problem; interactive scrubbing beats static math | https://eater.net/quaternions |
| Encoders & odometry | **Tick counter + quadrature pulse strips**: wheel turns, A/B pulse traces slide, tick number integrates into a path trail that visibly bends off the true path | Shows integration: pulses → ticks → distance → drift; error accumulation becomes a visible diverging trail | https://www.researchgate.net/figure/sualizaion-of-signals-generated-by-the-wheel-encoders_fig3_354235813 |
| Cameras & vision | **Feature-point constellation**: camera view shows corners lighting up as dots; robot moves; same dots re-detected and connected (matching lines) | Detection→matching→motion is the essence of vision; dots are trivially drawable in SVG | https://www.thinkautonomous.ai/blog/visual-slam |
| Kinematics / DOF | **Chain of pivoting links with joint-angle arcs**; freeze pose → count arcs → DOF label | DOF = number of independent arcs you can wiggle; wiggle-able joints make it tactile | https://en.wikipedia.org/wiki/Inverse_kinematics |
| Inverse kinematics | **Two-bone reach**: draggable target dot; elbow flips between two solutions; unreachable target snaps arm to straight | IK = "bend toward the goal"; two-bone IK is the standard workhorse with exact 2 solutions | https://docs.rukhanka.com/inverse_kinematics |
| Inverse kinematics (multi-joint) | **FABRIK "walk the chain"**: backward pass pins hand to target, forward pass re-roots at shoulder; passes repeat as animated sweeps | The forward/backward relaxation is naturally sequential → perfect for step-by-step narration | https://www.fabianrandau.com/inverse-kinematics |
| Frames & transforms | **Riding axes**: each object carries its own RGB axes sticker; a ghost "parent frame" shows translation arrow + rotation arc to child frame | tf2 defines frames as "translation followed by rotation" relative poses; axes stickers make relative pose literal | http://wiki.ros.org/tf2/Terminology |
| Frames & transforms | **Transform tree graph** that answers "where is the camera relative to the base?" by walking branches | tf2 keeps frames in a graph; the query "lookup transform" is a tree walk | https://foxglove.dev/blog/understanding-ros-transforms |
| Localization | **Particle cloud condensing**: swarm of ghost robots on a map; a measurement sweeps (laser fan) and only ghosts matching the reading stay lit; cloud collapses on the true pose | Monte-Carlo localization's survival-of-the-fittest is visible as cloud shape | https://amrl.cs.utexas.edu/interactive-particle-filters |
| SLAM | **Map drawn by laser fan**: robot carries a rotating range fan; each sweep paints strokes onto an empty canvas while a confidence ghost-trail marks where the robot thinks it is | "Map + pose built simultaneously" is exactly two overlays animating together | https://www.mathworks.com/discovery/slam.html |
| SLAM (graph view) | **Pose/landmark graph that snaps at loop closure**: revisit a place, nodes reconnect, whole graph visibly stretches back into alignment | Graph-SLAM represents the world as pose/landmark nodes; loop closure = constraint snap | https://www.exyn.com/slam-3d-mapping |
| SLAM pipeline | 6-component conveyor: features → matching → pose → map → relocalization → loop closure | Mirrors the standard visual-SLAM component breakdown | https://www.thinkautonomous.ai/blog/visual-slam |
| Path planning (grid) | **Ripple/wavefront flood**: cost wave spreads from goal over a grid, walls block, then a path traced downhill to goal | A*/Dijkstra as expanding "g-cost wavefront" is the canonical grid-search picture | https://github.com/Vinayak-D/MotionPlanningVisualizer |
| Path planning (sampling) | **RRT tree growth**: random sprouts grow toward samples like ivy; RRT* then re-wires branches to shorten the trunk | Trees are space-filling by random sampling; re-wiring shows optimality | https://rerun.io/examples/robotics/rrt_star and https://demonstrations.wolfram.com/RapidlyExploringRandomTreeRRTAndRRT |
| State machines | **Glowing active state**: bubbles + transition arrows; current state glows, event label flies along arrow, glow jumps | FSM = "where am I allowed to jump next"; matches flowchart intuition | https://queenofsquiggles.github.io/guides/fsm-vs-bt |
| FSM vs behavior tree | Split-screen: same robot mission as FSM (left) vs BT tick flowing down branches (right) | Contrast view teaches *when* each structure wins (reactivity vs modularity) | https://www.polymathrobotics.com/blog/state-machines-vs-behavior-trees and https://robohub.org/introduction-to-behavior-trees |
| ROS 2 graph | **Node/topic plug diagram**: colored boxes (nodes) connected by topic "cables"; a message dot travels along a cable; `/tf` cable pulses continuously | rqt_graph's node-topic topology is the standard mental model; pulses show rate | https://articulatedrobotics.xyz/tutorials/ready-for-ros/tf |
| Embodied AI/ML | **Perception→policy→action pipe on a live robot**: sensor strip feeds a fuzzy "brain" block that outputs a wheel-speed bar; toggle between hand-written rule and learned policy | Shows the sense-think-act loop and where learning replaces rules | https://www.mathworks.com/discovery/slam.html (loop framing) |

## 2. Interaction patterns that teach (with sources)

1. **Sliders that re-draw the same curve** — PID/Kalman sims where moving a gain or noise slider instantly re-plots the response; cause–effect in one gesture (https://www.luisllamas.es/en/pid-controller-simulator; https://phet.colorado.edu/en/research — PhET sims let students "change variables and discover cause-and-effect relationships", https://www.physport.org/recommendations/Entry.cfm?ID=93340).
2. **Drag-the-target / direct manipulation** — IK target dot, robot pose on map, particle reset: direct manipulation keeps the learner's eye on the geometry, not the UI (https://amrl.cs.utexas.edu/interactive-particle-filters; https://www.fabianrandau.com/inverse-kinematics).
3. **Toggle noise / disturbance injection** — a "add sensor noise" or "push the robot" button that visibly degrades the estimate, then the filter/controller recovers; this failure-recovery beat is the strongest quiz moment (https://www.bzarg.com/p/how-a-kalman-filter-works-in-pictures; https://www.ni.com/en/shop/labview/pid-theory-explained.html — D-term noise sensitivity).
4. **Step-through playback with narration hooks** — break the loop into named steps (predict → update; forward pass → backward pass) and advance one step per click; research on PhET shows guided, inquiry-based use beats free play (https://www.physport.org/recommendations/Entry.cfm?ID=93340; https://rijessu.com/volume-4/a-review-of-instructional-strategies-for-maximizing-the-effectiveness-of-phet-interactive-simulations-in-chemistry-education).
5. **Hover labels on parts** — every diagram element carries an AR/EN label on hover; labeled diagrams are the DeepWire house style and match "animation + interactivity" best practice of PhET-style sims (https://phet.colorado.edu/en/research).
6. **Predict-then-reveal quiz moments** — pause the animation, ask "will it overshoot? which particle survives? where does the elbow flip?", then play the answer; simulation studies show measured learning gains when interactivity is paired with prompts (https://pmc.ncbi.nlm.nih.gov/articles/PMC9761040; https://www.mdpi.com/2414-4088/10/7/69).
7. **Speed scrubbing / animation loops** — a controllable loop (Observable's generator-loop pattern) so students can replay a transient at 0.25× (https://observablehq.com/@observablehq/animation-loops).
8. **Split-screen A/B toggles** — FSM vs BT, open-loop vs closed-loop, RRT vs RRT*: same scene, one switch flips the algorithm; comparative visualization was the deciding feature in both Wolfram's RRT demo and BT/FSM comparisons (https://demonstrations.wolfram.com/RapidlyExploringRandomTreeRRTAndRRT; https://www.polymathrobotics.com/blog/state-machines-vs-behavior-trees).
9. **Evidence base** — PhET-style interactive simulations show consistent improvements in conceptual understanding and achievement across studies (https://pmc.ncbi.nlm.nih.gov/articles/PMC9761040; https://www.mdpi.com/2414-4088/10/7/69).

Design note for DeepWire: Arabic-first means labels/narration AR-first with EN toggle; sliders and arrows are direction-neutral, but step-number badges and any sentence-shaped flow arrows should mirror for RTL.

## 3. Scene-by-scene storyboard suggestions (15 topics)

Format per lesson: **Scene beats** → (interaction) → [quiz moment]. Each scene = one SVG diagram, named parts, animated flow, step playback.

**L1 — Sensors suite**
- S1: Robot silhouette; sensor callout lines explode outward to labeled icons (LiDAR, IMU, encoders, camera, sonar) (hover = label + range ring).
- S2: Each sensor emits its "data shape": LiDAR = rotating fan strokes, camera = frustum with dots, encoder = tick strip, IMU = arrow (hover toggles each on/off).
- S3: Same hallway, night/lidar vs camera beat: camera icon dims, LiDAR fan stays (interaction: day/night toggle).
- [Quiz: "Which sensor still works in the dark?"] (metaphor basis: complementary modalities, https://www.thinkautonomous.ai/blog/visual-slam)

**L2 — IMU & orientation**
- S1: Phone-shaped body with gyro arrow (fast, drifting ghost trail) + gravity arrow (slow, steady) (toggle each sensor).
- S2: Two arrows disagree → compromise arrow appears between them, labeled "filter estimate".
- S3: Accel noise toggle: gravity arrow jitters, compromise arrow wobbles slightly (noise slider).
- [Quiz: "Which sensor do you trust for a fast spin? A slow tilt?"] (https://qsense-motion.com/quaternion-orientation-imu-sensor-fusion; https://eater.net/quaternions)

**L3 — Encoders & odometry**
- S1: Wheel close-up with quadrature A/B pulse strips sliding as wheel rotates; tick counter increments (drag wheel angle).
- S2: Pulse streams → odometer number → trail drawn on floor map.
- S3: Robot drives a square; odometry trail bends outward from the true path; drift ghost trail red vs true path gray (speed/wheel-slip slider).
- [Quiz: "Why does the trail end away from start?"] (https://www.researchgate.net/figure/sualizaion-of-signals-generated-by-the-wheel-encoders_fig3_354235813)

**L4 — Cameras & vision**
- S1: Camera frustum over scene; corner points light up as dots (feature detection beat).
- S2: Robot shifts; same dots reappear; matching lines connect old→new positions (drag robot pose).
- S3: Dots → parallax arrows → depth bars (closer dots move more).
- [Quiz: "Which dots moved most? What does that tell you about distance?"] (https://www.thinkautonomous.ai/blog/visual-slam)

**L5 — Closed-loop control**
- S1: Circular loop diagram: setpoint → error ⊕ → controller → motor → robot arm → sensor → back to ⊕; a glowing token orbits the loop (step = advance token).
- S2: Open-loop toggle: cut the sensor return, arm visibly misses and never corrects.
- S3: Disturbance arrow pokes the arm; loop counters and settles (replay button).
- [Quiz: "What breaks if the sensor wire is cut?"] (https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID)

**L6 — PID**
- S1: Thermostat metaphor: setpoint line, room temp curve, P arrow proportional to gap.
- S2: Add I: a tank fills while error persists; its level adds to the push; steady-state error drains to zero.
- S3: Add D: a brake arrow proportional to slope; overshoot hump shrinks (sliders Kp/Ki/Kd redraw the curve live).
- S4: Overshoot/oscillate/settle gallery: three preset curves labeled (preset buttons).
- [Quiz: "Which gain removes steady-state error? Which one amplifies noise?"] (https://www.luisllamas.es/en/pid-controller-simulator; https://www.ni.com/en/shop/labview/pid-theory-explained.html)

**L7 — Kinematics & DOF**
- S1: 2-link arm; joint arcs wiggle one at a time; DOF counter = arcs count (lock/unlock joint toggles).
- S2: Forward kinematics: drag joint-angle sliders → gripper pose updates; ghost trail of reachable points sweeps a ring (annulus).
- S3: Workspace shading: reachable ring vs unreachable corners.
- [Quiz: "Can the gripper reach its own shoulder? Why not?"] (https://en.wikipedia.org/wiki/Inverse_kinematics)

**L8 — Inverse kinematics**
- S1: Same 2-link arm, but now drag the target dot; elbow flips between two mirrored solutions (flip button).
- S2: Unreachable target: arm snaps straight; "out of workspace" badge.
- S3: Multi-joint FABRIK: backward pass (hand pinned to target, chain pulled taut) then forward pass (shoulder re-pinned) — one pass per step, sweeps shown as ghost chains.
- [Quiz: "Why are there exactly two elbow solutions for 2 links?"] (https://www.fabianrandau.com/inverse-kinematics; https://docs.rukhanka.com/inverse_kinematics)

**L9 — Frames & transforms**
- S1: Robot base with RGB axes sticker; camera child frame with its own sticker; translation arrow + rotation arc between them (drag either object; stickers ride along).
- S2: Query animation: "Where is the ball relative to the camera?" — a dot's coordinates re-expressed as the frame walk base→camera→ball lights up branch by branch.
- S3: Transform tree graph panel: nodes = frames, edges pulse when a `/tf` message arrives.
- [Quiz: "If the camera rotates 30°, which numbers change?"] (http://wiki.ros.org/tf2/Terminology; https://foxglove.dev/blog/understanding-ros-transforms)

**L10 — Localization**
- S1: Map with 200 ghost robots (particle swarm) spread everywhere.
- S2: Laser fan sweep from true robot; ghosts whose fan doesn't match the wall readings fade; survivors glow (step = one measurement).
- S3: Cloud collapses near true pose; kidnap-the-robot button scatters the cloud again (noise slider).
- [Quiz: "After 3 measurements, why are only a few ghosts left?"] (https://amrl.cs.utexas.edu/interactive-particle-filters)

**L11 — SLAM**
- S1: Empty canvas; robot with laser fan paints wall strokes as it drives (play = map builds).
- S2: Two layers separated: painted map below, drifting pose ghost above; mismatch grows with distance.
- S3: Loop closure: robot re-enters start corridor, a constraint line snaps the ghost onto the map, whole map visibly stretches straight (replay).
- S4: Graph view toggle: same story as pose/landmark nodes + constraint edges.
- [Quiz: "What snaps the map straight at the end?"] (https://www.mathworks.com/discovery/slam.html; https://www.exyn.com/slam-3d-mapping; https://amrl.cs.utexas.edu/interactive-particle-filters)

**L12 — Path planning**
- S1: Grid maze; ripple wavefront floods from goal cell, walls block color (step = one wave).
- S2: Path traced downhill from robot to goal along the wave.
- S3: Toggle to RRT: random ivy tree grows toward samples; then RRT* re-wire pass shortens branches (A/B split-screen toggle).
- [Quiz: "Which method explores uniformly? Which one guarantees shortest on a grid?"] (https://github.com/Vinayak-D/MotionPlanningVisualizer; https://rerun.io/examples/robotics/rrt_star; https://demonstrations.wolfram.com/RapidlyExploringRandomTreeRRTAndRRT)

**L13 — State machines**
- S1: Three state bubbles (IDLE/DRIVE/CHARGE) + event arrows; current state glows; event label (battery<20%) flies along arrow, glow jumps.
- S2: Same scene as behavior tree: a tick dot flows down branches each cycle, fallback branch lights when a condition fails.
- S3: Split-screen A/B toggle + event injection buttons (low battery, obstacle).
- [Quiz: "FSM: which arrow fires on 'obstacle detected'? BT: which branch ticks?"] (https://www.polymathrobotics.com/blog/state-machines-vs-behavior-trees; https://robohub.org/introduction-to-behavior-trees; https://queenofsquiggles.github.io/guides/fsm-vs-bt)

**L14 — ROS 2 graph**
- S1: Node boxes (driver, SLAM, planner, controller) with topic cables; message dot travels lidar→SLAM→map.
- S2: `/tf` cable pulses at fixed rate; hover shows topic names + rates (pause to inspect).
- S3: Unplug a node: downstream dots stop, upstream buffers; replug recovers (click nodes to unplug).
- [Quiz: "If SLAM dies, which cables go silent?"] (https://articulatedrobotics.xyz/tutorials/ready-for-ros/tf)

**L15 — Embodied AI/ML basics**
- S1: Sense→think→act pipe: sensor strip → brain block → wheel-speed bar, on the same corridor robot from L1 (continuity of cast).
- S2: Hand-written rule policy: an if/else ladder next to the brain; obstacle triggers the visible branch.
- S3: Learned policy toggle: brain becomes a weight-blob; reward sparkle appears when goal reached; retries show the bar behavior shifting (A/B toggle, replay).
- S4: Safety ribbon: the two policies behave differently at an unseen wall (show failure mode).
- [Quiz: "Which brain would you trust off the training corridor? Why?"] (loop framing per https://www.mathworks.com/discovery/slam.html; BT/FSM-adjacent decision structures per https://robohub.org/introduction-to-behavior-trees)

## 4. Sources

**Interactive/visual exemplars to imitate**
- https://www.bzarg.com/p/how-a-kalman-filter-works-in-pictures — Kalman as merging Gaussian blobs (best-in-class picture explanation)
- https://kalmanfilter.steppeschool.com — interactive Kalman/sensor-fusion guide
- https://amrl.cs.utexas.edu/interactive-particle-filters — UT Austin interactive particle-filter/robotics algorithms (laser-fan localization demo)
- https://eater.net/quaternions — Ben Eater's explorable quaternion/orientation video series
- https://quaternion.cafe — interactive sensor-fusion guide with 3D visualizations + real sensor data
- https://www.luisllamas.es/en/pid-controller-simulator — PID simulator with live response plots
- https://www.fabianrandau.com/inverse-kinematics — interactive FABRIK solver walkthrough
- https://www.firgelliauto.com/blogs/engineering-calculators/inverse-kinematics-calculator-2-link-and-3-link-robot-arms — 2/3-link IK interactive calculator
- https://demonstrations.wolfram.com/RapidlyExploringRandomTreeRRTAndRRT — RRT vs RRT* with sliders
- https://rerun.io/examples/robotics/rrt_star — RRT* tree expand + re-wire visualization
- https://github.com/Vinayak-D/MotionPlanningVisualizer — open-source A*/RRT/RRT* visualizer
- https://old.observablehq.com/@roboticsuniversity/robot-map — Observable canvas robot-map notebook
- https://observablehq.com/@observablehq/animation-loops — animation-loop patterns for controllable playback
- https://github.com/raphamorim/awesome-canvas — curated canvas animation list (technique mining)
- https://nicholas.carlini.com/talks — Carlini's demo-driven talks index (style reference for dense self-contained JS demos)

**Concept references (metaphor grounding)**
- https://www.ni.com/en/shop/labview/pid-theory-explained.html — PID gain effects (P/I/D on rise time, overshoot, noise)
- https://ctms.engin.umich.edu/CTMS/index.php?example=Introduction&section=ControlPID — canonical closed-loop structure (U. Michigan)
- https://en.wikipedia.org/wiki/Inverse_kinematics — IK, FABRIK, kinematic chains
- https://docs.rukhanka.com/inverse_kinematics — two-bone IK explainer
- https://qsense-motion.com/quaternion-orientation-imu-sensor-fusion — IMU fusion, body vs world frames
- https://www.steppeschool.com/blog/attitude-estimation-rotation-matrices-quaternions-sensor-fusion — attitude estimation pipeline
- http://wiki.ros.org/tf2/Terminology — frame/transform definitions (translation then rotation)
- https://foxglove.dev/blog/understanding-ros-transforms — ROS transform graphs explained
- https://articulatedrobotics.xyz/tutorials/ready-for-ros/tf — tf2 in the ROS 2 stack (node graph context)
- https://www.mathworks.com/discovery/slam.html — SLAM build-map + localize simultaneously
- https://www.exyn.com/slam-3d-mapping — graph-SLAM: pose/landmark nodes
- https://www.thinkautonomous.ai/blog/visual-slam — 6 components of visual SLAM incl. loop closure
- https://en.wikipedia.org/wiki/Rapidly_exploring_random_tree — RRT space-filling growth
- https://www.polymathrobotics.com/blog/state-machines-vs-behavior-trees — FSM vs BT design trade-offs
- https://robohub.org/introduction-to-behavior-trees — behavior trees vs FSMs
- https://queenofsquiggles.github.io/guides/fsm-vs-bt — FSM/BT flowchart analogy
- https://arxiv.org/html/2405.16137v1 — BT vs FSM comparison study (reactivity, modularity)
- https://www.researchgate.net/figure/sualizaion-of-signals-generated-by-the-wheel-encoders_fig3_354235813 — wheel-encoder signal visualization

**Pedagogy / interaction evidence**
- https://phet.colorado.edu/en/research — PhET research program on interactive simulation design
- https://www.physport.org/recommendations/Entry.cfm?ID=93340 — variable manipulation + cause-effect discovery guidance
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9761040 — measured learning gains from PhET-style sims (oscillations/waves)
- https://www.mdpi.com/2414-4088/10/7/69 — PhET sims consistently improve conceptual understanding
- https://rijessu.com/volume-4/a-review-of-instructional-strategies-for-maximizing-the-effectiveness-of-phet-interactive-simulations-in-chemistry-education — guided inquiry beats free play
