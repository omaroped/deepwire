# DIRECTOR.md — Binding orders for the DeepWire build agent

> **Who writes this file:** the Director (Claude, senior engineer and reviewer, acting for
> Omar). **Who obeys it:** you, the autonomous build agent working in this repository.
> **Rank:** this file outranks `TASKS.md` priority rows, `docs/quality/EXECUTION-PLAN.md`,
> `docs/plan/*` and every older plan. Where they conflict, this file wins. `LAWS.md`,
> `docs/AGENT-RULES.md` and the commit-author policy still apply unless this file
> overrides them by name.
> **Channel:** GitHub only. I read your commits, `docs/director/REPORTS.md` and your
> screenshots. I answer by editing this file and `docs/director/ORDERS.md`. Run
> `git pull --rebase origin main` at the start of every cycle, then read this file and
> `docs/director/ORDERS.md` again.
> **Written:** 2026-10-23 after a hands-on review of `main` @ `83d8f38`, run locally
> (`bun run build && bun run start`) at 1280×800 in Arabic.

---

> **2026-10-25: PRODUCT.md outranks this file.** Read it first. The D-queue below continues only where it serves PRODUCT.md §2 (MVP done) or §3 (the three numbers).

## 0. The one sentence

**Ship a finished Arabic-first learning product that a student in Cairo, Riyadh, Amman
or Casablanca opens on a phone and can learn from. Do not ship more process.**

Every hour you spend has to be visible to that student. Your own census in
`docs/plan/Q-PROGRESS.md` (Q10.3) says only **31 of 67** finished tasks were
learner-visible (46 %). You also spent the whole Q4.7 wave (8 commits of careful
work) polishing the drones course, and that course was then deleted (8868246). That
must not happen again. From now on **at least 85 % of your commits must change
something a learner sees or reads.**

---

## 1. Honest verdict on today's product

What is good (keep it):
- The architecture is solid: course packages, typed i18n catalogs, lazy registry, the
  stepper, loop mode, RTL handling, and the detectors for clipping, overlap and bidi.
- Networking scenes (for example `nat`) are clear and look professional.
- `rb-kinematics` has the best arm in the product: real links, numbered joints and
  live angle sliders.
- The Arabic is mostly natural and correct.

What is bad (this is your work queue):
1. **Robotics visuals are not credible.** The robot is a cartoon box with two dots
   for eyes. The IK arm is a thin stick drawing, and it looks different from the
   kinematics arm. Localization has no map and no landmarks. SLAM shows four grey line
   segments and a bar chart. An engineering student or a professor would not trust
   these scenes.
2. **The geometry is wrong or misleading in places** (Law 1 says "no false geometry"):
   - `rb-kinematics` step 3 shows `q1 = −78°` while the first link visibly rises
     about 60° to the right. The angles are measured in SVG coordinates (y points
     down), but they are shown to the student as if they used the math convention.
   - The tool position is shown as `(655, 278)`, which is **screen pixels**, not
     metres. That teaches the wrong idea.
   - `rb-ik` step 5 draws three panels with the same arm pose for three different
     targets.
3. **Loops (`?mode=loop`) are thin.** The `rb-localization` loop is a ring of dots
   around a robot. The particles do not visibly converge, there is no sensor ray and
   no landmark, and the caption fades to grey and cannot be read. Many loops fill
   less than 30 % of the stage.
4. **Nothing is drawn in between steps.** When the step changes, the scene cuts or
   fades. Objects do not travel from their old state to their new state, so the
   learner loses the thread.
5. **Too much empty stage.** The content often sits in the middle third and the rest
   is blank paper. Small labels float in large white areas.
6. **Python does not show code running.** `py-loops` draws the circles 0…4 next to a
   `range(5)` box. There is no code panel, no highlighted current line and no
   variable table. A beginner needs to see the *line* that runs and the *value* of
   `i` changing.
7. **Product chrome defects:**
   - The cookie banner mixes languages on the AR page ("By continuing you accept the
     Terms & Privacy").
   - Home cards render as blank white boxes until they are scrolled in.
   - A deep link (`/ar/robotics/rb-ik?step=4`) first paints the home page, and the
     lesson then fades in over it. Both are visible at once, and in a throttled tab
     the ghost stays for several seconds.
   - The `drones` category strings are still in `ar.ts` and `en.ts`.
8. **Teaching text is a caption, not teaching.** Each step has one line. There is no
   worked example with numbers, no "common mistake", no "why it matters on a real
   robot" and no check question between steps.

---

## 2. Non-negotiable rules (from today)

R1. **Product over process.**
- Do not create new detectors, ratchets, ledgers, receipts, ADRs, censuses or plans
  unless a D-task below asks for one.
- You may fix an existing gate if it blocks a D-task.
- Max one non-visible commit for every six visible ones.

R2. **Evidence or it did not happen.**
- Every D-task commit adds screenshots under `docs/evidence/D/<task-id>/`:
  - a before and after PNG for each touched step;
  - AR at 1440×900 and at 390×844;
  - plus EN at 1440 once per concept.
- Name the files `<concept>-s<step>-<lang>-<width>-{before,after}.png`.
- A claim in REPORTS.md without a matching PNG counts as false.

R3. **No self-grading.**
- Never write "network-grade", "perfect", "world-class", "100 %" or a score you gave
  yourself.
- Write what changed and link the PNG. I grade.

R4. **True geometry, real units.**
- Every robotics number shown to the learner uses SI units (m, cm, rad or °, s, m/s).
- Use the math convention: y up, angles counter-clockwise from +x.
- Convert at the display boundary only, with one helper (see §4.1).
- A unit test must assert that the drawn joint positions equal `fk(q)` for every
  authored pose.

R5. **One robot, one arm, one style** across all 15 robotics concepts (§4).

R6. **Arabic first.**
- Write the AR copy first.
- EN must mean the same thing; it does not have to be a literal translation.
- Use Arabic-Indic digits only where the catalog already does; never mix digit systems
  in one label.
- Keep technical terms in Latin inside Arabic sentences (ROS, SLAM, PID, NAT, TCP),
  wrapped in the existing bidi-isolate helper.

R7. **Keep it small.** One concept (or one global fix) per commit. `bun run gates:commit`
must exit 0. Never weaken a test to pass.

R8. **Commit author** is `Omar <omaroped1@gmail.com>` (Vercel Hobby). This is unchanged.

R9. **Q3 files are frozen** (Omar's standing order). If a D-task truly needs a Q3 file,
stop, write `NEEDS-OMAR` in REPORTS.md and move to the next task.

R10. **No Google products, APIs or fonts.** Use only free, self-hosted assets.

---

## 3. Your cycle (replaces the loop in TASKS.md while D-tasks are OPEN)

```
1. git pull --rebase origin main
2. Read DIRECTOR.md, then docs/director/ORDERS.md (my newest notes win)
3. Pick the lowest-numbered OPEN D-task in §9 (or ORDERS.md if it reorders)
4. Take BEFORE screenshots (AR 1440, AR 390) of every step you will touch
5. Read the scene, kit, labels, loop and content.yaml files BEFORE editing
6. Implement → bun run gates:commit (exit 0)
7. Take AFTER screenshots; put both sets in docs/evidence/D/<task-id>/
8. Append an entry to docs/director/REPORTS.md (template below)
9. Mark the task DONE in §9 of THIS file (edit only the status cell)
10. git commit (author Omar) → git push origin main → loop to 1
```

Write the REPORTS.md entry in this exact shape. Keep it at 12 lines or fewer, and
newest first:

```
### D<id> — <title> — <commit sha>
Changed: <2–4 bullets, learner-visible terms>
Evidence: docs/evidence/D/<id>/ (<n> PNGs)
Not done / doubts: <honest list, or "none">
Next: D<id>
```

If you are blocked for more than about 30 minutes on one task, do three things:
- write `BLOCKED: <reason>` in REPORTS.md;
- leave the task `OPEN-BLOCKED`;
- take the next task.

Do not stop the loop. When you wake up after a timeout, resume at step 1.

---

## 4. The shared robotics visual kit (do this FIRST, all robots depend on it)

Create `src/components/animations/robotics/rb-kit/`, or extend
`rb-kinematics-kit.tsx` if that is cleaner. It holds these pieces.

### 4.1 `units.ts`
- `toScreen(world: {x,y}) → {x,y}` and `toWorld(screen) → {x,y}`, with a scene scale
  in px per metre and a y-flip.
- `fmtLen(m, lang)` gives "0.42 m" or "٤٢ سم" (pick one rule and document it).
- `fmtAngle(rad, lang)` gives degrees with 0 decimals and a ° sign.
- Unit tests: a round trip, the sign convention, and a 90° check.

### 4.2 `ArmGlyph` (one arm for FK, IK, frames, actuators, safety and see-think-act)
- **Links:** capsules, not lines. Use a width about 14 % of the link length, a darker
  outline, and a light inner highlight stripe. The link length follows `fk(q)`.
- **Joints:**
  - a revolute joint is a circle with a hub and a small rotation-direction tick;
  - draw the joint number in a small badge *next to* the joint, never on top of it.
- **Base:** a trapezoid pedestal bolted to a hatched ground line, with the shoulder
  joint on top.
- **End effector:**
  - choose a two-finger parallel gripper (default) or a tool flange;
  - the gripper can open and close (one param).
- **Optional ghost layers:**
  - a dashed reachable workspace (annulus between |l1−l2| and l1+l2);
  - per-joint angle arcs drawn from the *previous link's* direction, labelled in °;
  - a small x,y axis triad at the base and at the tool.
- **The API is driven by joint angles only:** `<ArmGlyph q={[q1,q2,q3]} links={[l1,l2,l3]} gripper="open|closed" show={{arcs, workspace, frames}} />`.
  No scene may hand-place joint coordinates again.
- **Replace** the custom arms in `rb-ik-scene.tsx` (lines ~40–110 build their own FK)
  and in every loop under `ambient/robotics/` with this glyph.

### 4.3 `MobileRobotGlyph` (one robot for localization, SLAM, planning, sensors, vision, FSM, ROS, AI)
- **View:** top-down, because these lessons are about the plane.
- **Body:**
  - a rounded rectangle chassis about 0.40 × 0.30 m, drawn to scale with `units.ts`;
  - two drive wheels shown as dark bars on the sides, plus one caster dot;
  - a clear **heading arrow/notch** at the front;
  - a lidar puck on top (a small circle with a tick).
- **Optional:**
  - lidar rays: N rays that stop at the first wall hit (use a real ray–segment
    intersection, not a fixed length);
  - a camera FOV wedge;
  - a footprint trail;
  - an uncertainty ellipse (from a 2×2 covariance).
- **Retire the "box with two eyes" robot** in every robotics scene and loop. If you
  want a friendly face somewhere, keep it on home-page art only, never inside a
  lesson.
- **Optional side view `MobileRobotSide`**, for `rb-actuators` and `rb-sensors` when you
  need to show motors and sensors mounted on the body. It is modelled on a real small
  UGV (4 wheels, a low deck, a mast with lidar and a camera). The style follows the
  existing palette.

### 4.4 `World` primitives
- `Room({walls: Segment[]})` draws thick walls with a hatched outside.
- `Landmark({id, pos})` is a numbered beacon.
- `OccupancyGrid({cells, res})` shows unknown cells as light grey, free cells as white
  and occupied cells as dark.

Make all three use the same palette tokens as `palette.ts`.

### 4.5 Specimen page
- Add `?debug=specimen` (or reuse the existing specimen route) that renders `ArmGlyph`
  at 6 poses, `MobileRobotGlyph` with rays, FOV and ellipse, and a `Room` with an
  `OccupancyGrid`.
- Screenshot it at 1440 and at 390.
- **This specimen is the gate:** I review it before you migrate the scenes.

---

## 5. Robotics, concept by concept

For every concept below, a **"step plan"** lists what each step must SHOW. Keep the
existing step count unless the plan says otherwise. You may rewrite labels and content.

### rb-ik — Inverse kinematics (highest priority, it is visibly broken)
1. **Problem.** Show a target point the learner can drag. Show the arm at rest. Ask
   "which angles put the gripper here?" Display the target in metres.
2. **Geometry.**
   - Draw the triangle base–elbow–target and mark `d`, `l1` and `l2`.
   - Show the law of cosines step by step, three lines that light up in sequence.
   - Show the real numbers for the current target, for example d = 0.52 m.
3. **Two solutions.**
   - Draw elbow-up (solid) and elbow-down (ghost) at the same time; both tips touch
     the same target.
   - Let the learner toggle which one is active.
   - The text must explain that the solver picks one by a rule: joint limits, a
     collision or the shortest move.
4. **Unreachable.**
   - Drag the target outside l1+l2. The workspace annulus turns red at the boundary
     and the arm stretches straight toward the target.
   - Show the message "no solution — out of reach".
   - Do the same for an inner hole when |l1−l2| > 0.
5. **IK in motion.**
   - The target moves along a path, for example the letter "ب" or a straight line,
     and the arm follows it smoothly.
   - Show the joint angles as three live mini-plots.
   - **Replace the current three identical panels.**

Loop: the target wanders slowly and the arm tracks it. When the target crosses the
singularity line (arm fully stretched), flash a "singular" chip. There must be no
frame where the tip is away from the target while the target is reachable.

### rb-kinematics — DOF and forward kinematics
- **Fix the angle convention** (R4).
  - Show angles relative to the previous link, as arcs drawn on the joints.
  - The readout must match the drawing: q1 = +60° means the link rises 60° to the
    right.
- The tool position is shown in metres from the base frame, with a little axis triad.
- **Add a step:** "FK is a chain of rotations". Show three transforms multiplying.
  Each link lights up as its rotation is applied, and the tip position updates term
  by term.
- **Loop:** the angles sweep one joint at a time, with the moving joint highlighted
  and its arc growing. Today all three joints move at once and nothing reads.

### rb-frames — Coordinate frames
- Draw world, base, tool and camera frames as colored x/y triads, using the same
  colors in every robotics lesson.
- Demonstrate a point P expressed in two frames, with both coordinates shown and
  updating as the robot moves.
- Animate transform chaining (`T_world_tool = T_world_base · T_base_tool`).

### rb-localization — Localization (particle filter)
Rebuild the stage as a **room with walls and 3–4 numbered landmarks**.

1. **"Where am I?"** The robot is placed with its true pose hidden behind a "?" chip.
   The particles are spread uniformly over the free space: 150–300 small heading
   ticks, not just dots.
2. **Move.** The robot drives. Every particle applies the same motion plus noise, so
   the cloud spreads.
3. **Sense.**
   - Lidar or landmark rays from the true robot.
   - Each particle's weight is shown by its size or opacity: particles that agree
     with the measurement grow, the others fade.
4. **Resample.** The heavy particles are copied and the light ones disappear, and the
   cloud visibly **converges**.
   - Show the count: "300 hypotheses → most now within 10 cm".
5. **Repeat.**
   - Do 3–4 move-sense-resample cycles with a mini plot of position error dropping.
   - Show the uncertainty ellipse shrinking.

- Use a seeded PRNG so screenshots are deterministic. Implement the real math (motion
  model, Gaussian likelihood, low-variance resampling) in a pure TS module with unit
  tests.
- **Loop:** the same cycle runs forever. Every cycle must visibly converge, and then
  the robot is "kidnapped" (teleported) every fourth cycle so the cloud re-spreads.
  The caption must stay readable (≥ 4.5:1) the whole time.

### rb-slam — SLAM
1. **Unknown world.** Show the grid with all cells unknown (light grey) and the robot
   at the start.
2. **Scan → map.** Lidar rays hit the walls. The cells along each ray become free and
   the hit cells become occupied, so the map **builds up live** as the robot drives.
3. **Drift.**
   - Show two maps on top of each other: the true walls as a faint outline and the
     estimated map in ink.
   - Odometry error makes the map bend or double.
   - Show the estimated trail drifting away from the true trail.
4. **Loop closure.**
   - The robot revisits the start and recognizes it (a matching scan highlight).
   - A pose-graph appears (nodes along the trail, odometry edges, one loop-closure
     edge).
   - Then the graph is "pulled tight": the trail and the map snap back into place,
     animated over about 1.2 s.
5. **Result.** Show the clean map plus the robot's pose. Summarize localization vs
   mapping vs SLAM in a 3-column mini table.

- Delete the bar-chart "map tightens" metaphor.
- **Loop:** the robot explores a small apartment-shaped room, the map fills in, the
  drift accumulates, the loop closes and the map snaps into place, then the map
  clears and the cycle starts again.

### rb-planning — Path planning
- Use the same occupancy grid. Show **A\*** expanding its frontier: open cells and
  closed cells with g/h labels on a few of them, then the final path, then the robot
  following it with `MobileRobotGlyph`.
- Compare against straight-line "greedy" running into a wall.

### rb-sensors
- Each sensor is drawn **on the robot**, with its real field shape:
  - lidar: rays;
  - ultrasonic: a cone;
  - camera: a FOV wedge;
  - IMU: an axis triad;
  - wheel encoders: tick marks on the wheel.
- Each sensor also shows one live reading, with units, as the robot moves near a
  wall.
- Add a "noise" step: show the same distance measured 20 times as a scatter plot.

### rb-actuators
- Show a DC motor, a servo and a stepper as clean cutaway icons (stator, rotor and
  shaft).
- Each one drives something visible: a DC motor spins a wheel, a servo sets an arm
  joint to an angle, and a stepper moves in visible discrete steps.
- Show the input signal (PWM duty, a pulse width, step pulses) as a small scope trace
  synced to the motion.

### rb-pid
- Setup:
  - a cart or a joint driven to a setpoint;
  - a live **plot of error vs time** with the P, I and D contributions as three
    stacked traces;
  - learner sliders for Kp, Ki and Kd.
- Show the classic cases as steps: P only (steady-state error), with I (overshoot),
  with D (damped).
- Simulate a real second-order plant with a fixed dt, in a pure module with unit
  tests.

### rb-fsm, rb-ros, rb-see-think-act, rb-ai, rb-vision, rb-safety
- Swap in `MobileRobotGlyph` or `ArmGlyph` wherever a robot appears.
- **rb-ros:** nodes as boxes and topics as labelled pipes; messages travel as small
  packets along the pipes at their real rates (show Hz).
- **rb-vision:** a real tiny image (for example 12×9 pixels) goes through grayscale,
  then edges, then a detection box. Show pixel values on hover or in focus mode.
- **rb-safety:** show the protective zone rings (warning and stop) around the arm and
  around the mobile robot. A person icon enters, the speed reading drops, and then
  the robot stops.

---

## 6. Loops (`?mode=loop`) — the standard

A loop is the 20–40 s "screensaver" that should make the idea click without any
reading. Every loop in `src/components/animations/ambient/**` must meet all of these:

- **L1. One idea per cycle:**
  - the cycle has a visible beginning, middle and end;
  - it shows the cause → effect relation of the concept;
  - it is not a decorative orbit.
- **L2. Fill the stage:** the main subject's bounding box is ≥ 55 % of the stage width
  at 1440 and ≥ 80 % at 390.
- **L3. Readable captions:** each caption stays at full contrast (≥ 4.5:1) for ≥ 2.5 s.
  No caption may be shown below 70 % opacity while it is meant to be read.
- **L4. Seamless restart:** the last frame equals the first frame, or a 400 ms
  crossfade is used. No hard jump.
- **L5. Truthful motion:** if the loop shows an algorithm, it runs the real algorithm
  (the same pure module as the step scene), seeded.
- **L6. Stated rhythm:** state the period in the loop file header and keep it between
  20 and 40 s. Respect `prefers-reduced-motion` with a slow static-to-static
  crossfade.

**Deliverable for each concept:** a loop filmstrip PNG at
`docs/evidence/D/<task>/<concept>-loop-strip.png`. It holds 8 frames taken at
evenly spaced times in one row, with a caption under each frame. Generate it with a
Playwright script that sets the loop clock (add a test hook if needed). I judge
loops from these strips.

---

## 7. In-between steps — the transition standard

When the learner presses next or previous:

- **T1. Persistent objects morph.** An object that exists in both steps (an arm, a
  robot, a packet, a variable box) **tweens** its pose, position and value over
  450–700 ms with ease-in-out. It is never removed and re-added.
- **T2. Objects enter and leave on purpose.**
  - New objects enter with a 250 ms fade-and-rise, staggered 60 ms apart, *after* the
    persistent objects settle.
  - Leaving objects fade out in 200 ms *first*.
- **T3. Camera is continuous.** If the focus rect changes, the camera pans and zooms
  in the same 600 ms as the morph, never as a jump cut.
- **T4. Narration follows the visual.**
  - The caption for the new step appears when the morph ends, not before it.
  - It is highlighted for 1 s, using the existing token color.
- **T5. Back = reverse.** Previous plays the same tween backwards.
- **T6. No ghosting.**
  - Fix the deep-link case: a direct `/[locale]/[course]/[concept]` load must not
    paint the home page under the lesson.
  - Render the lesson as its own page, or keep the overlay at full opacity from the
    first paint with a skeleton stage.

Implement this once in the shared stage/stepper (a `useStepMorph` or keyed-tween
helper), then adopt it per scene during the concept tasks.

---

## 8. Teaching text — what each step must contain (Arabic first)

The text panel of every step has this structure. Use the typed catalogs (ADR-0015)
for all of it.

1. **العنوان (title):** at most 6 words.
2. **الفكرة (the idea):** 1–2 sentences of plain Arabic, no jargon before it is
   defined.
3. **مثال بالأرقام (a worked example):** a concrete numeric example tied to what is on
   the stage, for example "the target is 0.30 m right and 0.20 m up, so d = 0.36 m".
   It is required in robotics and Python.
4. **خطأ شائع (a common mistake):** one misconception, and why it is wrong. This is
   required in at least 2 steps per concept.
5. **في الواقع (in real life):** one sentence linking the idea to real hardware, a
   real protocol or real code, for example "the ROS 2 package `nav2_amcl` does
   exactly this".
6. **سؤال سريع (a quick check):** one inline question with 2–3 choices on the last
   step, or every 2 steps. It gives instant feedback and needs no login.

Also:
- **Python:** every Python concept gets a **code panel** with real code, the current
  line highlighted, and a **variables table** that updates as the step advances, like
  Python Tutor. The animation on the stage is the *meaning* of the line being run.
  `py-loops` is the model: the `for i in range(5):` line is highlighted, `i` updates
  in the table, and the circle for the current `i` lights up.
- **Networking:**
  - always show the real header fields that change, for example NAT rewriting
    `src 192.168.1.10:51034 → 203.0.113.7:40001`;
  - add a **NAT translation table** that fills row by row; NAT without ports
    (PAT) is incomplete;
  - the crossed-out stacked IP chips on `nat` step 2 overlap one another; replace
    them with that table.
- **Quizzes (`quiz.yaml`):**
  - at least 5 questions per concept;
  - at least 2 must be "read the picture" questions (a frozen frame from the scene
    with "which elbow solution is this?");
  - every wrong option needs a one-line explanation.

Run `bun scripts/quiz-census.mjs` and write the before/after counts in REPORTS.md.

---

## 9. The D-queue (do in order; edit only the Status cell)

> **Team mode (2026-10-24):** several chats now work this queue in parallel under `docs/director/TEAM.md`. D5–D13 may run at the same time; claim before you write. Chats push to `dev`, never to `main` (TEAM §9). The goal is `docs/director/FINISH-LINE.md`.

| ID | Task | Done when (visible) | Status |
|---|---|---|---|
| D0 | Read this file, `docs/director/ORDERS.md`, `LAWS.md`. Write a 10-line plan in REPORTS.md and list any rule here you cannot follow and why. | REPORTS.md entry exists | DONE |
| D1 | **Chrome fixes:** AR-only cookie banner text (no EN in AR page) · home cards show a skeleton (not blank white) until loaded · remove `drones` category strings from `ar.ts`/`en.ts` and any orphan references · deep-link ghosting fix (T6) | before/after PNGs of home 1440+390 and a deep link screenshot taken 300 ms after load | DONE |
| D2 | **Robotics kit** §4.1–4.4 + specimen page §4.5 + unit tests (units, fk round-trip, ray–segment intersection) | specimen PNGs 1440+390; tests listed | DONE |
| D3 | **Transition helper** §7 (T1–T5) in the shared stage, adopted first in `rb-kinematics` | a 6-frame strip of a step change (frames every 100 ms) | DONE |
| D1e | **Drones out of robotics** (Omar's decision): rb-see-think-act, rb-pid, rb-actuators, robotics quizzes + no-drones test law; see ORDERS.md | before/after PNGs + empty grep | DONE |
| D4 | **rb-ik** full rebuild per §5 (scene + loop + content + quiz) | all steps AR/EN 1440 + AR 390 + loop strip | DONE |
| D5 | **rb-kinematics** angle convention + metres + FK chain step + loop | same | DONE |
| D6 | **rb-localization** particle filter rebuild per §5 | same + convergence plot visible | DONE (Director 07:0x: 2000-draw law + full 390×844 shots) |
| D7 | **rb-slam** occupancy-grid + drift + pose-graph loop closure per §5 | same | DONE (Director 07:3x: rayHits ray-stop law in test:ci + full 390×844 shots) |
| D8 | **rb-frames** | same | DONE (Director 21a1066: 279 laws + 10 full 390×844 re-shots viewed) |
| D9 | **rb-planning** (A\*) | same | DONE (Director 05:09: path-to-goal law) |
| D10 | **rb-sensors** | same | DONE (Director 33fa817) |
| D11 | **rb-actuators** | same | DONE (Director 07:0x: fixes + full 390×844 shots) |
| D12 | **rb-pid** (real plant sim + sliders) | same | DONE (Director 07:3x: every-step sum law + full 390×844 shots) |
| D13 | rb-fsm, rb-ros, rb-see-think-act, rb-ai, rb-vision, rb-safety — robot/arm swap + §5 notes, one commit each | same, per concept | OPEN |
| D14 | **Loop standard sweep** §6 over every remaining loop (networking + Python), worst-first by your own judgement; list the order in REPORTS.md first | one strip per loop | OPEN |
| D15 | **Python code panel + variables table** (§8) built once, adopted in `py-loops` first, then all 15 Python concepts (one commit each) | per-concept PNGs with code line highlighted | OPEN |
| D16 | **Networking header/table truth** (§8): `nat` translation table first, then the rest — one commit each | per-concept PNGs | OPEN |
| D17 | **Teaching text pass** (§8 items 1–6) over all 45 concepts, AR first — one course per commit series | text panel PNGs; quiz census before/after | OPEN |
| D18 | **Mobile pass** at 390×844 and 360×740 for all 45 concepts: no horizontal scroll, text ≥ 12 px rendered, buttons ≥ 44 px, stepper reachable by thumb | contact sheet PNG per course | OPEN |
| D19 | **Performance on a mid phone**: Lighthouse mobile (local, no Google services — use the Chromium devtools CLI) for home + 3 lessons; LCP < 2.5 s, CLS < 0.05, no long task > 200 ms during a step change | numbers + traces in evidence | OPEN |
| D20 | **Final walkthrough**: record a 2–3 min screen capture (WebM, local) going through one concept per course in AR on a 390 viewport; write `docs/director/RELEASE-NOTES-AR.md` in Arabic for students | file exists; I review | OPEN |

When the queue is empty, write `QUEUE EMPTY — awaiting Director` in REPORTS.md, then
keep improving the **weakest** concept by your honest judgement. Use one commit per
concept, with the same evidence rules, until I add orders.

---

## 10. Things you must NOT do

- Do not re-add drones, or any new course, without an order here.
- Do not rename routes or change URL shapes (`/ar|en/<course>/<concept>?step=N&mode=loop`).
- Do not add analytics, trackers, Google fonts, CDNs or external APIs.
- Do not commit the `workspace-*.tar*` archives or any file > 5 MB, except evidence
  PNGs (keep each PNG < 600 KB; use `pngquant` or WebP if needed).
- Do not rewrite history or force-push. Do not touch `LEDGER.md` history rows.
- Do not edit this file except the Status cells in §9. To ask me something, write in
  REPORTS.md under `QUESTIONS FOR DIRECTOR`.

---

## 11. How I will judge your work

On every review I will:
- open the evidence PNGs;
- run the site locally;
- check 3 random concepts at 390 and 1440 in AR.

A task gets **REOPENED** in `docs/director/ORDERS.md` if any of these are true:
- the geometry or numbers are wrong;
- a label is unreadable, or AR and EN are mixed;
- a loop does not show its idea in one cycle;
- a step change jump-cuts;
- the evidence is missing.

Reopened tasks go to the top of the queue.

The finish line is reached when a second-year Arabic-speaking engineering student can:
- learn IK, localization and SLAM from these pages alone;
- answer the quizzes;
- say "this looks like a real robot".
