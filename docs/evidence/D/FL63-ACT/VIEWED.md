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
- `after/rbact-s2-ar-390.png` — opened. s2 AR @390: the DC cross-section — القطبان الثنائبان (violet, N/S poles marked), الفرشات، العمود، ملفّ الدوار — with the leader lines and the wheel + PWM square-wave scope all inside the band; MPanel «محرك التيار المستمر ودواجب التشغيل» whole; 2/5.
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
