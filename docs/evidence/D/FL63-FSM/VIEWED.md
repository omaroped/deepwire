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
