# VIEWED — RB3-w5: the rb-fsm event-chip stage-fit frames (ORDERS 05:45/07:24)

16 frames, every one opened and caption-checked. before = the pre-fix tree
(CHIP_RX [820,840], EN evSee "sensor sees an obstacle", evAvoidCmd "avoid command");
after = the fix (CHIP_RX [780,796] + EN "obstacle seen" / "avoid cmd"; every AR label
untouched). Shot with the plateau detector — the screenshot lands when the chip's
ride pauses (its rightmost authored position) — on `bun next dev -p 3210`, cookie
accepted, goto→reload so the framer clock restarts warm (the rides otherwise finish
behind a 30–90 s dev compile). `?step` is 1-indexed for rb-fsm (footer N/5).

## before/ (8)

- fsm-s2-ar-390.png — s2 2/5 «انتقال بدء المهمة وانطلاق الدورية»; chip «بدء المهمة» rides at «دورية»'s row, fully inside (the law's PASS at 934.0); caption «ينتقل بدء المهمة: من «خامل» إلى «دورية»…» matches; the rover sits on the dashed route.
- fsm-s2-en-390.png — s2 2/5 "Mission start and patrol rollout"; chip "mission start" at the Patrol pill's row, its right edge grazing the stage boundary (the law's FAIL at 967.2); caption "a command arrives and the first transition fires: idle to patrol, onto the route" matches.
- fsm-s3-ar-390.png — s3 3/5 «الحدث الحساس يوقف الحركة فورًا»; chip «الحساس يرى حاج…» CLIPPED at the right edge (989.3 — the w0 finding, AR side); caption «الحساس يرى حاجزًا — الحالة تنقلب فورًا إلى «حاجز مرصود»» matches; the ✗ sits on the obstacle box, the rover frozen.
- fsm-s3-en-390.png — s3 3/5 "Sensor event stops motion instantly"; chip "sensor sees an obs…" CLIPPED (1066.2 — the w0 finding); caption "the sensor sees an obstacle — the state flips instantly to obstacle-detected" matches.
- fsm-s4-ar-390.png — s4 4/5 «مناورة التفادي ثم استئناف المسار»; chip «الطريق صار ح…» CLIPPED (966.0); caption «أمر التفادي ثم «الطريق صار حرًا» — فيلتقط مساره من جديد» matches; the violet detour + box drawn.
- fsm-s4-en-390.png — s4 4/5 "Avoidance detour then route resumption"; chip "avoid comman…" CLIPPED (993.6); caption "the avoid command, then path-clear — it picks its route back up" matches.
- fsm-desk-s3-ar-1440.png — the desktop s3 map (1440): the five pills, frozen rover + ✗, «يتجمّد: يستجيب لما الآن فقط»; caption matches; the transient riding chip was NOT caught in frame (see disclosures).
- fsm-desk-s3-en-1440.png — the desktop s3 map, same settled phase; caption matches; the transient chip likewise not in frame.

## after/ (8)

- fsm-s2-ar-390.png — chip «بدء المهمة» further inside (pause 796); captions identical to before.
- fsm-s2-en-390.png — chip "mission start" clearly inside the stage (923.2 ≤ 952); captions identical.
- fsm-s3-ar-390.png — chip «الحساس يرى حاجزًا» COMPLETE (945.3 ≤ 952) — the AR text never changed; the window pull alone fixed it; captions identical.
- fsm-s3-en-390.png — chip "obstacle seen" COMPLETE (931.6) beside the "Obstacle detected" pill; the shortened label still says the caption's fact; every other caption identical.
- fsm-s4-ar-390.png — chip «الطريق صار حرًا» COMPLETE (922.0); captions identical.
- fsm-s4-en-390.png — chip "avoid cmd" COMPLETE (899.0); the caption keeps the full sentence "the avoid command, then path-clear…".
- fsm-desk-s3-ar-1440.png — the same settled desktop map as before (AR bytes untouched; the md5 pair differs only by the ride phase).
- fsm-desk-s3-en-1440.png — the riding chip VISIBLE mid-ride above «Obstacle detected»: the new "obstacle seen" text on desktop, inside the stage; the caption and every pill identical to before.

## Disclosures (honest, none hidden)

- The desktop pair's before frames caught the SETTLED phase (the transient 12-u chip not in frame in AR or EN-before); the after-EN frame did catch the chip. The desktop composition itself is byte-stable across the fix (no desktop constant or AR text changed) — the desktop chip texts change only during the ride.
- The 390 frames show the known chrome items (the tutor FAB + «بيتا»/BETA pill over the narration tail — w7's open item; the cookie banner was accepted before the reload, so it is absent here).
- Dev-mode compiles ran 20–90 s per route (teammates active on the shared box); the goto→reload flow was used so every frame catches the chip's true ride from a fresh warm mount. Plateau detector: opacity ≥ 0.9 + right edge stable ×2 ticks, x > 0 (excludes Chip's off-screen measurement clone).
- The scene-overlap 57-pin and rb-d13 budgets were re-run green on the fixed tree; typecheck + lint 0 errors.
