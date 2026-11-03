
## 2026-10-31T0029Z — the 41-concept eye census behind the FAB fix (Director 23:20 "start with Python")

All 12 contact sheets below were READ by w0 at 100 % (2-column grids,
labelled cells, AR UI): every phone-visible concept (41) × both gate
viewports, shot at ?step=3 with terms seeded, pre-fix build (tip 86c624d).

- docs/evidence/D/D18/land-census/844x390-py1.jpg  1bd323e9  (py-variables, py-types, py-operators, py-conditions, py-loops, py-lists, py-tuples, py-dicts)
- docs/evidence/D/D18/land-census/844x390-py2.jpg  f490986b  (py-sets, py-functions, py-oop, py-modules, py-files, py-exceptions, py-libraries)
- docs/evidence/D/D18/land-census/844x390-net1.jpg 067d8178  (dns, dhcp, firewall, http-https, ip-address, mac-address, osi)
- docs/evidence/D/D18/land-census/844x390-net2.jpg 2e4cea4f  (ports, subnetting, tcp-udp, tls)
- docs/evidence/D/D18/land-census/844x390-rb1.jpg  bae144c3  (rb-kinematics, rb-ik, rb-planning, rb-localization, rb-slam, rb-pid, rb-frames, rb-vision)
- docs/evidence/D/D18/land-census/844x390-rb2.jpg  71c37812  (rb-sensors, rb-fsm, rb-ros, rb-see-think-act, rb-actuators, rb-safety, rb-ai)
- docs/evidence/D/D18/land-census/740x360-py1.jpg  628f5b79
- docs/evidence/D/D18/land-census/740x360-py2.jpg  d733de09
- docs/evidence/D/D18/land-census/740x360-net1.jpg 38df3eea
- docs/evidence/D/D18/land-census/740x360-net2.jpg c7198cc8
- docs/evidence/D/D18/land-census/740x360-rb1.jpg  f3bfe088
- docs/evidence/D/D18/land-census/740x360-rb2.jpg  7f051e0f

Verdict (per sheet, eyes): composition sound everywhere — stage frame
intact and unclipped, stepper/play reachable, no horizontal overflow,
w1's new D15 py panel + variables table render inside the stage at both
viewports. ONE defect found: the fixed tutor FAB pill covering the
narration line-tails on EVERY concept (worst on py where narration is
longest) — fixed in 043443e with before/after PNGs above. Nothing else
to fix concept-by-concept; the law's 418 assertions agree on the pushed
tip (law-green-tip-043443e.txt + census-green-tip-043443e.json, 0
skipped, 41 × 2 × {L1, L2, L3, L4a, L4a-neg} + L4b×4 + L4c×2 + census×2).

## 2026-10-31T0115Z — ORDERS 00:29 PARTIAL verdict answered: the FAB band is now content-free (AR + EN re-shot)

The Director's 00:29 review accepted the lane but held 043443e PARTIAL:
the collapsed tutor FAB still covered narration line-tails at rest
(py-loops «ومصباح» cut) and the feedback pill sat on the scene's count
box corner. Fix (Director's padding option, airtight) — same landscape
block, globals.css only:

- `.dw-land-side-col` becomes the narration scroller: max-height
  `calc(100dvh - 140px)` (the SAME chrome budget the stage svg already
  uses, so column bottom = fold − 72px exactly) + `overflow-y: auto` +
  `overscroll-behavior: contain` + `padding-bottom: 4.5rem` — the
  Director's "FAB height + 16px" floor (44+16=60 ≤ 72). Nothing flows
  under the pills at rest OR while scrolling: the pills sit in a
  reserved, content-free band.
- `[data-feedback-fab]` (platform chrome, CSS-only here — the file is
  w7's): leaves the stage corner, sits beside the tutor FAB in the same
  band via `inset-inline-end: 4.5rem` (direction-correct in AR and EN),
  collapses to the 44 px icon circle (label + β badge spans hidden —
  aria-label keeps the name). The stage corner it vacated shows the
  zoom chip and scene content it used to cover.

Geometry proof (42 assertions, AR + EN × py-variables/py-loops/
py-functions): docs/evidence/D/D18/land-fab/fab-band-probe-844-ar-en.txt
— PASS (band below fold−72, side col ends above band, VISIBLE narration
rect (clipped to the scroller) clear of both FABs, stage clear of both
FABs, both pills 44 px).

Re-shot at 844×390, AR and EN, all read at 100 % (md5s):
- py-variables-844-after.png     dd0bf419   py-variables-844-en-after.png     73fe2903
- py-loops-844-after.png         b77067cf   py-loops-844-en-after.png         ccb1dbb3
- py-functions-844-after.png     3f54815a   py-functions-844-en-after.png     4784f3f6
(«ومصباح» line now INSIDE the scroller, reachable — never covered; the
count box corner clean; player + stepper + play untouched.)

Gates on the fix: d18-landscape PASS, d18-phone PASS (w7), a11y-chrome
PASS (w7), camera-hints 22 green (w6), p2-feedback-store PASS,
py-phone-focus-camera PASS, typecheck + lint clean.

## 2026-10-31T0330Z — round 2 (ORDERS 00:56 PARTIAL on a1cf5b4c): ONE 48px control row — narration >= 4 lines at rest, AR + EN re-shot

Your verdict held: the pills were clear, but at 844x390 the narration
scroller showed ONE line of lesson text at rest (measured 1.34 —
law-red-l5-narration.txt, 84 L5 failures, every concept). The controls
card (126 px: seek row + transport row) ate the column.

The fix (the Director's merge option): the player compresses to ONE
compact 64 px block — the segmented seek bar becomes a 6 px scrubber
strip riding the SAME 44 px transport row, the speed pill collapses to
its gauge icon (aria-label kept), step counter stays; narration card
padding/title tightened; the step title clamps to one line (the
robotics AR titles wrapped to 2 lines and ate exactly the 4th line).
The law's new L5 holds the floor: >= 4 lines at 844x390, >= 3 at
740x360. Law RED 84 (all L5, nothing else) -> GREEN: d18-landscape
PASS (512 assertions, 0 failures — L1..L5 x 41 of 45 concepts x 2 viewports
+ L4b/L4c + census), d18-phone PASS (w7), a11y-chrome PASS, typecheck
+ lint clean.

Re-shot at 844x390, AR and EN, all read at 100 % (md5s) — before top
row, after bottom row:
- py-variables-844-r2-before.png  9dc0e300   py-variables-844-r2-after.png   e05329f6  (1.34 -> 4.6 lines)
- py-loops-844-r2-before.png      80d31c83   py-loops-844-r2-after.png       808ea10f  (1.34 -> 4.6 lines)
- py-functions-844-r2-before.png  309524d3   py-functions-844-r2-after.png   43290367  (1.34 -> 4.6 lines)
- py-variables-844-en-r2-before.png 97099ce9 py-variables-844-en-r2-after.png 59a8a715 (1.37 -> 4.6 lines)
- py-loops-844-en-r2-before.png   79eb2233   py-loops-844-en-r2-after.png    abc0721d  (1.37 -> 4.6 lines)
- py-functions-844-en-r2-before.png 52cf5de7 py-functions-844-en-r2-after.png f4b59616 (1.37 -> 4.6 lines)

Probe JSONs: narration-probe-r2-before.txt / narration-probe-r2-after.txt
(player card 126 -> 64 px, para visible 38 -> 131 px = 4.6 lines at
lh 28.5, column still ends above the FAB band).

## 2026-10-31T0415Z — ORDERS 00:56 item 2: tutor FAB lifts above the thumb dock at 390 (router-switch s2)

The dock defect at 390x844: below md the player bar docks fixed to the
bottom edge (125 px); the fixed tutor FAB (bottom-5, z-40) floated OVER
its end-side controls — the fabdock probe measured the elementFromPoint
at the speed-pill centre resolving to the TUTOR FAB («المساعد الذكي»),
not the pill.

The fix (globals.css, one new portrait block): `[data-tutor-fab]`
bottom = calc(8.75rem + safe-area) = 140 px + safe — dock 125 px + 15 px
clearance. Scoped with body:has(): engages ONLY where the dock actually
renders (a .dw-land-player in the DOM = guided mode AND the side column
without max-md:hidden = phone-visible concept). phoneHidden concepts
(vpn/packets/nat — the dock is hidden with the column) and loop mode
(no dock) keep the FAB at bottom-5; landscape (max-height ≤ 500 px)
keeps its own FAB band via the min-height guard.

Measured after: FAB 652..704, dock 719..844 — 15 px clear; overlaps
dock/speed/counter all FALSE; the speed-pill centre hit resolves to
"speed-pill" again. The feedback FAB over the play button is UNCHANGED
— that half is w7's (feedback widget owner); msg sent.

Before/after read at 100 % (md5s):
- rs-s2-390-ar-r2-before.png 09563cf3 (FAB circle sits ON the 1x pill)
- rs-s2-390-ar-r2-after.png  2d4bcf49 (FAB above the dock; 1x + 2/5 clear)
Probe JSONs: fabdock-probe-r2-before/after.txt. Gates: d18-phone PASS
(w7), d18-landscape PASS, a11y-chrome PASS.

## ROUND 2c — settled re-shoot of the r2 «after» frames (ORDERS 02:16 open item), 2026-10-31T2222Z

The r2 «after» frames were shot MID-CROSSFADE: the old script paused ALL
animations 700 ms after load — framer one-shots froze at partial opacity
(empty vars table, empty call-site dock) and the washed page let the
backdrop «∞» peek through beside the code panel. Re-shot with
scripts/d18-land-r2-settled.mjs, the w2 way: deep-link ?step=3 (NAV-w8
birth step, no crossfade at mount) → seekFraction through the product's
own step-3 segment (local 0.7 → global 0.54; measured below the 3→4 flip
~0.569/0.586 on the live tip, both langs) → one-shot entrances play out
4.6 s (py-loops lamp flip needs ~4.2 s) → pause with the product's own
control (html[data-paused]) → GATE → re-verify → shutter.
Gate 6/6 PASS (narration-probe-r2-after.txt): step marker painted at
chain opacity ≥ 0.95, .dw-step-ghost empty, no dw-step-enter, counter
3/5 (×12 reads), narrationLines 4.6 on all six, py-functions
ribbonInDock true (AR+EN). Every frame read at 100 % against its
step-3 caption, AR and EN:

- py-functions-844-r2-after.png 6fe67dae — AR «الإرجاع ينهي التنفيذ»: return greeting row active, dead print("لن يعمل") dimmed, result ribbon «"أهلًا سارة"» DOCKED at the call-site with the green result check, note card result filled, verdict chips «return ينهي» + «ما بعده لا يعمل», narration 5 lines. No empty boxes, no stray «∞».
- py-functions-844-en-r2-after.png 3213542d — EN mirror, same settled state, 5 lines.
- py-variables-844-r2-after.png 677d881f — AR «إعادة الإسناد تستبدل»: x = 5 dimmed / x = 7 active, box shows 7, vars x → 7, «ماذا حدث للقيمة القديمة؟» card, 5 lines.
- py-variables-844-en-r2-after.png cd5206a5 — EN mirror.
- py-loops-844-r2-after.png b3995e69 — AR «ما دام الشرط صادقًا»: while line active, checked-first lamp DANGER, body box, count → 0 red, «عندما يصبح الشرط خاطئًا» pill, 5 lines.
- py-loops-844-en-r2-after.png cc156d0d — EN mirror.

The boxes being FILLED when settled confirms the s3 choreography is
healthy — the ORDERS 02:16 conditional («if still empty when settled,
a py-functions s3 defect for w1») does NOT trigger. The one-shot
entrances were never frozen: the settle wait replaces the blanket
getAnimations().pause() that caused the wash.

## D18-fit after-shots (FINISH-LINE §5 box 2 — one-screen portrait), 2026-10-31T2350Z

- fit-after-390-ar-router-switch.png 628bd481 — 390×844 AR, s3: stage (broadcast frame scene) fully on screen, the narration «البث يصل إلى الجميع» title + 5 lines visible above the dock, dock + segments + 1x + 3/5 in the thumb zone. The trio fits ONE screen at 100 % — no scroll, no zoom.
- fit-after-390-ar-py-functions.png 97deb24d — 390×844 AR, s3: the PORTRAIT-authored composition (390×680) renders at full authored scale inside the bounded stage (the rest pans INSIDE the stage — never shrunk, w7's ≥ 12 px scene text intact, d18-phone PASS), narration 5 lines, dock on screen. Disclosed debt: the tall py compositions want a shorter redraw (scene owners).
- fit-after-390-ar-ip-address.png 74d81843 — 390×844 AR, s3: wide 16:9 unrolled composition fits whole, narration ≥ 5 lines, dock clean.
Law: tests/ci/d18-fit.test.mjs born RED 176 rows (390: narration 0.5–2.7 lines under the dock, stage under the dock at 360; docs/evidence/D/D18-fit/law-red-*.txt + fit-census-red.json) → GREEN after the portrait block (globals.css, explicit height math) — F1 stage on screen, F2 controls on screen + centre-hit (feedback-FAB covers attributed to w7 per ORDERS 00:56, never silent), F3 narration ≥ 4/3 lines, F4 no overlap, F5 no h-scroll. Wired append-only at the END of test:ci. Neighbour gates on the pushed tree: d18-phone PASS, d18-landscape PASS, scene-overlap PASS, a11y-chrome PASS.
