# PY2 MASTER BRIEF — python guided scenes, network-grade (Omar directive)

Omar: "update the Python one exactly as you have done for the networking and
the robotic — the animation, the visuals, the SVG, everything, recreated in a
more precise way. Work on every small detail. No overlapping. Show creativity."

Scope: the 14 existing python guided scenes are REBUILT to the networking/
robotics grade (packets-scene / rb-fsm-scene choreography), plus a NEW bespoke
py-libraries scene (Python becomes 15/15 bespoke like robotics). Three weakest
robotics scenes get a choreography polish pass (same brief, §6).

Agents implement faithfully. This file is the single creative + technical
contract; per-concept sections give the full 5-step choreography.

---

## 1 · THE HOUSE STYLE (read these files first, copy exactly)

1. `src/components/animations/networking/packets-scene.tsx` — GOLD standard:
   header comment block (the through-line, numbered steps), 960×540 `Scene`,
   per-step subcomponents, `motion.g` keyframe choreography with `times`
   arrays, traveling glyphs on waypoint routes (linear ease + `times`),
   `pathLength` draw-ons, chips that RIDE arrows (opacity `[0,1,1,0]`),
   exact geometry, explicit coordinates.
2. `src/components/animations/robotics/rb-fsm-scene.tsx` — the robotics
   exemplar (stepT-driven hop choreography, `routeAt` interpolation, glow
   hops, event chips riding arrows).
3. `src/components/animations/motion.ts` — INTRO / VISIBLE / SCENE_EASE.
4. `src/components/animations/shared.tsx` (barrel) → `text-prims` (Lbl) +
   `marks` (Chip/Check/Cross/Aura/MotionTrail/Bearing/DimLine) + `devices`
   (Device/Wire) + `note-card` (Note/Card) + `scene-text` (SceneText/Code/
   CodeTspan/MixedLbl/SceneParagraph). Read each module's API before use.
5. `src/components/animations/entry-helpers.ts` — GuidedSceneProps contract
   (`step`, `stepT = 0`, `labels`, optional `stepTitle`/`narration`).
6. The scene you are rebuilding (the current file) — its 5-step narrative,
   DWG id, labels module path and label keys are the CONTRACT to keep.
7. `courses/python/concepts/<id>/content.yaml` — AR/EN truth. Scenes must
   MATCH the narration (the picture IS the narration).

## 2 · LAWS (gate-enforced — violating any fails CI)

- Guided scenes: **framer-motion ONLY. ZERO SMIL** (`scan-smil.mjs`).
  `Aura pulse` + `Bearing active` are the only sanctioned SMIL (pre-gated
  primitives). No `<animate*>` tags in scene files, ever.
- `import { motion } from "framer-motion"` — plain `motion`, NOT `m`.
- Motion tokens: `import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion"`.
- Colors ONLY via CSS vars: accent `ACC = "var(--mod-python)"`, plus
  `var(--net-cyan|--net-green|--net-amber|--net-violet)`, `var(--danger)`,
  `var(--card|--panel|--hairline|--ink|--ink-2|--ink-3|--stage-ink)`.
  Glow class for python movers: `dw-glow-python`.
- **AR-truth law: no Arabic literals in .tsx.** ALL Arabic + English prose
  lives in the labels module (typed interface + `Record<"ar"|"en", Labels>`).
  Latin identifiers (print, range, len, True/False, def, import, numbers,
  units) may be literals in .tsx — they are terminology.
- **No inline bilingual** in .tsx (no `lang === "ar" ? x : y` pairs).
- Labels ≥ 12px on the 960×540 stage (14 for step hints, 20 for the title).
- **No text overlap**: two-line fields (label above, value below) when long;
  `anchor="start"` with explicit x for left-anchored runs; never draw a Lbl
  over a stroke or another Lbl; chips are auto-measured — never hand-guess
  widths; keep ≥ 8px clearance between text bboxes and glyph edges. The
  audit detectors (overlap/occlusion/bounds/textsize) run on every scene;
  goldens require a 0-violation frame.
- Scene root is direction:ltr; only label strings localize.
- Code rows (tspan code text) keep the `data-dw-code="true"` contract
  (Q3.5 exemption for LTR code inside RTL prose).
- File size ≤ 390 lines per file (ratchet). If the scene needs more, split
  glyph helpers into `py-<id>-kit.tsx` (imported by the scene only).
- Geometry stays inside 40..920 × 40..500 (BlueprintFrame corners + the DWG
  title block live bottom-left: keep (14..302, 502..523) CLEAR).
- Title: `<Lbl x={480} y={54} size={20} weight={700}>{L.title}</Lbl>` then
  the per-step hint line at y≈100 size 14 `fill="var(--ink-2)"`.
- Signature: `export function Py<Cap>Scene({ step, stepT = 0, labels }:
  GuidedSceneProps<Py<Cap>Labels>)` with 5 explicit `step === n` branches.
  **stepT (0..1) must drive at least one deterministic continuous beat**
  (the freeze-audit-visible law). Keep the existing export name, file path,
  DWG id, and the existing labels module path + label keys (you MAY add new
  keys — update interface + BOTH locale records; removing keys is forbidden).
- `dwg="DWG PY-<nn> · <NAME>"`, `accentVar={ACC}`.
- Deterministic: NO Math.random / Date.now. **q2 quantizer law**: any
  trig-derived coordinate must pass through `const q2 = (v: number) =>
  Math.round(v * 100) / 100` (Node/browser ULP hydration law).
- One `useState`-driven interactive step is allowed ONLY where the current
  scene already has one (py-variables step 5). Never introduce new state
  elsewhere.

## 3 · THE CHOREOGRAPHY BAR (what "network-grade" means — the user's bar)

Every step must be a self-running MOVIE, not a layout that fades in.
Concretely, per rebuilt scene:
- ≥ 3 keyframe choreographies using `times` arrays (opacity/x/y multi-
  keyframe sequences with explicit `times`), spread across different steps.
- ≥ 2 `pathLength` self-drawing strokes (arrows/routes/bridges that draw
  themselves).
- ≥ 1 traveling glyph that follows a waypoint route with linear ease +
  `times` (the packets pattern) OR a stepT-driven deterministic mover
  (the rb-fsm pattern) — at least one step uses `stepT`.
- Verdict beats: Check/Cross/Aura pops at the end of a beat (delays are
  part of the story).
- Stagger rhythm 0.25s (STAGGER law) for sibling pop-ins; all beats land
  within ~4s; the player never feels dead.
- Entrance discipline: big furniture uses INTRO/VISIBLE + EASE; story
  elements use explicit delay + duration keyframe transitions.

## 4 · STAGE ZONES

title y54 · hint y100 · stage y120–460 · verdict/footer y470–500 (never
overlapping the DWG block bottom-left). The console/panel band y380–470 is
shared: never draw moving glyphs through a panel's text row.

## 5 · PER-CONCEPT CREATIVE BRIEFS (15 guided scenes)

### 5.1 py-variables — DWG PY-01 · VARIABLES (keep interactive step 5)
- S0 box: the box outlines DRAW themselves (pathLength on both rects, 0.6s),
  name tag drops from above (y keyframes), the value counts 0→5 via four
  discrete steps (opacity swap), then an Aura pulse behind the box.
- S1 assignment: an amber value dot leaves the code line's `5`, travels a
  3-waypoint route into box x (linear + times), box border flashes green on
  landing; the string value flies to the name box the same way (0.4s later);
  a small Check pops on each landing.
- S2 reassign: keep the existing sink-away choreography of the old value;
  ADD the new value flying IN from the code line (mirror of S1), and the
  name tag stays still while the value slot swaps (the name never moves —
  the point).
- S3 bind: both tag→object arrows DRAW themselves (pathLength, staggered);
  then a "b = a" alias chip rides the second arrow as it draws; the object
  glows (Aura) once both arrows land.
- S4 sandbox: KEEP the interactive useState step as-is (buttons + console),
  polish only: button press scale feedback (whileTap), and the console
  result pulses green on change (key on value).

### 5.2 py-types — DWG PY-02 · TYPES
- S0 badge: two value cards stand; their type badges STAMP in (scale 1.6→1
  + rotate −8→0, one beat each), then a connector line draws card→badge.
- S1 int ceiling: doubling cascade — a number chip doubles 1→2→4→8→16 with
  a 0.35s hop per step (5 hops, times keyframes), a digit-count readout
  ticks along; final "no ceiling" Note slides in.
- S2 float: two decimal dots (0.1, 0.2) roll together and merge; the sum
  card types out 0.30000000000000004 digit-by-digit (staggered opacity per
  digit group), the long tail colored danger; caption explains 64 bits.
- S3 str immutable: a str card shows letters in cells; a replacement letter
  flies in and BOUNCES off (x keyframes with a reversal), a Cross stamps on
  the attempt, the cells re-glow untouched.
- S4 dynamic: name chip `x` stays fixed while the value card SWAPS: old
  value card exits left (x −40, opacity 0), new value card enters right
  (x +40 → 0); the type badge on the new card stamps in — the name never
  moved, the value declares its own type.

### 5.3 py-operators — DWG PY-03 · OPERATORS
- S0 family: four expression tiles in a 2×2 grid; each tile computes in
  sequence (stagger 0.25s): operands slide together, the operator glyph
  pulses, the result stamps.
- S1 floor/remainder: 7 dots drop onto 3 plates two-by-two (exact drop
  choreography, plate fill flashes on each pair), the 7th dot lands alone
  in a remainder lane and glows amber; readout `7 // 2 = 3 · 7 % 2 = 1`.
- S2 power/comparison: a ladder of doublings 2^1..2^10 draws rung by rung
  (pathLength per rung, staggered), a climber dot hops up 3 rungs then
  rests; comparison gate chips (==, <, >=) open/close beside it.
- S3 logic: an and/or/not gate board — truth dots (green=True, danger=False)
  flow through each gate; each gate lights green/red per its truth row
  (three rows, staggered); captions from labels.
- S4 parentheses: two expression trees draw themselves top-down (pathLength
  on every edge, staggered left tree then right tree); leaves compute first
  (value chips pop), root results stamp 14 vs 20; verdict chip: parentheses
  settle it.

### 5.4 py-conditions — DWG PY-04 · CONDITIONS
- S0 fork: the condition lamp evaluates (two pulse beats: green once,
  danger once), then the fork's two arms DRAW themselves.
- S1 branches: an execution dot leaves the junction, takes the TRUE arm
  (linear + times), the body block glows while the dot crosses; the FALSE
  arm dims to 0.35 opacity with a "leapt" dashed ribbon draw.
- S2 waterfall: if/elif/else as three gates in a cascade; a dot enters the
  top, gate 1 rejects (Cross flash), dot falls to gate 2, rejects, gate 3
  accepts (Check + block glow); rejected gates keep small Crosses.
- S3 nesting: an indentation ruler on the left (depth ticks); a dot dives
  one level deeper per beat, nested blocks light up per depth; return up
  at the end.
- S4 ternary: one line of code with a relay flip in the middle: the flip
  lever rotates (rotate keyframes), the selected branch lights, result
  chip stamps.

### 5.5 py-loops — DWG PY-05 · LOOPS
- S0 for/bead: KEEP the stepT-driven bead walk; upgrade: the hand grips,
  lifts, and drops each bead (y keyframes synced to stepT windows), and the
  output console TYPES each `print(word)` line as its bead activates.
- S1 range factory: the faucet drip-drops numbers 0..4 one at a time (each
  drop: y keyframes falling onto the pipe then rolling to its socket), the
  5 arrives at the gate and is CROSS-gated (bounces back, x reversal);
  exclusive note pops.
- S2 while: the lamp pulses FIRST (checked-first beat, Aura pulse), then an
  execution dot runs lamp→body, the body block flashes, the return arc
  DRAWS itself (pathLength), the counter ticks 3→2→1 with each lap (3 laps,
  staggered), at 0 the lamp turns danger and the dot EXITS the loop.
- S3 levers: the runner actually RUNS the track (0→a→b on linear times),
  at `c` it LEAPS the continue arc (arc keyframes), lands at d, then SLAMS
  into the break wall (x reversal + wall shake), stops; output list shows
  a,b,d kept, c skipped, e never reached.
- S4 loop-else: keep the magnifier hunt; add: each inspected item gets a
  small Cross stamp in sequence; when the hunt ends with no break, the
  else line glows and its print chip types out; verdict row pops.

### 5.6 py-functions — DWG PY-06 · FUNCTIONS
- S0 def: the machine's chassis draws itself (pathLength strokes), the
  name plate stamps `greet`, and the machine sits IDLE — a dim "nothing
  runs yet" caption; a dust shimmer crossing the idle machine.
- S1 call: an argument chip flies from the call site into the machine's
  input slot; a stack-frame card POPS open behind the machine (scale from
  0.85); the machine flashes; the call arrow draws.
- S2 return: a result ribbon flies OUT of the machine along a 3-waypoint
  route to the call site; the code lines AFTER the return inside the frame
  dim to 0.35 (execution ended); Check at the call site.
- S3 default/scope: a missing argument gap glows; the default cup `cups=3`
  slides into the gap; then a local variable chip lives INSIDE the frame,
  and at frame close it fades to a ghost (dies with the frame).
- S4 docstring: the docstring line glows; a `help()` magnifier slides over
  it; the magnified text card pops with the docstring inside.

### 5.7 py-lists — DWG PY-07 · LISTS
- S0 shelf: cells slide in left-to-right (stagger), index tags 0,1,2 STAMP
  beneath each cell (scale in), a "starts at zero" bracket draws under the
  tags (pathLength).
- S1 addressing: a `[0]` chip teleports to the front cell (opacity swap at
  the cell, Aura flash); then a `[-1]` chip travels backward cell-by-cell
  (linear times, 2 hops) to the last cell; both values pop out above.
- S2 append/pop: a new cell slides in from the right rail and docks (append,
  green flash + Check); then the last cell LIFTS out and fades upward (pop,
  its value floats away); the shelf length readout ticks 3→4→3.
- S3 slice: a selection window glides over cells 1..2 (x keyframes), the
  two cells glow, ghost copies rise to a NEW shelf above (y travel), the
  new shelf's index tags stamp 0,1; `[1:3]` chip parked clear above.
- S4 comprehension: a conveyor: source cells feed into a machine one by one,
  each transforms (color swap inside), exits onto the result shelf; the
  comprehension code line glows word-by-word as the machine runs.

### 5.8 py-dicts — DWG PY-08 · DICTS
- S0 cabinet: labeled drawers assemble (stagger); each label stamp lands on
  its drawer; the cabinet frame draws itself first (pathLength).
- S1 direct jump: SPLIT STAGE — left: a scanner sweeps a list cell-by-cell
  (4 sweeps, linear) to find "city"; right: the key chip `user["city"]`
  flies STRAIGHT to its drawer in one beat (both start together, the direct
  jump wins by a mile); verdict chip under the winner.
- S2 get fallback: a key chip queries a MISSING drawer (drawer outline
  danger-dashed); instead of a crash card, the fallback value pops from a
  side pocket (`.get(key, default)`), Check; a small "no crash" chip.
- S3 insertion order: three pairs insert one by one; each pair gets a queue
  stamp `1,2,3` (stagger); the output line then prints them in the SAME
  order (stamped order highlighted).
- S4 comprehension: the dict code line glows; drawers pop in one-by-one as
  the line executes (stagger), each with its key label; final cabinet Aura.

### 5.9 py-sets — DWG PY-09 · SETS
- S0 duplicates: values 3,7,3,9 walk toward the set gate; the duplicate 3
  DISSOLVES at the gate (ghost fade + scale down) while 7, 9 pass; the set
  shows {3,7,9}; verdict chip.
- S1 add/discard: an `add(5)` chip flies in, an empty slot glows green and
  fills; a `discard(7)` chip flies to the 7 slot which dims and empties;
  slot state readouts tick.
- S2 union: two venn circles draw themselves (pathLength); a `|` operator
  chip drops between; the union region floods with a tint (opacity ramp),
  member dots pop in the union.
- S3 intersection: the lens (overlap region) glows amber; shared dots
  light up; `&` chip; non-shared dots dim.
- S4 speed race: SPLIT TRACK — top: a `x in my_set` dot TELEPORTS (one
  beat, Aura) to a found verdict; bottom: a scanner dot sweeps 5 list
  cells linearly before its verdict; both start together, the set wins by
  seconds; verdict chips under both tracks.

### 5.10 py-tuples — DWG PY-10 · TUPLES
- S0 freeze: three value chips stand in a row; a seal band wraps around
  them (rect draws itself), a wax-seal Check stamps at the band's clasp;
  a mutation attempt (a `t[0]=99` chip) BOUNCES off the band (x reversal).
- S1 read/readonly: `t[0]` query arrow draws, green Check, value pops;
  then the `t[0] = 99` attempt: danger Cross + the tuple shakes (x ±3
  keyframes) and stays unchanged.
- S2 pack/unpack: packing — three values slide onto three name slots,
  connector arrows draw; unpacking — the arrows REVERSE, names pull values
  off into their slots; both directions labeled.
- S3 swap: `a, b = b, a` — two value dots launch simultaneously, CROSS
  paths mid-air (X keyframes, one beat), land in each other's slots;
  swap-arrows draw as they fly; a Check stamps.
- S4 dict key: a tuple chip flies to a dict slot and docks (hash stamp
  effect); a list chip tries the same and is REJECTED at the gate (Cross +
  bounce); caption: hashable because immutable.

### 5.11 py-oop — DWG PY-11 · OOP
- S0 blueprint: the class blueprint DRAWS itself on drafting paper
  (pathLength on the frame + method boxes), the class name stamps; a
  "no instances yet" dim caption.
- S1 birth: the constructor call chip arrives; an instance card STAMPS out
  of the blueprint (scale 1.4→1 + rotate), its attribute fields fill in
  one-by-one (stagger).
- S2 attributes/methods: the object card shows attribute rows + method
  buttons; calling a method: the button glows, a mini action plays (the
  card's light blinks), result chip pops.
- S3 inheritance: the bridge from Robot to Drone DRAWS itself (pathLength);
  the parent's toolkit icons COPY across the bridge into the child (three
  chips travel along the bridge, staggered); Drone gains its own extra
  chip (fly).
- S4 super(): a call dot dives from the child into the parent box, the
  parent's init block RUNS first (flash), the dot returns and the child
  continues; order readout `1 parent · 2 child`.

### 5.12 py-modules — DWG PY-12 · MODULES
- S0 file→module: the `mytools.py` file card folds/stamps into a crate
  (transform keyframes), the crate label changes to `mytools`; export
  stamps (function chips) appear on the crate's face.
- S1 import math: the `math` crate lands on the namespace shelf (drop +
  settle bounce); `math.sqrt(16)` — a tool chip pulls out through the
  crate's slot and the result 4.0 stamps; full namespaced path shown.
- S2 from/import/as: the gate opens, ONE chip (`sqrt`) pulls through, its
  alias tag flips `sqrt → root` (flip keyframes); the other crate chips
  stay inside (dimmed).
- S3 __main__ guard: two doors — LEFT `python mytools.py`: the guard door
  OPENS and the main block runs (flash + Check); RIGHT `import mytools`:
  the door STAYS SHUT (danger-dashed), a dim "skipped" chip; both doors
  share the guard chip `if __name__ == "__main__"`.
- S4 packages: the `shop/` folder crate opens; two module drawers slide
  in; the `__init__.py` stamp lands on the folder tab; import path
  `shop.inventory` draws as a route.

### 5.13 py-files — DWG PY-13 · FILES
- S0 three doors: r/w/a doors stand in a row; a key card flies to each in
  sequence and the door's mode lamp lights (r green read, w amber write,
  a violet append); each door label from labels.
- S1 write: text chunks fill a buffer card chunk-by-chunk (stagger); when
  the buffer is full it FLUSHES to the disk platter in one slide (the
  bulk-transfer beat); the platter spins (rotate) as data lands.
- S2 read grades: one file card, three tap styles pour into three cups:
  `read()` pours ALL (full cup), `readline()` pours ONE line (short cup),
  `readlines()` pours line chips into a rack (stacked chips); staggered.
- S3 with: the door opens, a processing dot works INSIDE; mid-work an
  error Cross flashes on the normal path — yet the door STILL closes
  itself (close animation plays on BOTH paths, side-by-side replay:
  green path closes + red path closes); verdict: with closes for you.
- S4 encoding: a UTF-8 gate: Arabic word chips pass through as byte tiles
  and reassemble intact (green Check); below, a latin-1 gate mangles the
  same chips (tiles scramble, danger Cross); captions from labels.

### 5.14 py-exceptions — DWG PY-14 · EXCEPTIONS
- S0 uncaught: the acrobat dot falls along an arc, NO net below; impact:
  the whole stage dims to 0.45, a traceback card types out line-by-line
  (three lines, staggered), danger Cross; "everything stops" chip.
- S1 try/except: same fall but a net DRAWS itself under the arc first
  (pathLength); the dot lands, the net stretches (scaleY bounce), the
  except block flashes green and handles it; program continues (an
  "after" line lights).
- S2 specific types: four exception chips (ValueError/TypeError/KeyError/
  IndexError) as catcher gloves; an error dot of one type flies; the WRONG
  glove misses (dot passes, dim), the RIGHT glove catches (snap + Check).
- S3 else/finally: two lanes — success lane: try runs, else block glows;
  error lane: except glows; BOTH lanes converge into a finally block that
  flashes on each pass (two passes, staggered); "always runs" chip.
- S4 raise: a deliberate throw: the programmer chip hurls an error dot
  along a high arc (linear + times); it lands with a broadcast Ripple and
  the handler catches it; `raise` code line glows at the throw moment.

### 5.15 py-libraries — DWG PY-15 · LIBRARIES (NEW — build scene + labels + loop)
Read `courses/python/concepts/py-libraries/content.yaml` for truth. Five
steps (the concept's narrative: import = standing on shoulders, standard
library, pip/PyPI, the giants, the community):
- S0 shoulders: a lone coder card at the bottom; a staircase of giant
  shoulders (three step-cards) draws itself upward (pathLength); a dot
  climbs the stairs and reaches a high shelf (achieved in few lines);
  caption: you rarely start from zero.
- S1 standard library: the stdlib shelf (crate row: math, random, datetime
  as chips); `import math` pulls the math chip down into the program card;
  sqrt result stamps.
- S2 pip/PyPI: a terminal card types `pip install requests` (type-on
  effect), a download dot flies from the PyPI cloud down to the local
  packages shelf; progress bar fills; installed Check.
- S3 the giants: three one-liner cards (requests fetches a page, numpy
  computes millions, pandas reads a table) each with a mini glyph play
  (globe ping / number grid flash / table rows), staggered.
- S4 community: the constellation: many small library stars connect into
  a network (lines draw), the program card glows at the center; verdict
  chip: the community stands behind you.
- ALSO build the ambient loop `ambient/python/py-libraries-loop.tsx` +
  `py-libraries-loop-texts.ts` (480×270, DUR=12, engine helpers ONLY per
  §3 of the rb2 brief — read `ambient/robotics/rb-fsm-loop.tsx` as the
  loop exemplar): a 12s cycle where pip downloads one library chip per
  quarter from the PyPI cloud to the program shelf (4 chips/cycle).
- New labels module `python/py-libraries-labels.ts` (scene) following the
  naming of the siblings; scene.yaml wiring is done by the ORCHESTRATOR
  (do not edit courses/).

## 6 · ROBOTICS POLISH BRIEFS (3 scenes — the weak trio)

These three scenes exist but have ZERO keyframe choreography (`times:` 0).
Bring them to the bar of §3 without changing their step narratives or
labels contracts. Read the current file first; preserve its geometry ideas
where good, upgrade the motion everywhere.

- rb-kinematics (`robotics/rb-kinematics-scene.tsx`): add a stepT-driven
  joint sweep (the arm's angles follow a deterministic ramp while stepT
  runs — FK trace), draw-on reach arcs, a traveling tool-tip dot on the
  trajectory, at least 3 `times:` keyframe beats + 2 pathLength draws.
  KEEP the q2 quantizer on every trig-derived coordinate.
- rb-localization (`robotics/rb-localization-scene.tsx`): particle cloud
  converge (dots interpolate from scatter poses toward the belief pose as
  stepT runs — deterministic scatter table, no Math.random), belief dot
  travels a waypoint route, landmark pings (expanding circles), ≥3 `times:`
  beats + 2 pathLength draws.
- rb-see-think-act (`robotics/rb-see-think-act-scene.tsx`): the loop must
  RUN: a perception dot travels sense→think, the think block pulses while
  "deciding", a command chip rides think→act to the wheels, the rover
  advances, then the loop arrow draws back to sense; ≥3 `times:` beats +
  2 pathLength draws + stepT-driven rover advance.

## 7 · QA BAR (every agent self-checks before returning)

- `rg "[\u0600-\u06FF]" <file>` → 0 hits on every .tsx you write.
- No `Math.random`, `Date.now`, `<animate`, `m.` from framer.
- All geometry inside 40..920 × 40..500; (14..302, 502..523) clear.
- No two text bboxes overlap; no text over strokes; chips auto-measured.
- Line counts: every file ≤ 390 lines.
- The scene still compiles against its labels module (interface + both
  locale records consistent).
- Write FILES ONLY — no builds, no dev server, no gates (orchestrator runs
  the gauntlet).
