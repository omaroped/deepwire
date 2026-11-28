# VIEWED — FL63-FSM (w2c5, ORDERS 22:40 — FINISH-LINE line 63 for rb-fsm)

Every frame below was shot this session against the real tree, consent
seeded BEFORE paint (the TermsBanner record via `addInitScript` — the
892d0a87 lesson: NO terms bar in any of the 40 frames, the pills strip is
clear edge to edge in all of them): `frames-red/*-before.png` at the
born-RED components (`d62f2fca^` — the files checked out at that state,
rebuilt standalone, BUILD_ID of this run), `frames-green/*-after.png` at
HEAD `d62f2fca` (the GREEN fix). 20 + 20 = 5 steps × AR+EN × 390×844 /
360×740, dsf 2; md5 uniqueness per dir in `MD5SUMS.txt`.

The defect (w8b's FL63 census: 62 px clip at 360x740, 16 px at 390):
`MFsmStage` rendered a visible 16 px title header + `DWG RBT-03 · STATE
MAP` tag INSIDE the bounded `.dw-stage-frame` window, above the svg. At
390 the EN title «State Machines & Behavior» wraps to TWO lines and
pushed the svg's bottom 15.1 px past the fold; at 360 the two-line
header (both locales) pushed it 61.4 px (AR) / 54.3 px (EN) past. The
AR 390 rows carried a one-line header and fit — the born-RED law run
was 15/20 (the census's "max clip" picks the worst locale per width).

## frames-red — the born-RED stage (the in-band header eats the fold)

- `rbfsm-en-390-s1-before.png` — the clearest 390 defect: two-line
  header + tag, then the map with «Resume» cut MID-PILL (its lower
  border and the machine card's bottom hairline sliced off).
- `rbfsm-en-390-s2-before.png` / `…s3-before.png` / `…s4-before.png` —
  the same two-line header; the corridor strip's bottom slice (15.1 px:
  the below-strip margin + the dashed route's lower air) cut — the
  rover / obstacle box sit right ON the cut edge.
- `rbfsm-en-390-s5-before.png` — the full map with «Resume»'s bottom
  edge sliced mid-pill again.
- `rbfsm-ar-390-s1..s5-before.png` — one-line AR header; the map and
  strip fit but tight (the born-red law PASSED these 5 rows, clip ≤ 1):
  the strip's bottom air shaved to the fold.
- `rbfsm-ar-360-s1-before.png` — the census's 62 px: two-line header
  «آلت الحالة والسلوك» + tag, then only THREE pills visible (خامل /
  دورية / حاجز مرصود); «تفادي» is a cut violet sliver (top arc of the
  pill) and «استئناف» is fully below the fold — while the caption
  promises خمس حالات on the map.
- `rbfsm-ar-360-s2-before.png` / `…s3-before.png` — pills visible (s3
  adds the «الحساس يرى حاجزًا» chip); the mission strip + rover (s2)
  and the obstacle box + frozen rover (s3) are FULLY below the fold.
- `rbfsm-ar-360-s4-before.png` — pills + both chips; the violet detour
  trapezoid cut to its top arc at the fold, obstacle box hidden.
- `rbfsm-ar-360-s5-before.png` — same as s1: three pills, «تفادي» a
  sliver, «استئناف» hidden.
- `rbfsm-en-360-s1-before.png` / `…s5-before.png` — the EN twins:
  two-line header, Idle/Patrol/Obstacle detected visible, «Avoid» cut
  mid-glyph, «Resume» fully below the fold (54.3 px over).
- `rbfsm-en-360-s2-before.png` — pills + the «mission start» chip; the
  strip and rover fully below the fold.
- `rbfsm-en-360-s3-before.png` — pills + chip; obstacle box + frozen
  rover below the fold.
- `rbfsm-en-360-s4-before.png` — pills + «path clear» / «route
  re-acquired» chips; the detour trapezoid cut to its top arc.

## frames-green — the fix: the svg owns the band (20/20)

The header left the band (title `sr-only`, a11y kept; the DWG tag moved
into the teaching panel head `FCapHead` — 15 px title + 12 px tag —
which renders inside the narration card BELOW the fold of its clamped
flow, the accepted rb-see-think-act MCapHead pattern; the visible card
head is the narration title + step counter). Layout, never a text
shrink: every authored viewBox unit and the 12 px floor untouched.

- `rbfsm-ar-390-s1-after.png` / `…s5-after.png` and
  `rbfsm-en-390-s1..s5-after.png` — the svg starts AT the section top:
  all five pills + both loop-back rails + the entry arrow fully
  visible; s1 shows the full map with air under «استئناف»/«Resume» (no
  mid-pill cut anywhere); s2 the mission strip + rover riding the
  dashed route fully inside; s3 the obstacle box + frozen rover inside;
  s4 the detour trapezoid + obstacle box + «الطريق صار حرًا»/«path
  clear» + «التقاط المسار»/«route re-acquired» chips inside with the
  dashed bottom edge visible; s5 the full closed map. Caption cards:
  «خمس حالات صريحة على الخريطة · 1/5», «انتقال بدء المهمة وانطلاق
  الدورية · 2/5», «الحدث الحساس يوقف الحركة فورًا · 3/5», «مناورة تفادي
  ثم استئناف المسار · 4/5», «إغلاق دورة الحالات وانتهاء المهمة · 5/5» —
  EN «Five explicit states on map», «Mission start and patrol rollout»,
  «Sensor event stops motion instantly», «Avoidance detour then route
  resumption» (two-line card title), «Closing the loop upon
  completion» — each with its narration clamped to whole lines.
- `rbfsm-ar-360-s1..s5-after.png` / `rbfsm-en-360-s1..s5-after.png` —
  the same completeness at 360 (the census's 62 px is gone): all five
  pills visible in every step, strips/rovers/boxes/chips/trapezoids
  inside the band, bottom edges with air. The 360 cards are tighter —
  s2/s4 titles wrap two lines and EN s3/s4/s5 show a ~4 px sliver of
  the teaching panel's top border peeking under the clamped narration
  (the below-fold MPanel card; the narration's own cut stays
  whole-line).

## laws on record (docs/evidence/D/FL63-FSM/)

- `law-red-born-red.txt` + `census-born-red.json` — born RED 15/20
  (en-390 ×5 svgOver 15.1; ar-360 ×5 svgOver 61.4; en-360 ×5 svgOver
  54.3; ar-390 ×5 born-fit), production-standalone run, consent seeded.
- `law-green-fix.txt` + `census-fix.json` — 20/20 PASS after the fix:
  every svg box inside the bounded window, 0 px hidden at rest, AR+EN ×
  390+360 × s1..5.
- rb-fsm static law 0 ✗ on the fix tree; tsc 0; eslint 0 on the touched
  files; `rb-fsm-phone-fit` wired PURE-APPEND at the END of `test:ci`.

## D13-SPLIT no-visual-change frames (frames-green2/, ORDERS adf1af60, shot 1406–1408Z, re-verified 1558Z)

After the rb-d13 file-budget split (rb-fsm-scene-mobile-steps.tsx 417 →
385 lines; the step data moved VERBATIM to the sibling
rb-fsm-scene-mobile-steps-data.ts, 61 lines) the rb-fsm phone
composition was re-shot at 390×844 DPR2 (isMobile, hasTouch), AR+EN ×
s1..s5, on the production standalone of the split tree (server
127.0.0.1:40909, build reused fresh). Consent seeded BEFORE paint on
every context (deepwire-terms-v1 via addInitScript); the shooter fails
closed if `[data-terms-bar]` ever appears — 0 hits on all 10 (probe
dump `rb-fsm-frames-split.json`: consent.barVisible false +
seededTerms "0" on every row; clipPx 0 and svgH 190.1 on all 10 — the
accepted 960×540 stage owning the band is untouched). Settle 2500 ms,
fonts ready.

1558Z RE-VERIFICATION (this section supersedes the 1412Z draft): the
shooter ran two passes and the second overwrote s2/s3/s4 AFTER the
first MD5SUMS.txt was written, so the draft's hash list was stale —
caught on re-verification, MD5SUMS.txt REGENERATED from the shipped
bytes, and the pixel diff re-run for all six differing pairs. Every
frame below was opened and read literally in this pass (all 10 split
frames + the 6 differing accepted counterparts).

Byte identity vs the accepted `frames-green/` set (fresh MD5SUMS):

- `rbfsm-ar-390-s1-split.png` — MD5 IDENTICAL to
  `rbfsm-ar-390-s1-after.png` (2bf98e0e…): full map, all five pills
  خامل/دورية/حاجز مرصود/تفادي/استئناف, entry arrow into خامل, elbows
  out the x=840 rail, both loop-backs, narration 1/5 «خمس حالات صريحة
  على الخريطة», no terms bar.
- `rbfsm-ar-390-s5-split.png` — MD5 IDENTICAL (09fee59f…): full map
  closing the loop, narration 5/5 «إغلاق دورة الحالات وانتهاء المهمة».
- `rbfsm-en-390-s1-split.png` — MD5 IDENTICAL (238b946d…): Idle/
  Patrol/Obstacle detected/Avoid/Resume full map, narration 1/5.
- `rbfsm-en-390-s5-split.png` — MD5 IDENTICAL (9534eb42…): full map,
  narration 5/5 «Closing the loop upon completion».

The six cells whose MD5 differs (s2+s3+s4, both locales — exactly the
steps whose compositions carry time-based animations at the capture
instant) were pixel-diffed against their accepted counterparts
(`pixdiff.json`, channel threshold 8/255); both sides of every pair
opened:

- ar s2: 10 changed px in bbox x 172–607, y 400–544 (DPR2) — a
  10-pixel sliver across a 435×144 box: the RINGED-PILL HALO pulse
  (دورية's animated focus ring) crossing the AA threshold at a
  different phase. Split and accepted `rbfsm-ar-390-s2-after.png`
  (both opened) show identical furniture — compressed map, patrol
  pill ringed, rover on the dashed route, narration 2/5 «انطلاق بدء
  المهمة وانطلاق الدورية».
- en s2: 17 px in the same pill-row bbox; split and accepted
  `rbfsm-en-390-s2-after.png` (both opened) identical furniture —
  same halo-pulse phase difference.
- ar s3: 1658 changed px in bbox x 357–422, y 672–738 (DPR2) ≈ a
  33×33 CSS patch centred on the frozen rover. Accepted
  `rbfsm-ar-390-s3-after.png` (opened) shows the identical furniture —
  amber ring on حاجز مرصود, frozen rover, amber box, red ✕, narration
  3/5 «الحدث الحساس يوقف الحركة فورًا». The patch is the RADAR-PING
  circle phase (motion.circle r 10→52 opacity fade, repeat Infinity,
  delay k·0.35) around the rover centre — animation PHASE, not layout.
- en s3: 1630 px in the SAME rover-centre bbox; accepted
  `rbfsm-en-390-s3-after.png` (opened) identical furniture — same
  ping-phase-only difference.
- ar s4: 5738 px in bbox x 143–668, y 432–600 (DPR2) = the strip's
  ride lane (CSS y 216–300). Split frame: violet ring on تفادي, detour
  trapezoid, amber box, «الطريق صار حرًا» chip in the band. Accepted
  `rbfsm-ar-390-s4-after.png` (opened): same furniture PLUS
  «النقاط المسار» (the evResume chip mid-flight at the right) — the
  accepted shooter's instant caught it alive. Chips/rover/detour-draw
  ride on delays 0.5–2.7 s; which of them is mid-flight at the capture
  instant is timing, not code.
- en s4: 8468 px in the same strip-lane bbox; split shows «path
  clear», accepted `rbfsm-en-390-s4-after.png` (opened) shows «path
  clear» + «route re-acquired» — the same evResume phase difference.

Proof shape: every changed pixel in all six pairs sits on a
time-based animation surface (ride lane chips, radar ping, ringed
halo) — s3/s4 wholly inside the strip's animation lane; s2 is a 10/17
px halo-edge sliver. The five pills, their labels, the entry arrow,
the map arrows, the panel head, hints and narration moved by nothing
the threshold can see (0 px outside those surfaces; 4 cells
byte-identical outright). The split is visually neutral — the
400-line budget fix changed no pixels of the accepted FL63-fsm
composition.

Laws on the split tree (this session): rb-d13 BORN RED on HEAD's
417-line file (`law-red-d13-split.txt`, exit 1, worst 417) → GREEN
after the split (`law-green-d13-split.txt`, exit 0, worst 385, 46
files ≤ 400 — the 400 limit itself untouched); rb-fsm.test.mjs exit 0
(`law-green-fsm-after-split.txt`); rb-fsm-phone-fit PASS 20/20
(`law-green-phone-fit-after-split.txt`, own standalone build); tsc 0;
eslint 0 on both touched files.

Disclosures: the 6 phase diffs are expected of any two captures of a
time-based composition (the accepted run's settle instant was not
recorded, so byte equality there is not attainable by construction);
the stale-hash incident above (second shooter pass after the first
sums — found and fixed in this pass, sums regenerated, diff widened
from 4 to 6 pairs, no claim was based on the stale hashes); the
first phone-fit re-run was SIGTERM-killed at a 300 s window (next
build unfinished) and re-run to completion in a 600 s window — PASS;
`data-terms` attr logged per frame in the probe JSON alongside the
bar-absence check; the pixel-diff uses a ≥8/255 channel threshold to
sit above AA noise.
