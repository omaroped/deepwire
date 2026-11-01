# VIEWED — FL27-rb evidence (w0b)

Every PNG below was opened by w0b at 100 % and read against the step caption, the
scene composition and the generated record. Counts match the files: **56 PNGs = 28
fulls (390×844 DPR2, s2 per concept × AR+EN) + 28 narration crops**; MD5SUMS.txt
carries all 56 lines. Step choice: **s2 uniformly** (the worked-example step — the
w3e FL27-net convention; the LAW proves every step's fields, the PNGs prove the
rendering). Server: standalone build at 127.0.0.1:3107 (chromium_headless_shell-1234
reinstalled after the sandbox restart — same disclosed incident class as FL53).

Evidence-set amendment (disclosed): the first pass shot s5 at 390 and 1440; at 390
the player card folds mid-s5 (the card shows ~6 lines) and a 1440 fullPage pass only
adds beige (the page does not scroll — the panel is the scroll container), so NEITHER
carries the s5 tail as pixel proof. Retired, not committed. The committed set is the
ACCEPTED w3e convention (s2 uniform, 390 full + card crop; the spans below the fold
are law-proven, not pixel-proven).

Composition (all 28 fulls): AR pages carry the all-Arabic chrome (الروبوتات chip،
حلقة مفكّرة، حلة مفكّرة، السابق، مستوى، دقائق) and the step card anchored below the
sticky header (title + 2/5); EN pages mirror with English chrome (Robotics chip،
Guided/Loop، Share feedback، AI tutor). Stage compositions match each step's scene:
planning grid with A/B and two walls; sensors encoder wheel + داخل الجسد/proprioceptive
badge; ros the /camera→/image→/planner wires at ٣٠ هرتز / 30 Hz; actuators the motor
cutaway (القطبان الثابتان، ملفّ الدوّار، العمود، الفرشات / stator magnets، rotor coil،
shaft، brushes) + the scope; frames the room with point P; fsm the five-state map
(خامل/دورية/حاجز مرصود/تفادي/استئناف — Idle/Patrol/Obstacle detected/Avoid/Resume);
ik the two-link arm l1 = 0.50 م / l2 = 0.40 م; pid the setpoint-vs-measured chart with
فجوة الخطأ / the error gap; sta the vacuum + box + !; loc the landmark particles
cloud; slam the 24-beam lidar fan; ai the simulation trail + flag (داخل المحاكاة /
inside simulation); safety the تعاون zone ring; vision the numbered pixel grid with
كاشف الحواف / edge detector. No prose English in any Arabic card; Latin tokens render
as bidi-isolated literals; the player-card fold truncates every card mid-text (the
visible region ends inside the worked example) — the remaining spans (خطأ شائع،
في الواقع، the s5 quiz) are LAW-proven (fl27-rb-teaching 14/14 PASS), exactly the
w3e disclosure.

Per-file lines (crop = the card text read against the caption; full = page composition):

- rb-planning ar crop: «الحدود المفتوحة والمغلقة» — الفكرة + **على المسرح الحدّ الأمامي
  يغمر الشبكة طبقةً بعد طبقة، والمقياس يعدّ أمامكم مغلقة ومفتوحة، وفوق الخلية المختارة
  تُقرأ قيمتا g وh** + مثال (f = g + h معزولة). en crop: idea span (On stage below the
  fold). fulls: AR/EN pages compose, chrome matches.
- rb-sensors ar crop: «المشفّر وعد دورات العجلة» — الفكرة + **على المسرح كل دورة عجلة
  تدفع نقرات معدودة، والشريحتان تقرآن الممشى والسرعة أمامكم — حسّ داخلي بلا عين** + مثال
  (0.06 م، 12 نبضة). en crop: "On stage every wheel revolution pushes ticks while the
  chips read travelled and speed in front of". fulls: encoder wheel 0 ticks both langs.
- rb-ros ar crop: «الأسلاك المسمّاة» — الفكرة + مثال (/image ينقل 30 صورة…، /cmd_vel…) —
  ros s2 carried على المسرح pre-weave (سلكان على المسرح…); no new span was needed here.
  en crop: "two wires on stage: /image carries 30". fulls: the three topic chips + ٣٠
  هرتز / 30 Hz.
- rb-actuators ar crop: «محرك التيار المستمر وواجب التشغيل» — الفكرة + **على المسرح
  الواجب يفتح فيسرع الدوران أمامك، والمعاين يقرأ الموجة نفسها التي يقودها**. en crop:
  "On stage the duty widens and the spin speeds up in front of you, while the scope".
  fulls: motor cutaway labels match the narration's own terms.
- rb-frames ar crop: «التحويل: ترجمة ودوران» — الفكرة (T_base_camera معزولة) + **على
  المسرح شريحا التحويل تقرآن الإزاحة والدوران بين الإطارين، والسارية تحمل الميل أمامكم**
  + مثال («إزاحة…). en crop: "On stage the transform's two chips". fulls: room + point P.
- rb-fsm ar crop: «انتقال بدء المهمة وانطلاق الدورية» — الفكرة + مثال (0.40 × 0.30 م) —
  **DISCLOSED: my s2 على المسرح span sits below the card fold in the AR crop** (the
  law pins it: fl27-rb-teaching rb-fsm AR row green). en crop: "On stage the command
  arrives and the first transition" — VISIBLE. fulls: the five-state map, AR names over
  EN names.
- rb-ik ar crop: «مثلثٌ وقانون جيوب التمام» — الفكرة + **على المسرح المثلث يُحل أمامكم
  خطوة بخطوة: d على اللوحة ثم γ ثم زاويتا المفصلين** + مثال (0.38 م و0.28 م — d ≈ 0.47 م،
  cos معزول). en crop: "On stage the triangle solves in front of you step by step: d on
  the panel, then γ, then the two joint angles." fulls: l1/l2 labels match.
- rb-pid ar crop: «الخطأ اللحظي كوقود للتحكم» — الفكرة (e = r − y معزولة) + **على المسرح
  الخطأ هو البطل: عند الذروة يشعل أمر التصحيح، ومع الاقتراب من خط الهدف يهدأ الجهد أمامكم**
  + مثال (1.0 م). en crop: "On stage the error is the protagonist: at its peak it ignites
  the". fulls: setpoint/measured legend + فجوة الخطأ / the error gap.
- rb-see-think-act ar crop: «المكنسة العمياء» — الفكرة + **على المسرح المكنسة تجري مسارها
  المبرمَج بلا نظرة، فيصدُم جسمها بالصندوق في منتصف المضمار** + مثال (0.55 إلى 6.15 م،
  3.7–4.2 م). en crop: "On stage the vacuum runs its programmed path without a glance and
  its body strikes the box mid-track." fulls: vacuum + box + !, dashed path.
- rb-localization ar crop: «الحركة تبعثر السحابة» — الفكرة + **على المسرح الخطوة الواحدة
  تُطبَّق على كل الفرضيات: السحابة كلها تنزاح مع الحركة وتبتلع ضجيج العجلات** + مثال
  (1.8 متر، (1.35, 1.35)). en crop: "On stage one step is applied to every hypothesis:
  the whole cloud shifts with the". fulls: numbered landmarks 1–4 + particle cloud.
- rb-slam ar crop: «24 شعاعًا تبني الشبكة» — الفكرة + **على المسرح مروحة الليدار تفتح
  الخلايا الحرة على طول كل شعاع وتتحبر عند جدار الاصطدام، والمحطة تلو المحطة** + مثال
  (24 شعاعًا مروحةً). en crop: "On stage the lidar fan opens the free cells along each
  ray and inks the wall at the hit, station after station." fulls: the beam fan.
- rb-ai ar crop: «التعلم المعزز وصياغة السياسة» — الفكرة ((RL) معزولة) + **على المسرح
  آلاف المحاولات تتكاثر داخل المحاكاة: مكافأة عند التقرب وعقاب عند الاصطدام، والسياسة
  تتبلور**. en crop: idea + "On stage" at the fold. fulls: داخل المحاكاة / inside
  simulation chip + trail + flag.
- rb-safety ar crop: «الروبوت التعاوني بلا سياج» — الفكرة ((Cobot) معزولة) + **على المسرح
  حلقة التحذير تفتح حول الذراع: العامل يدخلها فتتباطأ الحركة، وعند أول لمسة تتوقف فورًا**
  + مثال (0.90 م). en crop: "On stage the warning ring opens around the arm: the worker
  steps in, the". fulls: منطقة تعاون / collaborative zone ring.
- rb-vision ar crop: «كشف الحواف بتدرج السطوع» — الفكرة + **على المسرح الحواف تلتقط
  القفزات الحادة في السطوع وتضيء حدود الأشياء حيث تختبئ** + مثال (نواة سوبل 3×3، |Gx| + |Gy|
  معزولة). en crop: "On stage the edges catch the". fulls: the numbered pixel grid + كاشف
  الحواف / edge detector chip.
