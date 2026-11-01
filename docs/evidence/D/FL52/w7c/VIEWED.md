# FL52-w7c — PNG proof, VIEWED honestly

16/16 frames READ frame-by-frame (this file is written from the pixels,
one line each). Build: the same standalone production build the 3 law
shards measured (tip 22fdbe8b); the only src commits between that build
and this tick (14841e93) are scene internals (dhcp/py-modules mobile
scenes) — the concept chrome the fit law measures is untouched by them.

Every frame shows, on ONE phone screen at 100 % zoom: the topic chip +
overlay chrome, the Guided/Loop pill band, the bounded stage frame fully
inside the viewport, the narration card with a visible floor of lines,
the grad-cap / feedback FABs, the progress band and the full dock
(prev / play / next / replay / speed / step counter). EN frames mirror
correctly (chip left, close right) with the exact catalog labels.

| frame | read |
|---|---|
| ar-390-router-switch.png | s3 scene fully framed (broadcast pill, fence, routers); narration «البث يصل إلى الجميع» ~7 lines; dock + FABs clean ✓ |
| ar-390-dns.png | s3 scene (resolver/root/TLD) framed; narration ~8 lines ✓ |
| ar-390-rb-fsm.png | 5 state pills + guard robot framed; narration ~8 lines ✓ |
| ar-390-py-loops.png | while-pill + count box framed; narration ~9 lines ✓ |
| ar-360-router-switch.png | frame on screen; scene's bottom hosts sit past the in-frame scroll line (tall-comp debt, below); narration 7 lines ✓ |
| ar-360-dns.png | frame on screen; in-frame scroll shows caption+resolver row only (tall-comp debt); narration 8 lines ✓ |
| ar-360-rb-fsm.png | frame on screen; 4 of 5 pills visible, 5th past the in-frame scroll (tall-comp debt); narration ~6 lines + 2-line title ✓ |
| ar-360-py-loops.png | frame on screen; title + while-pill visible (count box past the scroll line — tall-comp debt); narration 9 lines ✓ |
| en-390-router-switch.png | full s3 scene; narration 8 lines; dock mirrored ✓ |
| en-390-dns.png | caption header in-frame; scene rows visible; narration 7 lines ✓ |
| en-390-rb-fsm.png | all 5 pills fully visible; narration 7 lines ✓ |
| en-390-py-loops.png | while-pill + count box + checked-first lamp; narration 7 lines ✓ |
| en-360-router-switch.png | full scene minus bottom hosts past the in-frame scroll (tall-comp debt); narration 7 lines ✓ |
| en-360-dns.png | caption header (5-line EN title) framed; narration 7 lines ✓ |
| en-360-rb-fsm.png | caption + 4 pills visible (Resume past the scroll line — tall-comp debt); narration ~6 lines ✓ |
| en-360-py-loops.png | title + while-pill visible (tall-comp debt below); narration 7 lines ✓ |

Debt disclosure (scene owners', unchanged by this round): tall
portrait-authored scene compositions scroll at full scale INSIDE the
bounded frame (law rows carry debtTallComp) — the frame itself, the
narration and the controls always fit; the unit is never shrunk below
the 12 px / 44 px floors to force a fit.

## fit-r2 (Director IM 22:00 redraw queue — landscape class) — 8/8 READ

Build pair: before = the 22fdbe8b standalone (3457, 12.5rem narration share); after = the same tip + the 9.5rem 740-class share (3458). Both 360×740, deviceScaleFactor 2.

| frame | read |
|---|---|
| before/dns-360-ar.png | stage frame ≈136 px — caption header + resolver row only; the referral arrow and TLD server sit below the internal scroll line; narration ≈7 lines |
| after/dns-360-ar.png | FULL composition: caption + resolver + referral arrow + TLD server all inside the frame, no scroll; narration 3 full lines + a clipped 4th (floor ≥3 held); dock + FABs clean ✓ |
| before/dns-360-en.png | stage shows the 5-line EN caption header only; scene fully below the scroll line; narration 7 lines |
| after/dns-360-en.png | caption + Resolver row + referral arrow visible whole; narration 3 full lines + clipped 4th ✓ |
| before/rb-slam-360-ar.png | SLAM map cut at the believed-trail line — walls and trajectory below the scroll line; narration 7 lines |
| after/rb-slam-360-ar.png | FULL occupancy grid: walls, believed loop (orange), true trail (green dashes), robot edge — no scroll; narration 3 full lines + clipped 4th ✓ |
| before/rb-slam-360-en.png | map top sliver only; narration 6 lines |
| after/rb-slam-360-en.png | full map as in AR; narration 3 full lines + clipped 4th ✓ |

The narration share moved from 12.5rem to 9.5rem ONLY at 740-class heights (max-height 799.98px inside the phone-fit block) — the landscape law's one-line-lower rule; 844-class keeps the 4-line floor. No scene file touched; no floor shrunk (the law's F3 ≥3-line floor and the 12 px/44 px floors are unchanged and enforced).

## pyvars-redraw (the first portrait composition) — 8/8 READ

Before = the 390×680 canvas on the r2 build (3458); after = the redrawn 390×230 canvas (r3). All frames at ?step=3 (StepReassign), deviceScaleFactor 2.

| frame | read |
|---|---|
| before/py-variables-390-ar.png | 680-canvas: title + hint + code row visible, the x-box tag at the frame's cut line — the slot and everything below the internal scroll; narration ~8 lines |
| after/py-variables-390-ar.png | WHOLE composition: hint 2 lines + code row `x = 5 → x = 7` + the x-box (tag+slot) + DWG PY-01 · VARIABLES plate clear below; the amber 7 mid-flight above the tag (animation transient — it stamps dark in the slot at rest); narration ~8 lines ✓ |
| before/py-variables-390-en.png | same cut as AR before |
| after/py-variables-390-en.png | whole composition, EN labels clean; narration 7 lines ✓ |
| before/py-variables-360-ar.png | 680-canvas cut at 360: code row + box tag only |
| after/py-variables-360-ar.png | whole composition at 360 (svg 182.8 ≤ frame 184): hint, code row, box, plate — no scroll; narration 3 full lines + clipped 4th (floor ≥3 held) ✓ |
| before/py-variables-360-en.png | same cut as AR before |
| after/py-variables-360-en.png | whole composition, EN clean, plate clear of the slot; narration 3 full lines + clipped 4th ✓ |

No shrink: every authored size stays ≥ 16 u (≈ 13.5 px @360) and the steppers stay r=24 (≈ 44 px). The in-svg title row and the 190 u note card were re-homed (overlay chrome titles the lesson; the narration card carries the teaching text); the DWG plate stays via BlueprintFrame.
