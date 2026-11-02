# VIEWED — FL17 line 17 · rb-kinematics §5 audit (docs/evidence/FL17-rb-kinematics/)

Method per README: one scene per call, AR+EN 390×844 DPR2 plain + focus (the stage's own
ملء الشاشة affordance), every PNG opened, every digit/label quoted from the pixels and
cross-checked against scene-texts-<scene>.txt (DOM dump). Checklist = DIRECTOR.md §5
rb-kinematics block (B1 arcs/relative angles + readout-matches-drawing, B2 metres + axis
triad, B3 FK chain step, B4 one-joint loop) + line-17 frame (geometry/units/numbers true,
CI law green). Law: tests/ci/rb-kinematics.test.mjs, re-run at the wrap.

## s1 — meet: a chain of joints and links (step 1)

- ar-390 (plain): header «الروبوت» + «درجات الحرية وال…», stage title «درجات الحرية
  والحركة الأمامية», hint «من الكتف إلى اليد: وصلة صلبة، فمفصل، فوصلة، فمفصل سلسلة
  واحدة» (3 lines as drawn). The arm: hatched ground trapezoid = the fixed base, 3
  links, joints numbered «١» (ON the base joint, bottom) «٢» (middle) «٣» (top),
  two-finger gripper claw at the tip. Narration «سلسلة من المفاصل والوصلات» 1/6:
  «…الوصلات الثلاث أطوالها 0.42 و0.34 و0.23 م، فإذا بُسطت مستقيمة بلغ طولها
  0.42 + 0.34 + 0.23 = 0.99 م، والمسرح يقيس الوصلة الأولى بالأمتار: 0.42 م. خطأ
  شائع: ظنّ أن الوصلة تنثني…» — math TRUE (0.99 = the sum), units م. Progress 1/6,
  rightmost segment filled (RTL fill), chrome 1/6 · 1x.
- en-390 (plain): "DOF & Forward Kinematics", hint "from shoulder to hand / link,
  joint, link, joint / one stiff chain", same arm, joints "1" (base) "2" "3",
  narration "A chain of joints and links" 1/6: "the three links are 0.42, 0.34 and
  0.23 m, so" (cut at the card edge — rest below the fold, full text in the dump).
  Byte-same geometry as AR.
- ar-390-focus: the letterboxed full stage + legend card: «المقبض — الطرف الذي
  نحسبه»، «المفصل — هنا تولد الحركة»، «الوصلة — عمود صلب لا ينثني»، «القاعدة
  الثابتة»، and the dimension row drawn "l1 = ٠.٤٢ م" (teal bullet; Latin technical
  term l1 per R6, VALUE Arabic-Indic ٠.٤٢ + م — one digit system on the stage).
  DWG RBT-07 · DOF FK plate below.
- en-390-focus: same composition; legend "the gripper — the tip we compute / joint —
  where motion is born / link — a stiff rod, it never bends / the fixed base /
  l1 = 0.42 m".

Verdict s1 — §5 items served: geometry/units TRUE (links 0.42/0.34/0.23 m; the stage
callout pins l1 = ٠.٤٢ م matching link 1; fixed base drawn as a ground symbol; gripper
labelled the tip). Joints numbered from the base = the q1-at-base convention B1 needs.
OBSERVATION (owner debt, not §5): the §8 narration digits are LATIN in AR (0.42…) while
the stage draws Arabic-Indic — the D17/FL27-rb teaching-text lane (w5b), same class
disclosed in FL63 r2; internally consistent per label, R6's letter holds.

## s2 — dof: counting the independent motions (step 2) — checklist B1

- ar-390 (plain): stage draws the arm with a faint ARC stroke at joint «٢» (the beat
  caught mid-sweep; arc grows at the joint, on the joint), joints «١» «٢» «٣», ground
  trapezoid. Narration «عدّ الدرجات المستقلة» 2/6: «درجة الحرية حركة مستقلة واحدة،
  وتعدها بتجميد كل المفاصل وتحريك مفصل واحد فقط فيرسم قوسًا واحدًا. مثال بالأرقام:
  ثلاثة مفاصل ترسم ثلاثة أقواس بزوايا 42°و52°و−38° في هذه الوضعية، فيصعد العداد من
  1 إلى 2 إلى 3: ثلاث درجات حرية…» — the pose's three joint angles IN THE PIXELS:
  42°, 52°, −38° (negative = clockwise, CCW-positive per R4 math convention).
- ar-390-focus: DOF panel mid-count — chip "DOF" (Latin, D17 debt), counter «١»
  Arabic-Indic amber, «ثلاث حركات مستقلة = ثلاث درجات حرية», «قوس واحد لكل مفصل»;
  hint «جمّد الكل وحرّك مفصلًا واحدًا / قوس واحد / ثلاثة أقواس، إذن ثلاث درجات».
- en-390 (plain): "Counting the independent motions" 2/6: "three joints draw three
  arcs, at 42°, 52° and −38° in this pose, so the" (cut at card edge; full text in
  dump). Byte-same arm + arc.
- en-390-focus: DOF panel counter "1" mid-count, "three independent motions = three
  DOF", "one arc per joint"; hint "freeze all, move one joint / one arc / three arcs,
  so three DOF".

Verdict s2 — B1 arcs: ✓ arcs are drawn AT the joints (stroke visible at the moving
joint in all 4 frames, mid-grow), ONE arc per joint, counted one by one (counter «١»/1
mid-beat climbing to ٣/3 — the narration's 1→2→3). The three authored angles
42/52/−38° are stated in the narration for THIS pose; their drawn-vs-fk match is the
law's geometry block (cited at the wrap) and the relative-angle convention gets its
readout-matches-drawing check at s3.

## s3 — fk: angles in, position out (step 3) — checklist B1 readout-matches-drawing + B2

- ar-390-focus: the R4 money shot. Panel «موضع الطرف x , y» + chip «الموضع يخرج»; three
  θ rows drawn "θ1 | slider | ٤٢°", "θ2 | ٥٢°", "θ3 | −٣٨°" — Arabic-Indic digits + °,
  ONE digit system, θ names Latin (R6 technical terms); θ3's slider knob sits at the
  LEFT (negative) end. Result row «(٠.٤٢، ٠.٨١) م» amber + «من الإطار الأساسي،
  بالمتر» + «زوايا واحدة، وجواب واحد لا يتغير». Stage: little axis TRIADS at joints ١
  and ٣ (green y UP, red x RIGHT — R4 y-up), chip «الزوايا تدخل» pointing at joint ١.
- en-390-focus: "tool position x , y" / "position comes out", rows "θ1 42° / θ2 52° /
  θ3 −38°" (θ3 knob left), "(0.42, 0.81) m", "from the base frame, in metres", "one
  set of angles, one certain answer"; chip "angles go in" at joint 1; byte-same triads.
- r2 (ORDERS 06:58 item 2): r1's ar-390-focus drew the chip's arrow tip ON the badge ١
  circle (badge centre (178.66, 245.74), r 14; the old tip (186, 250) sat 7.9 px from
  the centre — the digit hidden). The arrow now stops 2 px short of the badge rim: new
  tip (169.29, 230.21), worst-case 18.0 px from the badge centre across the WHOLE
  REST→TARGET sweep. Both r2 focus frames show ١ / 1 fully drawn with the arrowhead
  clear of the rim; sliders ٤٢°/٥٢°/−٣٨° + «(٠.٤٢، ٠.٨١) م» byte-same as r1.
- ar-390 (plain) + en-390 (plain): narration «الزوايا في، الموضع خارج» 3/6 states the
  convention VERBATIM: «كل زاوية تُقاس عن الوصلة التي قبلها عكس عقارب الساعة، والمحور
  y إلى الأعلى» / "each angle is measured from the link before it, counter-clockwise,
  with y up" — B1's relative-angle rule in the teaching text. Second pose in the
  pixels: «تنتقل الزوايا من 42°و52°و−38° إلى 22°و36°و18°، فينتقل المقبض من
  (0.42، 0.81) م إلى (0.63، 0.67) م» (the AR pixel shows the pair visually
  bidi-flipped "(0.67، 0.63)" — first-read rightmost is x = 0.63, correct RTL reading
  order; DOM logical strings are (0.42, 0.81) → (0.63, 0.67) both langs, x first).
  The «خطأ شائع» teaches the trap: 18° is relative, real tilt 22 + 36 + 18 = 76° —
  arithmetic true.

Verdict s3 — B1 readout-matches-drawing: ✓ the drawn link 1 rises to the RIGHT at the
+42° row (q1 positive ⇒ rises right, exactly the §5 test), θ3 negative droops the last
link, slider knobs track the signs. B2: ✓ tool position in metres from the base frame
with the axis triads at the joints, y-up. Numbers hand-checked against fk(l = .42/.34/.23):
pose 1 ⇒ (0.417, 0.811) ≈ (0.42, 0.81) ✓; pose 2 ⇒ (0.625, 0.669) ≈ (0.63, 0.67) ✓.
Digit systems: stage panel Arabic-Indic in AR / Latin in EN, one system per card.

## s4 — chain: "FK is a chain of rotations" (step 4) — checklist B3 (the ADDED step)

- ar-390-focus (r2, landed): the term LEDGER — «سجل الحدود — المجاميع الجارية (م)» with
  all three rows LIT amber after the accumulation beat (the r2 harness presses Play,
  waits until every sum is drawn at effective opacity ≥ 0.9 with an on-stage rect, then
  pauses): "l1·cos q1 | (٠.٣٣، ٠.٢٦) م", "+ l2·cos(q1+q2) | (٠.٣٢، ٠.٦٠) م",
  "+ l3·cos(q1+q2+q3) | (٠.٣٧، ٠.٨٢) م" — Arabic-Indic digits + U+060C separator +
  م, ONE digit system, footer «y كذلك بـ sin». (r1 caught the pre-lit beat: the
  deep-link pauses at stepT 0, so every row drew «( — , — )» — disclosed in r1,
  re-shot landed in r2 per ORDERS 06:58 item 1.) Stage: the BASE FRAME triad at
  joint ١ labelled x (red) / y (green); hint «الحركة الأمامية FK سلسلة دوران /
  كل مفصل يدير الوصلات التي بعده / نجمع الحدود واحدًا واحدًا حتى موضع الطرف».
- ar-390 (plain): narration «الحركة الأمامية سلسلة دوران» 4/6 with the WORKED
  accumulation in the pixels: «عند 38°و54°و−14° تتراكم الحدود في 0.33: x: ثم
  0.33 − 0.01 = 0.32 ثم 0.32 + 0.05 = 0.37 م؛ وفي y: … 0.26 … 0.60 … 0.82» (bidi
  orders the RTL fragments visually; logical text in the dump). HAND-CHECKED against
  fk(l = .42/.34/.23) at (38°, 54°, −14°): x terms 0.331 → 0.331−0.012 = 0.319 →
  0.319+0.048 = 0.367 ≈ 0.33 / 0.32 / 0.37 ✓; y terms 0.259 / +0.340 → 0.598 /
  +0.225 → 0.823 ≈ 0.26 / 0.60 / 0.82 ✓. Every running sum true.
- en-390-focus (r2, landed): "the term ledger — running sums (m)", three LIT rows
  "l1·cos q1 | (0.33, 0.26) m", "+ l2·cos(q1+q2) | (0.32, 0.60) m",
  "+ l3·cos(q1+q2+q3) | (0.37, 0.82) m" (Latin digits, U+002C, m — one digit system),
  footer "y likewise, with sin"; base triad x/y labelled. Same landed protocol.
- en-390 (plain): "FK is a chain of rotations" 4/6: "the final position is a sum of
  three terms, because each joint turns everything after it: the direction of the
  second link is the sum of two angles, not its own angle alone. Worked example: at
  38°, 54° and −14° the" (cut at card edge; full text in dump).

Verdict s4 — B3: ✓ the step EXISTS with exactly the ordered content: three transforms
multiplying as ledger terms (the accumulated angles q1, q1+q2, q1+q2+q3 ARE "each joint
turns every link after it"), running sums that update TERM BY TERM (0.33 → 0.32 → 0.37
x; 0.26 → 0.60 → 0.82 y — all hand-verified), units م/(m), and the link-lighting beat
rides the same step (the (—,—) → values transition; the law's timing block cited at the
wrap). r1's deep-link frames held the pre-lit beat (stepT 0); the r2 landed frames
draw every running sum IN THE PIXELS — quoted above, cross-checked in the r2 section.

## s5 — workspace: the ring of reach (step 5) — geometry truth (line-17 frame)

- ar-390 (plain): the reach ring drawn as a semicircular envelope CENTRED ON THE BASE
  joint, chip «نطاق الوصول» at the edge, the folded arm inside. Narration «حلقة
  الوصول» 5/6: «نصف القطر 0.42 + 0.34 + 0.23 = 0.99 م؛ النقطة (0.63، 0.67) م تبعد
  0.92 م فهي داخل الحلقة، والنقطة (0.80، 0.80) م تبعد 1.13 م فهي خارجها مهما حرّكت
  المفاصل» — hand-checked: √(.63²+.67²) = 0.920 ✓ inside; √(.80²+.80²) = 1.131 ✓
  outside; R = the stretched sum ✓. (AR pair display bidi-flips as documented at s3.)
- ar-390-focus: the dimension bracket under the ground line drawn «R = ٠.٩٩ م»
  (green, Arabic-Indic value + م, Latin R per R6); legend «داخلها: كل ما يمكن بلوغه»
  (green) / «خارجها: مستحيل مهما جهدت» (red); value row «R | ٠.٩٩ م».
- en-390 (plain): "The ring of reach" 5/6: "the farthest point comes when the arm is
  stretched straight. Worked example:" (cut; full text in dump). Byte-same ring.
- en-390-focus: "the workspace" chip, "R = 0.99 m" bracket, "inside: everything
  reachable" / "beyond: impossible however hard you try", row "R | 0.99 m".

Verdict s5 — numbers/units TRUE (R = l1+l2+l3 = 0.99 m, both probe points' distances
exact to the stated precision), inside/outside semantics drawn and stated, ring centred
on the base joint, SI metres everywhere.

## s6 — why: six joints (step 6) — the FL63-r2 one-digit-system card

- ar-390-focus: DOF card — chip "DOF" (Latin, D17 debt), counter «٣» amber
  Arabic-Indic, readout drawn «٦ ← ٣» (٦ leftmost, ٣ first-read rightmost, ← pointing
  forward in the RTL reading) — ONE digit system in the card, the FL63-r2 accepted
  state; pairs x—R / y—P / z—Y (green left, violet right, dashed connectors).
- en-390-focus: counter "3", readout "3 → 6", same pairs. Byte-same geometry both
  langs.
- ar-390 / en-390 (plain): stage clips below the third pair (the r1/r2 disclosure);
  narration «لماذا ستة مفاصل؟» 6/6 / "Why six joints?" 6/6 — «مثال بالأرقام: 3
  للموضع + 3 للاتجاه = 6…» (Latin digits in the §8 text — the D17 lane debt,
  disclosed; internally consistent per label). Progress 6/6.

Verdict s6 — the DOF card carries ONE digit system per locale (Arabic-Indic AR / Latin
EN), 3+3=6 arithmetic true, position/orientation pairing drawn. Matches the accepted
FL63-r2 frames (docs/evidence/D/FL63/r2/after/, same build): re-shot here so the audit
folder is self-contained.

## loop — ?mode=loop: one joint at a time — checklist B4

- loop-ar-390 + loop-en-390 (the loop needs no focus shot — the stage IS the whole
  card): the ELBOW beat on film — joint ② carries the AMBER highlight ring, joints ①/③
  frozen, the caption strip under the stage reads «يلفّ المرفق وحده — والطرف يقوس حول
  المرفق» / "the elbow alone — the tip arcs about the elbow", the tip cursor (blue dot
  + arrow) rides the dotted reach ring, the faint dashed ARC about the elbow is the
  moving joint's own trace, chip "DOF 3", «نطاق الوصول»/"workspace". The narration
  states the spec VERBATIM: «ذراع بثلاثة مفاصل يلفّ مفصلًا واحدًا في كل مرة — الكتف
  يمسح نطاق الوصول، ثم المرفق يقوس، ثم الرسغ يدير — وقوس المفصل المتحرك يتبوّ أثناء
  دورانه» / "A three-joint arm moves one joint at a time — the shoulder sweeps the
  workspace, then the elbow folds, then the wrist turns — the moving joint's arc grows
  as it sweeps". «مباشر ∞»/"live ∞".

Verdict loop — B4: ✓ ONE joint at a time (the law pins it harder than the frame can:
"the three sweep supports are pairwise disjoint (one joint at a time, globally)" +
"exactly 6 of the 12 intervals move a joint (sweep-out + return per beat)" +
"ELBOW_REST/WRIST_REST == the frozen beat pivot fk(…)"), moving joint HIGHLIGHTED
(amber ring + its caption window, law: "each caption window sits inside its beat and
holds ≥ 2.5 s at full contrast"), arc GROWING (the dashed trace + "the sweeps actually
reach their peaks (max Q1 == Q1_PEAK …)"). The §5 complaint "today all three joints
move at once and nothing reads" is retired. The loop runs on ONE DUR clock: loop-one-
clock 45 concepts, 0 off-clock rows — "rb-kinematics: one period (24) covers 10 clock
site(s) across 3 file(s) — one clock" (FL23, kept green at this tip).

---

# AUDIT VERDICT — rb-kinematics §5 (FINISH-LINE line 17, w5c lane)

| §5 order | Pixels + law | Verdict |
|---|---|---|
| angle convention R4: angles relative to the previous link, arcs on the joints | arcs drawn AT the joints mid-grow (s2 frames); the §8 text states it verbatim («كل زاوية تُقاس عن الوصلة التي قبلها عكس عقارب الساعة») — s3; law: B2C == q1 / B3C == q1+q2 per sample (the counter-rotating badges ARE the relative convention) | TRUE |
| readout matches the drawing (q1 = +60° ⇒ link rises 60° right) | +42° row ⇒ link 1 rises RIGHT in all 4 s3 frames; θ3 −38° droops, slider knob left; law: sample.tipPx IS jointsPx[3]; REST_Q tool = (0.42, 0.81) recomputed | TRUE |
| tool position in metres from the base frame + little axis triad | «(٠.٤٢، ٠.٨١) م» + «من الإطار الأساسي، بالمتر»; green-y/red-x triads at joints ١ and ٣ (s3), labelled x/y base triad (s4); law: L_PX == LINKS_M · PX_PER_M (86.1/69.7/47.15) | TRUE |
| the added step "FK is a chain of rotations" | s4 EXISTS: term ledger l1·cos q1 / +l2·cos(q1+q2) / +l3·cos(q1+q2+q3), running sums 0.33→0.32→0.37 x and 0.26→0.60→0.82 y all hand-checked; law: CHAIN term numbers are 1, 2, 3 | TRUE |
| loop: one joint at a time, highlighted, arc growing | elbow beat on film (amber ②, caption «يلفّ المرفق وحده», dashed arc); law: pairwise-disjoint sweeps, frozen pivots == fk, peaks reached; ONE DUR clock (loop-one-clock 0 rows) | TRUE |
| geometry, units, numbers true (line-17 frame) | every number in every frame hand-checked vs fk: (0.42, 0.81), (0.63, 0.67), sums 0.99, distances 0.92/1.13, running sums; SI m/° everywhere, U+2212 minus pinned; law: 196 assertions green exit 0 at tip fce0868f | TRUE |

NO §5 row is broken for rb-kinematics. Owed debts observed (NOT §5, owners named): the
§8 narration digits are Latin in AR while stages draw Arabic-Indic — D17/FL27-rb lane
(w5b), per-label-consistent (R6's letter holds); the "DOF" chip stays Latin — D17 note
(the kit's own accepted state). The rb-kinematics half of line 17 is COMPLETE on this
evidence; the tick itself is the Director's.

Laws at tip fce0868f: rb-kinematics 196 green (law-rb-kinematics.txt) · loop-one-clock
45 concepts 0 rows (law-loop-one-clock.txt) · ar-digits GREEN incl. FL63-r2 L4
(law-ar-digits.txt).

---

# r2 — ORDERS 06:58 (4b738da6): both PARTIAL items closed

## 1) s4 ledger filmed LIT (item 1)

The r1 deep-link (?step=4) frames were paused at stepT 0, where MStepChain's
phase(i) = stepT > i/3 has fired zero times — every row drew the placeholder
«( — , — )». The r2 harness (shoot-scene-landed.mjs, committed here) presses the
player's OWN Play (aria «تشغيل» / "Play"), polls until ALL THREE ledger sums sit in
the svg text at effective opacity ≥ 0.9 (el + ancestors) with on-stage rects (the
w5b r3 lesson: textContent alone false-positives on opacity-0 nodes), then pauses
(«إيقاف مؤقت» / "Pause") on the landed frame — landedAtCapture:true both langs.

The drawn values, quoted from the zoomed pixel crop of the AR focus frame and
byte-identical in scene-texts-s4.txt:

- AR: "l1·cos q1" → «(٠.٣٣، ٠.٢٦) م» · "+ l2·cos(q1+q2)" → «(٠.٣٢، ٠.٦٠) م» ·
  "+ l3·cos(q1+q2+q3)" → «(٠.٣٧، ٠.٨٢) م» (digits U+0660–U+0669, separator U+060C,
  unit م)
- EN: "(0.33, 0.26) m" · "(0.32, 0.60) m" · "(0.37, 0.82) m"

Cross-check vs fk(CHAIN_Q = 38°/54°/−14°, l = 0.42/0.34/0.23): x 0.331/0.319/0.367 →
0.33/0.32/0.37 ✓; y 0.259/0.598/0.823 → 0.26/0.60/0.82 ✓ — the same numbers ORDERS
06:58 recomputes. Ledger title «سجل الحدود — المجاميع الجارية (م)» / "the term
ledger — running sums (m)" and footer «y كذلك بـ sin» / "y likewise, with sin"
unchanged from r1.

## 2) s3 arrow vs badge ١ — law row born RED → GREEN (item 2)

- RED (law-s3-arrow-red.txt): new section N in rb-kinematics.test.mjs re-derives the
  base joint's badge centre from the MOBILE module's own constants (M_AREA_Y 100 /
  M_AREA_H 328 / MARGIN 0.12 / pad 14 → fitView) + the kit's ArmGlyph badge geometry
  (r = max(6.5, max(7, 0.14·l·px)·0.62); badge circle r 14 at dist r+18 on the up-half
  perpendicular to link 1; pol() carries the y-flip) and holds BOTH arrow tips
  ≥ 16 px (rim 14 + 2 air) from the badge centre at 25 sampled poses of the
  REST→TARGET sweep. Born RED: worst 7.9 px — 2 rows FAILED, 200 assertions.
- Fix: the mobile s3 arrow tip (rb-kinematics-mobile-steps.tsx) moved (186, 250) →
  (169.29, 230.21), head rebuilt along the same bearing — 2 px short of the badge rim
  at REST, worst 18.0 px across the whole sweep. No other pixel moved: sliders
  ٤٢°/٥٢°/−٣٨°, readout «(٠.٤٢، ٠.٨١) م» / "(0.42, 0.81) m" byte-same as r1.
- GREEN (law-s3-arrow-green.txt): 200 assertions green, worst 18.0 px, exit 0.
  Sibling laws re-run at the same tip: ar-digits GREEN (incl. the FL63-r2 L4 pins).
- Re-shot AR+EN 390 (plain + focus) with the r1 protocol (shoot-scene.mjs); all four
  PNGs opened: badge ١ / 1 fully drawn, arrowhead clear of the rim.

## Author (item 3)

Commits from this entry on are authored Omar <omaroped1@gmail.com> — the clone's
git config user.name/email were Z User <z@container> before (ORDERS 06:58 item 3);
pushed history left unrewritten per the order.

Frames: rb-kinematics-{s3,s4}-{ar,en}-390{,-focus}.png (8) · MD5SUMS-r2.txt ·
harness: shoot-scene-landed.mjs · texts regenerated at r2: scene-texts-{s3,s4}.txt.
