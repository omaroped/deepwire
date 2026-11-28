# VIEWED — FL23 loop-one-clock · birth frames (docs/evidence/D/D14/one-clock/birth/)

Tree: 81eb8ae9 (pre-fix; the law's red rows are static-analysis facts, the frames document the
off-clock scenes in ?mode=loop as they shipped). Harness: scripts/fl23-loop-frames.mjs against a
standalone PROD build of the same tree on 127.0.0.1:3100, terms + pause OFF seeded, one frame per
cell of {7 of 45 concepts} × {ar, en} × {1440, 390} = 28 frames + fl23-birth-frames.json (stage box,
SMIL site count, and the loop description — the caption each frame is read against — recorded per
frame) + MD5SUMS.txt (28 lines).

Opened by eye at 100 %: one frame per concept (the 7 below). The other 21 cells carry the same DOM
probes in the manifest (stage box present, SMIL sites live, desc text identical per concept across
its four cells); they were not individually eyeballed — disclosed, not claimed.

- rb-ros-loop-ar-1440.png — the three nodes /camera → /planner → /driver, the two convoy wires
  (image/ ٣٠ هرتز cyan, cmd_vel/ ٢٠ هرتز violet) mid-flow, the /driver wheel below; caption
  «نقط الرسائل لا تتوقف» on the stage and the desc panel's «سلكان بين ثلاث عقد…» both match the
  pixels. The wheel is the gear on its own dur="12s" literal (rb-ros-loop.tsx:77), the convoys ride dur={6}
  (:46/:47/:65/:69) — the off-clock state the law rows name, visible as composed.
- rb-safety-loop-en-390.png — the two facing panels: the caged industrial arm mid-swing behind the
  hatched fence, the fenceless cobot slowed; header pair "fenced: full speed, always" / "fenceless:
  slows, then resumes"; desc panel matches ("Two facing panels: an industrial arm behind its fence
  running at full speed…"). The left arm's swing is the dur="2s" second clock (rb-safety-loop.tsx:69/:73).
- rb-see-think-act-loop-ar-390.png — the sense→think→act ring (انظر / فكِّر / تحرَّك) with the
  signal dot mid-ring, stage caption «الحلقة لا تنام أبدًا», desc panel «إشارة تدور أبدًا: من العين
  إلى الحساب إلى المحرك ثم تعود…» — matches. The motor rotor (not in this framing's foreground)
  is the `${ROTOR_LAP_S}s` second clock (rb-see-think-act-loop.tsx:104).
- rb-ai-loop-en-1440.png — the "training by reward in simulation" phase of the timeline: the RL
  card with the reward path and the two failure crosses, progress bar mid-track; desc panel "A
  timeline runs: a scripted arm working the production line, then a network training in simulation
  by reward…" — matches. The two green GlowNode beacons on this phase are the dur={3} rows (11–12).
- rb-frames-loop-en-1440.png — the rover mid-lap on the dotted closed path carrying the base frame,
  world · 2.90, 1.35 m / rover · 0.43, 0.40 m chips truthful, the fixed point P star beside the
  rover; stage caption "P never moves — the world frame's numbers never change"; desc panel matches.
  The P star pulse (dur={8}) and the base-pulse (dur={6}) are rb-frames-loop.tsx:143/:195.
- rb-kinematics-loop-ar-390.png — the 3-joint arm mid-reach toward «نطاق الوصول» with DOF 3 chip,
  stage caption «يلفّ الكتف وحده — والطرف يمسح النطاق كله», desc panel «ذراع بثلاثة مفاصل يلفّ
  مفصلًا واحدًا في كل مرة…» — matches. The joint-3 beacon (dur={8}) is rb-kinematics-loop.tsx:273.
- rb-vision-loop-en-1440.png — "the pixel grid fills" phase: the mug silhouette on the pixel grid
  mid-fill; desc panel "A frame enters: pixels, then glowing edges, then matching features, then a
  detection box embracing the cup…" — matches. The matched-feature beacon (dur={3}) is rb-vision-loop.tsx:158.
