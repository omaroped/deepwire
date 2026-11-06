# VIEWED — FL63-r9 rb-actuators phone-fit: the 20 AFTER frames (AR+EN × 390/360 × s1..s5)

Shot by `shoot-act-fit.mjs` on the production standalone of this tree at the GREEN fix
54d4e664 (re-authored by layout at the accepted MStage+MPanel pattern — never a shrink).
The shooter asserts the law's own contract per frame before shooting: stage-frame
`clip ≤ 1` and svg `svgOver ≤ 0.5` at first view, and pins the visible-band numbers into
MD5SUMS.txt (390: svg 190.1 css, clip 0, svgOver −48.9 · 360: svg 173.3 css, clip 0,
svgOver −9.8 — the RED birth's 353–357 px overflow class is gone in all 20).
`timeout 60 md5sum -c` over the 20 frame rows (clean `md5  name` pairs extracted from
the annotated MD5SUMS.txt): **20/20 OK**. Every frame below was opened before writing.

## after/ (20 frames, one per step per locale per width)

- `after/rbact-s1-ar-390.png` — opened. s1 AR @390: the machine chain البطارية → الضبوط → المحرّك → العجلة with its icons and connector arrows all inside the bounded stage band; the كهربائي | ميكانيكي dashed dividers whole; MPanel below carries «المشغّلات وتحويل الأمر إلى حركة» + the الفكرة narration, whole lines; player chrome (dots, globe, جولة مُوَجَّهة/حلقة متكرّرة, ⤢, pips, play bar) intact; 1/5.
- `after/rbact-s1-en-390.png` — opened. s1 EN @390: battery → driver → motor → wheel chain inside the band, electric | mechanical dividers whole; MPanel «Actuators converting command to motion» + The idea prose; chrome intact; 1/5.
- `after/rbact-s1-ar-360.png` — opened. s1 AR @360: the same chain whole at the narrower width (svg 173.3 css, clip 0), labels البطارية/الضبوط/المحرّك/العجلة complete, narration visible; header title shows the standard ellipsis «المشغّلات و…»; the toolbar ⤢ button at the far RTL end is cut by the right viewport edge (see chrome note).
- `after/rbact-s1-en-360.png` — opened. s1 EN @360: chain whole, labels complete, narration visible, ⤢ fully visible with margin; header ellipsis «Actuators &…» standard; 1/5.
- `after/rbact-s2-ar-390.png` — opened. s2 AR @390: the DC cross-section — القطبان الثابتان (violet, N/S poles marked), الفرشات، العمود، ملفّ الدوار — with the leader lines and the wheel + PWM square-wave scope all inside the band; MPanel «محرك التيار المستمر ودواجب التشغيل» whole; 2/5.
- `after/rbact-s2-en-390.png` — opened. s2 EN @390: stator magnets / brushes / rotor coil / shaft labeled cross-section + wheel + PWM scope inside the band; MPanel «DC motor and duty cycle» whole; 2/5.
- `after/rbact-s2-ar-360.png` — opened. s2 AR @360: cross-section, pole letters N/S, labels and PWM scope whole at 173.3 css, narration visible; ⤢ chrome cut as noted.
- `after/rbact-s2-en-360.png` — opened. s2 EN @360: cross-section labels complete, PWM scope inside the card, narration visible, ⤢ fine; 2/5.
- `after/rbact-s3-ar-390.png` — opened. s3 AR @390: the servo — المحرك الصغير، علية التروس، مقسّم الزاوية، عمود الخرج — gear-train cutaway + angle dial + pulse scope inside the band; MPanel «محرك السيرفو وتحديد زاوية الموضع» whole; 3/5.
- `after/rbact-s3-en-390.png` — opened. s3 EN @390: motor / gear train / potentiometer / output shaft labels whole, dial + pulse scope in-card; MPanel «Servo motors and target angle» whole; 3/5.
- `after/rbact-s3-ar-360.png` — opened. s3 AR @360: servo cutaway whole, dial and scope inside the card, narration visible; ⤢ chrome cut as noted.
- `after/rbact-s3-en-360.png` — opened. s3 EN @360: labels complete, dial + scope in-card, narration visible; 3/5.
- `after/rbact-s4-ar-390.png` — opened. s4 AR @390: the stepper — أسنان الثابت، قطبا الدوار، العمود — N+S toothed rotor + dial + the step-pulse train with its dotted baseline, all inside the band; MPanel «المحرك الخطوي وحساب الخطوات المنفصلة» whole; 4/5.
- `after/rbact-s4-en-390.png` — opened. s4 EN @390: stator teeth / rotor poles / shaft labels whole, step train in-card; MPanel «Stepper motors and discrete steps» whole; 4/5.
- `after/rbact-s4-ar-360.png` — opened. s4 AR @360: rotor, dial, pulse train all inside the card, narration visible; ⤢ chrome cut as noted.
- `after/rbact-s4-en-360.png` — opened. s4 EN @360: labels complete, step train in-card, narration visible; 4/5.
- `after/rbact-s5-ar-390.png` — opened. s5 AR @390: the rover (body, 4 +marked wheels, antenna mast with ball) centered in the stage band with air around it; MPanel «اختيار المشغّل المناسب لكل مهمة» whole; 5/5.
- `after/rbact-s5-en-390.png` — opened. s5 EN @390: rover centered, whole; MPanel «Selecting the right actuator type» whole; 5/5.
- `after/rbact-s5-ar-360.png` — opened. s5 AR @360: rover whole inside the band, narration visible; ⤢ chrome cut as noted.
- `after/rbact-s5-en-360.png` — opened. s5 EN @360: rover whole, narration visible; 5/5.

## out-of-lane observation (disclosed, routed to its owner)

The player toolbar's ⤢ (expand) button, at the far RTL end, is cut by the right viewport
edge in AR @360 in all five AR-360 frames (AR's wider segmented labels «جولة مُوَجَّهة /
حلقة متكرّرة» push it out; AR @390 has margin, EN @360 is fully visible). This is shared
player chrome, not the rb-actuators stage composition this law owns — the shooter's pinned
stage metrics (clip 0, svgOver −9.8 @360) are unaffected and the machine band is whole in
every frame. Left untouched here for the chrome owner; disclosed in the commit message.

## verdict

The RED birth b6562eab's overflow class (svg 592.8/541 css tall, frame hiding 353–357 px
on all 20 phone surfaces) is closed in all 20 AFTER frames: the composition fits its
bounded first view at 390 and 360, AR and EN, s1..s5, with the teaching prose living in
the MPanel below the band.

---

# ADDENDUM — the s5 family-label follow-up (Director 19:40, after the b7ffbda3 ACCEPT)

The s5 caption + panel pills CLAIM the mix («يمزج الثلاثة» / «mixes all three») and the
DESKTOP StepChoose already draws the three job chips onto the rover — but the MOBILE
composition carried the families only as HTML pills BELOW the band. New born-RED law
`tests/ci/rb-actuators-s5-labels.test.mjs` (RED banked `s5-labels-law-red.txt`: 12/12 rows
red, exit 1 — the stage svg drew ZERO <text>): each corpus jobDc/jobServo/jobStepper
string must be an on-stage 40 u text in its family colour (net-cyan/net-amber/net-green),
the MCutLabelM idiom, fail-closed, AR+EN × 390/360 at ?step=5.

GREEN: three MCutLabelM labels onto the mobile stage (servo → camera wedge, stepper →
mast axis, DC → the axle line under the ground); first pass re-shot after moving the DC
label 735→705 (EN@360's closing «(N20)» kissed the card's inner edge — now clear air;
the re-shot 4 are the banked frames). GREEN banked `s5-labels-law-green.txt`: 12/12 ✓,
0 red, exit 0 on the fresh standalone of this tree; the wired rb-actuators-phone-fit law
re-run on the same build: PASS 20/20 (band unchanged — svg 190.1 css @390 / 173.3 @360,
clip 0). Gates: tsc 0, eslint 0 on the touched file (323/400 lines).

## after/ s5-labels (4 frames, each opened before writing)

- `after/rbact-s5-ar-390-labels.png` — opened. The rover now carries its three families ON stage: «مفصل الكاميرا — سيرفو (SG90)» in amber top-left with a dashed leader into the camera wedge; «محور الصاري — ستيبر (28BYJ-48)» in green with a leader past the puck's lower edge onto the mast; «عجلات القيادة — DC (N20)» in cyan below the ground line with a leader to the axle line clear of the tick band. All three whole, no clip, the panel pills unchanged below.
- `after/rbact-s5-en-390-labels.png` — opened. Same three in EN: "camera joint — servo (SG90)" amber, "mast axis — stepper (28BYJ-48)" green, "drive wheels — DC (N20)" cyan — the caption's «the real robot mixes all three» now visible on the robot itself.
- `after/rbact-s5-ar-360-labels.png` — opened. All three labels whole at 360, leaders clear, the amber and green rows separated, cyan inside with air; band unchanged (173.3 css, clip 0).
- `after/rbact-s5-en-360-labels.png` — opened. All three whole at 360; "drive wheels — DC (N20)" holds clear air to the card's inner edge (the first-pass kiss at x≈955 u was the reason for the 705 re-aim).

Shooter `shoot-act-s5-labels.mjs` (exits 1 unless exactly 4 frames), checksums
`after/s5-labels-MD5SUMS.txt` (4 lines, md5-verified OK), accepted 20-line MD5SUMS.txt
byte-untouched. The law is NOT wired yet (package.json untouched — pure-append wire only
once ordered, the lane's own precedent).

# ADDENDUM 2 — the 21:00 wire order + the 20:20 leader nit (supersedes the 19:40 addendum's close)

The 19:40 addendum's last line ("the law is NOT wired yet") is retired here. The 20:20
nit ("end the drive-wheels leader ON the wheel, not on the ground dots") is fixed in the
same commit: the DC leader tip moved (471, 442) → (499, 438) — ON the rear wheel disc
(wheel centre (499, 430), r 21.7 u; the tip rides 8 u below the centre, well inside the
disc), clear of the ground line (y 430) and its tick band (y 425..431); the leader's last
dashes land ON the wheel in every frame below. The scene comment's own truth updated with
the tip coords. The label itself never moved (705, 500) — only the leader endpoint.

THE WIRE (Director 21:00): ` && bun tests/ci/rb-actuators-s5-labels.test.mjs` appended as
a STRICT TAIL APPEND to test:ci after the then-last link ip-address-sum-fit.test.mjs
(numstat 1/1, JSON valid, 191 links, nothing else in the manifest touched). The law
re-run ON THE WIRED TREE against a fresh standalone build of it (BUILD_ID
JwrqZgUY_ugsMXPX8Jl4R, server restarted on 4311): banked `law-wired.txt` — 12/12 ✓,
0 red, exit 0. HONESTY NOTE: the first pass of this evidence rode a build started with
SW_KILL=1 (the build's sw-kill step stubbed the committed public/sw.js in the standalone
copy — a tree-vs-HEAD deviation this lane does not accept) and on the pre-rebase parent;
the standalone was rebuilt clean (no SW_KILL) on the rebased line and the law + shooter
re-run on it — THREE clean builds across the push-race rebases (parents ed231bcd /
ea7a7e99 / 5d87cf8e at bank time): every rebuild returns law exit 0 and the SAME four
frame md5s (deterministic render); the later rebase commits touched only foreign lanes
(w8b's http-https scene) — the rb-actuators src, the wire line and the law bytes never
moved, so the banked pixels are this tree's pixels: the law exit 0 again and the 4 frame md5s are
BYTE-IDENTICAL to the opened frames above (889e7204…/2e99bbf7…/1f26cdaf…/9d43cceb…) —
the banked pixels are the committed tree's pixels.

## after/ s5-labels RE-SHOT (the same 4 filenames, replaced in place, each opened before writing)

- `after/rbact-s5-ar-390-labels.png` — opened. md5 889e720452da899cb1c4d689db41d9ef. The three families ON stage, band metrics svg 190.1 css / clip 0 / svgOver −48.9; the cyan «عجلات القيادة — DC (N20)» leader now climbs up-left from the label and its final dashes land ON the rightmost wheel disc — the tip reads as touching the wheel itself, the ground tick dots to the leader's right untouched.
- `after/rbact-s5-en-390-labels.png` — opened. md5 2e99bbf73a163d60f3427cd87da59f59. Same in EN ("drive wheels — DC (N20)"): dashed leader terminates ON the wheel, clear of the ticks; amber camera-joint and green mast-axis leaders unchanged.
- `after/rbact-s5-ar-360-labels.png` — opened. md5 1f26cdafc71c2352f302ed834fed7876. At 360 (svg 173.3 css / clip 0 / svgOver −9.8) the tip crop shows the leader's last dashes ON the wheel's lower-right disc; ticks clear.
- `after/rbact-s5-en-360-labels.png` — opened. md5 9d43cceb899247435fcb4435a82016e8. Same at EN 360 — tip ON the wheel, the closing «(N20)» still holding its clear air at the card's inner edge.

`after/s5-labels-MD5SUMS.txt` refreshed in place (4 lines, md5-verified OK via the
hash+name columns); the accepted 20-line MD5SUMS.txt byte-untouched. The shooter, law
strings/fills and every other label position are byte-identical to the accepted 2b4a7bac
state — the only pixel deltas are the DC leader's endpoint. The VIEWED typo fix
(«الثنائبان»→«الثابتان») already rides the pushed 2b4a7bac; this push carries the wire +
leader fix + this addendum.
