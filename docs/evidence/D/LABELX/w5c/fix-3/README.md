# fix-3 — the tick-heading round (Director IM 01:42; ORDERS d6476521 redo)

## the rejected fix, redone
ac3fb5c5 clamped the TickCloud tip's x and y independently — a tip
clamped on one axis bends the drawn heading and the tick lies about the
measured angle. The redo solves the ray-box EXIT PARAMETER s ∈ [0, 1]
and scales TICK_LEN by it: every tick is shortened ALONG ITS OWN
HEADING, the direction stays exact, the tip stays inside ROOM_BOUNDS
(rb-localization-scene-parts.tsx).

## the probe could finally measure
The wired law's PROBE had dropped the fl18 signature's parameter
(fl18-net line 100: `function probe(optsArg)`) — the in-page body
referenced the free variable and threw on every call, so the law as
wired could never measure a single row. RESTORED (`function
PROBE(optsArg)`), the call sites pass the opts object, and the law
grew rb-localization + rb-planning (classes B+C, ORDERS d6476521) plus
the x-letter presence assertion for rb-frames (ORDERS 22:37 item 1 —
a hide is not a fix), scoped to the room-stage steps s1/s2/s4.

## the first real measurements → five new robotics classes, all fixed
- rb-localization phone: the bare 40 u landmark digits sat under the
  tick cloud (sw 1.4), the sense rays (1.6), the belief ellipse /
  resample ticks (1.0) and the pulse rings — the digits now ride
  amber-ringed CARD PLATES and the landmarks render AFTER the ink
  (paint-order occlusion — the accepted ray-label pill idiom).
- rb-localization desktop: the sense rays ran to the beacon centres and
  clipped the id digits — the rays stop 13 px short (RAY_STOP), trimmed
  along their own heading.
- rb-frames phone: the world-frame x letter (the 22:37 REOPENED hide)
  now renders past the x arrowhead, below the floor wall — and the
  probe caught the s4 parked-B pose putting «camera» ON «P» (6 u apart)
  with the camera→P sight line clipping the label's corner: P drops
  below-right of the ball, the camera lane lifts 12 u, the s4 note
  slides left (law E 284 green).
- rb-planning (desktop + phone, first measured): the A/B letters rode
  under the step ink — s1's ghost route ended in the «A» box, s4's
  parked robot drew its axle across it, the phone ring's bottom arc
  crossed the low-riding letter. The badges now carry OPAQUE CARD DISCS
  and render AFTER the ink on both canvases; the s1 ghost trims both
  ends 0.4 cell; the phone ring r30 → 32 (the centred letter's box
  clears the ink by ~2 u).
- rb-ai phone: the two card arms rendered 16 u joint badges at the
  ~0.37 stage scale (~6 px — the D13 textsize class) and the elbow's
  «2» badge sat ON the folded arm — badges={false} (the accepted D13
  phone pattern).
- rb-kinematics s1 (the class-D node law's own air check, run while
  banking): the d6e7f0d5 respace overshot — the oneAnswer line sat 0 px
  from the card's bottom border. The trio respaced 575/599/622 →
  572/595/618 (the AR-descender-safe 23 u pair gaps kept); 229 green.

## the chrome exclusion, disclosed
The DWG caption rows («DWG RBT-09 · …» vs the title block's own border,
s3+s4 @1440) are stage.tsx BlueprintFrame internals — the SHARED CHROME
OWNER's lane (the law header's documented scope). The law now skips the
`dwg-title` text; the rows are flagged to the Director in REPORTS for
the chrome owner. The census runner stays pure measurement.

## verification on the final builds
- the labelx law: 15 chunked runs (5 concepts × 3 widths × ar+en, the
  opt-in driver knobs; CI runs the full corpus) — GREEN 0 rows each
  (law-after-*.txt + law-after-abc.txt).
- the census re-run (rb-localization + rb-planning): 0 finding rows at
  1440 / 390 / 360 (census-after-*/).
- 50 AFTER frames (after-*.png) opened literally (VIEWED.md),
  MD5SUMS-after-frames.txt 50 rows `md5sum -c` OK; build NL1we5E2qRjN9ZGwK3VzA
  (the 10-minute tool window forced the standard build into next's own
  --experimental-build-mode compile|generate pair — the same pipeline,
  split across two calls; CI keeps `bun run build`).
- rb-frames.test.mjs 284 green; rb-kinematics.test.mjs 229 green;
  rb-planning.test.mjs + rb-localization-filter.test.mjs green; tsc 0;
  eslint 0 on every touched file.
