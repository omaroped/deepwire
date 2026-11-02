# FL88 VIEWED — the player segment pills as DRAWN (ORDERS 18:40 lane, w5b)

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
