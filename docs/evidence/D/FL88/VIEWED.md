# FL88 VIEWED — the player chrome as DRAWN (FINISH-LINE line 88 lane, w5b)

> REV 3 — the TRANSPORT ROW across the REMAINING TRACK (Director 00:20,
> 7a52a280 ACCEPTED): pixel proof so far covered robotics (rb-frames) and
> python (py-variables); this phase adds ONE concept from the other track
> — networking — ip-address, deep-linked /ar/networking/ip-address?step=3,
> AR+EN x 1440x900 / 390x844 / 360x740, over the standalone production
> build of the tip 12ee4fd9 (BUILD_ID nxHHX01FmaRPocx4p-_lH, port 3311).
> 12 files: 6 clean-load full frames fl88tr-ip-address-s3-{ar,en}-{390,
> 360,1440}.png + 6 transport-row ZOOMS fl88tr-...-bar.png. Each zoom is
> a clip of the MEASURED transport union box (pills group + prev + next +
> the visible N/M counter, rects from transport-probe.json captured in
> the same session) at deviceScaleFactor 2. At 1440 the ip-address
> narration card puts the transport row ~36 px below the 900 fold (probe
> y1 936.4 > 900), so the zoom first scrolls the row to the viewport
> bottom edge and re-measures (zoomProbe) — the full frames stay the
> untouched clean load. Take history, disclosed: run 1 wrote no frames —
> the probe template emitted a broken regex (single-escaped backslashes
> inside a JS template literal -> /matrix(([^)]+)))/ -> SyntaxError on
> every page.evaluate; fixed by double-escaping); run 2 shot all 12 but
> its 1440 bar clips caught the pills row ONLY (the .dw-land-player bbox
> is the pills row alone at desktop — the controls row was cut); run 3 is
> the final take (union-box clip + the 1440 scroll-into-view). MD5SUMS
> stays append-only, 75 lines: every take's line kept, closed by the
> final 12-line block for the shipped files (tail -12 | md5sum -c - :
> 12 OK); the 10 earlier fl88tr lines are superseded/duplicate takes of
> the same filenames, the 41 pre-fl88tr lines (pills 14 + arrows 26 +
> heading 1) unchanged and still verifying. ZERO source files touched
> this phase — the chrome fix is 536a28c3, already accepted; no scene
> files opened.

## ip-address (networking, «عنوان IP» / "IP Address") — AR

- fl88tr-ip-address-s3-ar-390.png — the deep link opens STRAIGHT on step 3 «النظام الثنائي» (counter 3/5 in both the narration card and the bar — no wrong-step flash): the stage paints the binary cell row (weights 128/64/32/16 over 8/4/2/1, cells lit at 8 and 2, «8 + 2 = 10» sum panel, plate DWG NET-01 · IP ADDRESS, «عنوان IP — 192.168.1.10»), tabs «حلقة متحركة / جولة مؤقّتة», top bar «عنوان IP» + the «الشبكات» chip. Transport bar, fixed bottom: pill row — the TWO RIGHT pills filled accent orange, the THREE LEFT empty beige (probe: step-1 track left 308 -> right 378 = the RIGHTMOST track, order right->left الخطوة 1..5 من 5; filled pills frac 1 with edgeGapRtl 0 = the fill hugs the RIGHT edge; the three unfilled tracks carry their whole gap on the LEFT — edgeGapLtr 70 — i.e. right-anchored at frac 0 too). Controls right->left as drawn: [prev ▷| MIRRORED — points RIGHT toward the earlier steps][play ▶ orange][next |◁ MIRRORED — points LEFT, the way progress grows][restart ↺]; probe rects prev cx 356 / next cx 256, both mirror=true; the counter 3/5 sits beside the 1x pill at the LEFT end. Zoom fl88tr-ip-address-s3-ar-390-bar.png shows the row at 2x: right two pills orange, |◁ left of the play, ▷| rightmost.
- fl88tr-ip-address-s3-ar-360.png — the same page at 360x740: identical chrome state — 2 right pills filled (step-1 track right edge 348, filled frac 1 gapRtl 0, unfilled gapLtr 64), prev cx 326 / next cx 226 both mirrored, counter 3/5 at the left end. Zoom -bar.png confirms.
- fl88tr-ip-address-s3-ar-1440.png — the desktop layout: browser-chrome plate «deepwire://networking/ip-address/visualizer», the binary row full-width (8 cells, 8 + 2 = 10 panel, «البِتات المضاءة تجمع لتكوِّن 10»), the «النظام الثنائي» narration card 3/5 at the bottom-left (RTL-first) column, and the transport pills row at the viewport bottom edge: the TWO RIGHT pills filled, three left beige (step-1 track right 1259 = rightmost; prev cx 1237 / next cx 1137, both mirror=true). At 900 tall the controls row sits ~36 px below the fold — the ZOOM scrolls it into view: fl88tr-ip-address-s3-ar-1440-bar.png reads [1x][3/5] at the left end, then right->left [restart ↺][next |◁ pointing LEFT][play ▶ orange][prev ▷| pointing RIGHT, rightmost] — prev RIGHT of next, both mirrored, fills right-to-left, naked-eye confirmed.

## ip-address — EN (the mirror)

- fl88tr-ip-address-s3-en-390.png — the deep link opens on "The binary reality" 3/5: the same binary stage in EN ("IP Address — 192.168.1.10", "Lit bits sum up to 10", "8 + 2 = 10", Networking chip). Pill row mirrored: the TWO LEFT pills filled orange, three right beige (step-1 track leftmost at left 12; fills frac 1 with edgeGapLtr 0 = left-anchored). Controls left->right as drawn: [prev |◀ UNMIRRORED — points LEFT][play ▶][next ▶| UNMIRRORED — points RIGHT][restart ↺]; probe prev cx 34 / next cx 134, mirror=false both; counter 3/5 beside 1x at the RIGHT end. Zoom -bar.png confirms at 2x.
- fl88tr-ip-address-s3-en-360.png — the same mirror state at 360x740: 2 left pills filled (gapLtr 0), prev cx 34 / next cx 134 unmirrored, counter right. Zoom -bar.png confirms.
- fl88tr-ip-address-s3-en-1440.png — desktop EN: plate «deepwire://networking/ip-address/visualizer», "The binary reality" card 3/5 at the bottom-RIGHT column, transport pills at the bottom edge — TWO LEFT filled (step-1 leftmost at 181), prev cx 203 / next cx 303 unmirrored; the zoom fl88tr-ip-address-s3-en-1440-bar.png (scrolled into view) reads left->right [prev |◀][play ▶][next ▶|][restart ↺] then [3/5][↗ 1x] at the right end — the exact LTR mirror of the AR row.

## What this take establishes (line 88, per Director 00:20)

Every track now carries AR+EN x 1440/390/360 transport-row pixel proof,
deep-linked at step 3, read literally against the pixels: robotics
rb-frames + python py-variables (REV 2, 7a52a280, ACCEPTED) and now
networking ip-address (this REV). In AR the progress fills right-to-left
(the filled set grows from the RIGHT edge; every pill's fill anchors
right, edgeGapRtl 0), prev sits RIGHT of next, both icons mirrored so
next |◁ points LEFT the way progress grows, and the counter mirrors to
the left end; EN is the exact mirror. The chrome is the ONE shared player
+ stage chrome (fix 536a28c3) — no per-scene code, no scene files touched.


> REV 2 — the ARROWS + STEPPER phase (Director 22:20, "the rest of it"):
> every line below was read against the pixels of the named PNG (all 12
> fl88arw-* frames opened) and against the measured DOM geometry in
> arrows-probe.json (transport prev/next rects + computed icon mirror,
> the 5 pill tracks, the visible counter, the focused-deck pair, and the
> keyboard-run counter transitions — captured in the same session as the
> screenshots). Take history, disclosed: run 1's chrome probe was dropped
> by the string-eval defect (page.evaluate never CALLS a string arrow
> with its arg — the same defect the law hit first), frames + keyboard
> runs fine (arrows-probe-run1.json); run 2's frames were shot AFTER the
> maximize/Escape + step-key dance and the stage painted blank / the
> caption went stale (arrows-probe-run2.json); run 3 is the final take —
> the clean-load frame FIRST, then the deck probe, then the keyboard run.
> The MD5SUMS ledger keeps all 41 lines append-only; the CURRENT files
> verify against the final 12 (tail -12 | md5sum -c - : 12 OK); the 26
> earlier lines are superseded takes of the same filenames + the 14
> pills-lane lines (unchanged, still verifying).

## rb-frames (robotics, «الإطارات المرجعية» / "Coordinate Frames") — AR

- fl88arw-rb-frames-s3-ar-390.png — deep-linked 3/5, born paused. The scene paints whole: the transform-chain panel (T_world_base · T_base_camera · T_camera_ball = T_world_ball with the Arabic-Indic metre pairs), the «العالم» chip, the P readout; the narration card reads «الشجرة تضرب التحولات» at 3/5. The pill row: the THREE LEFT pills empty beige, the TWO RIGHT pills filled accent orange (probe: step-1 track left 308 → right 378 = the RIGHTMOST track; tracks right→left labelled الخطوة 1..5 من 5). The transport row, right→left as drawn: [prev ▶|][play][next ◀|][restart ↺] — the prev control is the RIGHTMOST of the pair and its glyph is MIRRORED (points RIGHT toward the earlier steps), the next control sits LEFT of it, glyph MIRRORED (points LEFT toward the next step); probe rects: prev cx 356, next cx 256, both mirror=true. Counter 3/5, 1x. The keyboard run, measured after the frame: ArrowLeft advanced 3/5→4/5, ArrowRight returned 4/5→3/5 — the deck RUNS right-to-left, the fix of law commit 536a28c3 (RED census 2c72e69a: ArrowLeft went BACK to 1/5 on every concept).
- fl88arw-rb-frames-s3-ar-360.png — the same page at 360×740: identical chrome state (2 right pills filled, transport prev-right/next-left both mirrored, counter 3/5); the scene panel clips a touch lower (the العالم chip's top edge at the fold) — chrome cells all green in the law at this width.
- fl88arw-rb-frames-s3-ar-1440.png — the desktop layout: the stage column carries the full chain scene (العالم → القاعدة → الكاميرا → الكرة with R·t tokens, DWG RBT-09 · FRAMES plate, 100% chip); the side column's player shows the same 2-right-filled pill row; probe at 1440: prev cx 1237 / next cx 1137 (next LEFT of prev), both mirrored, deck measured under the maximize toggle: floating prev at the RIGHT edge (cx 1402, mirrored) and next at the LEFT edge (cx 38, mirrored) — exactly the AR pointing.

## rb-frames — EN (the mirror)

- fl88arw-rb-frames-s3-en-390.png — "Coordinate Frames", 3/5, "The tree multiplies transforms". The pill row mirrors: the TWO LEFT pills filled orange, three right beige (step-1 track leftmost, order left→right 1..5). The transport, left→right as drawn: [prev |◀][play ▶][next ▶|][restart ↺] — prev LEFTMOST, next RIGHT of it, BOTH UNMIRRORED (prev points LEFT, next points RIGHT — the LTR run); probe: prev cx 34, next cx 134, mirror=false both. The keyboard run: ArrowRight advanced 3/5→4/5, ArrowLeft returned — EN runs left-to-right (the RED census had ArrowRight going BACK to 1/5 — the old EN branch was inverted outright).
- fl88arw-rb-frames-s3-en-360.png — the same mirror state at 360×740: 2 left pills filled, transport prev-left/next-right unmirrored, counter 3/5.
- fl88arw-rb-frames-s3-en-1440.png — desktop EN: the world/base/camera/ball chain scene, the side column's pill row 2-left-filled, narration "The tree multiplies transforms" 3/5; deck pair under the toggle: prev at the LEFT edge (cx 38), next at the RIGHT edge (cx 1402), unmirrored.

## py-variables (python, «المتغيرات» / "Variables") — AR

- fl88arw-py-variables-s3-ar-390.png — deep-linked 3/5 paused: the reassignment scene paints whole («إعادة الإسناد لا تجمع ولا تعلّل — تستبدل فقط», the x = 7 stamp with the old 5 below, the المتغيرات readout panel, DWG PY-01 · VARIABLES); narration «إعادة الإسناد تستبدل» 3/5. The chrome: THREE LEFT pills empty, TWO RIGHT filled; transport prev-right/next-left both mirrored (prev cx 356, next cx 256); counter 3/5; keyboard run ArrowLeft 3/5→4/5→3/5.
- fl88arw-py-variables-s3-ar-360.png — the same state at 360×740: 2 right pills filled, mirrored transport, 3/5.
- fl88arw-py-variables-s3-ar-1440.png — desktop AR: the x = 5 / x = 7 assignment rows, the tag box, the 7 bubble, المتغيرات panel; the side column's pills 2-right-filled; probe prev cx 1237 / next cx 1137 both mirrored; deck prev RIGHT (cx 1402 mirrored) / next LEFT (cx 38 mirrored).

## py-variables — EN (the mirror)

- fl88arw-py-variables-s3-en-390.png — "Variables", "Reassignment replaces" 3/5: the SAME scene in English (x = 7 stamp, variables panel, PY-01 plate). The pill row: TWO LEFT filled, three right beige; transport prev-LEFT (cx 34, unmirrored) / next-RIGHT of it (cx 134, unmirrored); counter 3/5 right side; the keyboard run ArrowRight 3/5→4/5→3/5.
- fl88arw-py-variables-s3-en-360.png — the same mirror state at 360×740.
- fl88arw-py-variables-s3-en-1440.png — desktop EN: the reassignment scene, the side column's pills 2-left-filled, narration "Reassignment replaces" 3/5; deck prev LEFT (cx 38) / next RIGHT (cx 1402), unmirrored.

## what the frames prove together

The AR chrome POINTS and RUNS right-to-left on every measured surface —
the transport pair, the icons, the stepper order, the focused-deck pair,
and the actual keydown run — EN mirrors it left-to-right, and every cell
is pinned by the law at all three widths on all 45 concepts
(fl88-rtl-arrows-stepper: RED 139 → GREEN 0).

---

# FL88 VIEWED (REV 1, kept verbatim below) — the player segment pills as DRAWN (ORDERS 18:40 lane, w5b)

> REV 1 — every line below was read against the pixels of the named PNG
> (all 15 files opened: 12 full frames + 3 nine-x pill crops) and against
> the measured DOM geometry in pills-probe.json (per-pill track/fill rects
> captured in the same session as the screenshots, 2 s settle). The player
> bar in every frame: 5 segment pills (the seek row), then 1x / n/5 / restart
> / prev / play / next. AR pages have dir=rtl, EN dir=ltr, as measured.

## rb-frames (robotics, «الإطارات المرجعية» / "Coordinate Frames") — AR 390

- fl88-rb-frames-s1-ar-390.png — deep-linked 1/5, born paused (the player shows the play triangle). The pill row draws FIVE EMPTY pills (probe fracs [0,0,0,0,0]) — at step 1 zero pills are completed, so zero are filled; the counter reads 1/5. Stage: the room frame with the two live P readout chips (amber «P في إطار العالم» and violet «P في إطار الكاميرا», AR-Indic numeral pairs) and the hint «نقطة واحدة ثابتة وقراءتان حيّتان».
- fl88-rb-frames-s3-ar-390.png — deep-linked 3/5, born paused. The pill row draws the TWO RIGHTMOST pills FILLED (accent orange) and the three LEFT pills empty; the 9x crop fl88-rb-frames-s3-ar-390-pills9.png shows the split literally: three beige pills left, two orange right. Probe: fracs [1,1,0,0,0], the filled pills' fills hug their tracks' RIGHT edges (edge gap 0.0 px both). Counter 3/5. N−1 = 2 completed pills, anchored to the right edge — the RTL reading.
- fl88-rb-frames-s5-ar-390.png — deep-linked 5/5, born paused. FOUR RIGHT pills filled, the LEFTMOST empty (fracs [1,1,1,1,0], right-edge gaps 0.0 px). Counter 5/5. N−1 = 4, right-anchored.

## rb-frames — EN 390 (the mirror)

- fl88-rb-frames-s1-en-390.png — 1/5 paused: five empty pills (fracs [0,0,0,0,0]); counter 1/5.
- fl88-rb-frames-s3-en-390.png — 3/5 paused: the TWO LEFT pills filled, three right empty; crop fl88-rb-frames-s3-en-390-pills9.png shows two orange left, three beige right. Probe fracs [1,1,0,0,0], LEFT-edge gaps 0.0 px. The exact LTR mirror of the AR row.
- fl88-rb-frames-s5-en-390.png — 5/5 paused: four LEFT pills filled, rightmost empty (fracs [1,1,1,1,0], left-edge gaps 0.0 px).

## py-variables (python, «المتغيرات» / "Variables") — AR 390

- fl88-py-variables-s1-ar-390.png — 1/5 paused: five empty pills (fracs [0,0,0,0,0]). Stage: editor «X = 5», tag box x, value box 5, المتغيرات table x→5, plate DWG PY-01 · VARIABLES.
- fl88-py-variables-s3-ar-390.png — 3/5 paused: two RIGHT pills filled, three left empty (fracs [1,1,0,0,0], right-edge gaps 0.0 px). Stage: X = 7 replacing 5 (the old 5 sinks below the empty box).
- fl88-py-variables-s5-ar-390.png — 5/5 paused: four RIGHT pills filled, leftmost empty (fracs [1,1,1,1,0]); the 9x crop fl88-py-variables-s5-ar-390-pills9.png shows one beige left, four orange right. Stage: x = 3, y = 100, print(x + y), the live sum x+y ١٠٣ panel, steppers −/+ and −٥/+٥.

## py-variables — EN 390 (the mirror)

- fl88-py-variables-s1-en-390.png — 1/5 paused: five empty pills.
- fl88-py-variables-s3-en-390.png — 3/5 paused: two LEFT pills filled, three right empty (fracs [1,1,0,0,0], left-edge gaps 0.0 px). Stage: x = 7 replaces the wiped 5.
- fl88-py-variables-s5-en-390.png — 5/5 paused: four LEFT pills filled, rightmost empty (fracs [1,1,1,1,0]). Stage: x = 3, y = 100, print(x + y), sum 103, steppers −5/+5.

## The invariant as drawn (this is the law's claim, now with pixels)

For every AR step N on both concepts: exactly the N−1 completed pills are
filled, they are the RIGHTMOST pills of the row, and every fill hugs its
pill's RIGHT edge (measured gap 0.0 px). EN mirrors: leftmost block,
left edge. The played state (current pill mid-fill hugging the locale
edge) is pinned by the law's F rows and recorded in law-born.txt.

## The 18:40 disagreement, on the record

The order cites rb-frames-s3-ar-390 "at 3/5 the two LEFTMOST pills are
filled". Both shipped versions of that file (ed39119a r3, 18dd7720 r4)
draw the two filled pills at the two RIGHTMOST positions — this lane
re-verified the old evidence byte-for-byte from git (9x crops of both are
quoted in the claim wip c5ba73cb) and the live tip draws the same. The
finding's side does not reproduce anywhere measurable; the law therefore
BORN GREEN over already-correct chrome (120/120, law-born.txt) — the
rtl-progress-stepper L77 model. Nothing in the player or any shooter was
changed; rows may only grow.
