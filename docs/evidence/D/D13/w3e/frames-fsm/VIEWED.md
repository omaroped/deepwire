# VIEWED — D13-w3e rb-fsm evidence (ORDERS c58ed614 16:50) — opened literally, one line per PNG

Served from the standalone build of tip c58ed614+ (one foreground build; consent seeded pre-paint,
barVisible false on all 15 step frames; probe clipPx 0 on all 15; MD5SUMS 16/16 md5sum -c OK).

## The kit rover (the D13 swap, seen in the pixels)
The rover on every surface is the rb-kit MobileRobotGlyph: a rounded 0.40 × 0.30 m chassis with the
dark side-wheel bar, one caster dot, the heading notch at the front and the lidar puck (circle + tick)
on top — §4.3's retired "box with two eyes" (RoverMini: a 44×24 rect on two wheels) appears NOWHERE.

- rbfsm-ar-1440-s1.png — the state map s1 (AR): five pills خامل/دورية/حاجز مرصود/تفادي/استئناف, the six
  rounded orthogonal transition arrows + the entry arrow into خامل, none active yet; no rover (moods step
  renders no robot — the law's site count matches); DWG RBT-03 · STATE MAP plate; clipPx 0.
- rbfsm-ar-1440-s2.png — s2 mission start (AR): the kit rover sits at the WEST end of the dashed patrol
  route heading EAST (notch + green tip right, lidar puck on top), «بدء المهمة» chip mid-flight riding the
  idle→patrol arrow (ghosted at its 0.9 s delay beat), خامل and دورية glowing; «مسار الدورية» label under
  the route; clipPx 0.
- rbfsm-ar-1440-s3.png — s3 event (AR): the rover FROZEN short of the obstacle, radar arcs sweeping out of
  its true centre (three concentric rings), the red ✗ detection mark on the obstacle, the freeze chip
  «يتجمّد: يستجيب لما الآن فقط» under the rover, the patrol→حاجز مرصود arrow fired in amber with the pill
  glowing; clipPx 0.
- rbfsm-ar-1440-s4.png — s4 react (AR): the amber obstacle box on the route, the violet detour drawn around
  it, «الطريق صار حرًا» chip riding, تفادي and استئناف glowing, «ينحرف حتى يصفو الطريق ثم يلتقط مساره» note
  under the strip; the rover is mid-ride at the settle instant (the accepted ridePose choreography pinned by
  rb-fsm.test.mjs — the glyph itself shows WHOLE in s2/s3 here and on the phone strip frames); clipPx 0.
- rbfsm-ar-1440-s5.png — s5 loop (AR): the map runs on the step clock, خامل glowing at this beat, the green
  footer chip «حالة واحدة في كل لحظة»; no robot on the loop step (map only); clipPx 0.
- rbfsm-en-1440-s1.png — s1 (EN): Idle/Patrol/Obstacle detected/Avoid/Resume, same arrows, none active; clipPx 0.
- rbfsm-en-1440-s2.png — s2 (EN): the kit rover at the patrol route's west end heading east, "mission start"
  chip riding the arrow, Idle/Patrol glowing, "patrol route" label; clipPx 0.
- rbfsm-en-1440-s3.png — s3 (EN): the rover frozen with radar arcs, the ✗ mark, "frozen: it answers only now"
  chip, the amber arrow fired into "Obstacle detected"; clipPx 0.
- rbfsm-en-1440-s4.png — s4 (EN): "path clear" chip, the violet detour around the amber box, Resume/Avoid
  glowing, "it swerves until the path clears, then rejoins its route"; rover mid-ride at the settle instant
  (same accepted choreography note); clipPx 0.
- rbfsm-en-1440-s5.png — s5 (EN): the map self-running, "one state at any instant" footer chip; clipPx 0.
- rbfsm-ar-390-s1.png — phone s1 (AR 390×844 DPR2): the authored stacked composition — the full map's five
  pills on the centreline at ≥ 15 px rendered with the elbow rails, the §8 narration card whole under the
  stage, stepper at the thumb; clipPx 0.
- rbfsm-ar-390-s2.png — phone s2: the zoom corridor strip below the pill map carries the KIT ROVER WHOLE
  (chassis ≈ 33 px on its smallest side, wheel bar + caster + notch east + puck), the «بدء المهمة» event
  chip fading in below the pills; narration quotes the 0.40 × 0.30 m chassis; clipPx 0.
- rbfsm-ar-390-s3.png — phone s3: the rover FROZEN on the strip beside the amber obstacle box with the red ✗,
  «حاجز مرصود» active in the full map; clipPx 0.
- rbfsm-ar-390-s4.png — phone s4: the strip shows the violet detour around the amber box, «الطريق صار حرًا»
  chip above it, تفادي active; rover mid-ride at the settle instant (accepted choreography); clipPx 0.
- rbfsm-ar-390-s5.png — phone s5: the map between hops (entry arrow visible top), §8 text whole, 5/5; clipPx 0.
- rb-fsm-loop-strip.png — the §6 loop strip: 8 frames at EVENLY spaced times (12 s period ÷ 8 = 1.5 s) of the
  AR ambient loop, SMIL clock paused + sought (the test hook §6 asks for), one row with an Arabic caption
  under each frame: t=0s خامل → t=1.5s خامل (بدء المهمة chip riding) → t=3s دورية → t=4.5s دورية + حاجز! chip
  → t=6s حاجز مرصود → t=7.5s تفادي → t=9s تفادي + طريق صافٍ chip → t=10.5s استئناف. One idea per cycle
  (state → event → state, L1), the active glow occupies exactly one pill per beat, the cycle visibly closes
  on the 12 s seam.
