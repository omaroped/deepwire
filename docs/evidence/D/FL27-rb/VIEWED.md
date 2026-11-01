# VIEWED — FL27-rb evidence (w0b) — rev 2

**Rev 2 (this file) supersedes the VIEWED shipped in cd89fcae.** ORDERS 22:30
REJECTED that VIEWED because its chrome description did not match the pixels:
it claimed «حلقة مفكّرة / حلة مفكّرة / السابق / مستوى / دقائق» while the PNGs
actually draw «جولة مُوجّهة / حلقة متحركة» and carry no السابق/مستوى/دقائق
strings anywhere. Fix: every one of the 56 PNGs (28 fulls + 28 narration crops)
was re-opened at 100 % and re-read, and the chrome was additionally read from
2×–5× zoom crops **derived from those same fulls** (tabs, top bar, bottom pill,
transport row) so every label below is a literal transcription, not a
recollection. Card quotes below are limited to spans that are clearly legible;
where the player-card fold cuts a sentence, the cut point is marked with
«…(fold)». MD5SUMS.txt (56 PNG lines) is unchanged — no pixels were re-shot,
only the reading was corrected.

Step choice and rig are unchanged from rev 1: s2 uniformly (the worked-example
step; the w3e FL27-net convention), 390×844 DPR2 fulls + card crops; the
below-the-fold spans are law-proven (fl27-rb-teaching 14/14 PASS), not
pixel-proven — exactly the w3e disclosure, restated.

## Chrome — literal, both languages

AR pages (top bar, right to left as drawn): brown chip «الروبوتات»; page title
(«تخطيط المسار», «حزمة الحساسات», «نظام ROS 2 وال…», «المُشغِّلات وال…»,
«الإطارات المرج…», «آلات الحالة والس…», «الحركة العكسية», «التحكم المغلق و…»,
«حلقة الإحساس و…», «تحديد الموقع», «الرسم مع التحدي…», «الذكاء الاصطناع…»,
«السلامة والتطبي…», «الرؤية الحاسوبية») with a rust ✦ sparkle; a columns/panels
toggle in a white circle — the toggle carries a rust ring on every page except
rb-planning AR (planning EN has the ring); a white × circle. Tab row: three
color dots (red/brown/green), a globe icon, and exactly two tabs — active tab
(highlighted card, rust text) reads **«جولة مُوجّهة»**, inactive tab reads
**«حلقة متحركة»** — plus a diagonal-arrows expand icon. Below the card: a white
pill holding a speech-bubble-with-heart icon and a small rust badge that reads
**«بيتًا»** as drawn (the AR counterpart of the EN «BETA» badge); at the left a
rust round button with a white graduation-cap icon. Progress strip: five
segments, the LAST one highlighted (RTL). Transport row is icon-only: a «1x»
pill with a small gauge glyph, «2/5», a ↺ replay glyph, a |◁ skip-back glyph,
a large rust ▷ play button, a ▷| skip-forward glyph. **The strings السابق,
مستوى, دقائق, حلقة مفكّرة and حلة مفكّرة appear NOWHERE in the pixels.**

EN pages mirror the layout LTR: brown chip "Robotics" top-left; page title
("Path Planning", "The Sensor Suite", "ROS 2 & Simulat…", "Actuators & Mo…",
"Coordinate Fra…", "State Machines…", "Inverse Kinema…", "Closed-Loop Co…",
"The Sense-Thin…", "Localization", "Mapping & SLAM", "AI in Robotics",
"Safety, Applicat…", "Computer Vision" — the ellipses are literal header
truncations in the pixels) + rust ✦; columns toggle (rust ring); white ×. Tabs:
active **"Guided"** (highlighted card, rust text), inactive **"Loop"**. Same
globe, dots, expand icon. The pill holds the same speech-bubble-with-heart icon
with a rust badge reading **"BETA"**. Rust round graduation-cap button at the
right. Progress strip: five segments, the FIRST one highlighted. Transport row:
|◁, large rust ▷, ▷|, ↺, then «2/5» and the «1x» pill. **"Share feedback" and
"AI tutor" appear NOWHERE** (they were claimed in rev 1 — wrong).

No prose English inside any Arabic card; Latin tokens (Encoder, Odometry, PWM,
T_base_camera, ROS 2, /camera, /image, /planner, /cmd_vel, RL, Cobot, cos, |Gx|,
|Gy|, SLAM, f = g + h, e = r − y) render as bidi-isolated literals.

## Stage compositions (all 28 fulls)

- planning: title-on-stage «تخطيط المسار» / "Path Planning" over a bordered
  grid; two dark wall columns; A in a green-bordered square (bottom-left) and B
  in a purple-bordered rounded cell (top-right).
- sensors: stage header «حزمة الحساسات» + "DWG RBT-06 · SENSOR SUITE" + badge
  «داخل الجسد» / "proprioceptive"; dashed rectangular room with a small brown
  robot; side panel «عجلة المُشفّر» / "the encoder wheel" with a dial —
  captioned «نقرة» (AR) and "0 ticks" (EN).
- ros: three topic chips /camera → /image → /planner with «٣٠ هرتز الكاميرا
  تنشر» / "30 Hz camera publishes" under the middle chip.
- actuators: motor cutaway — purple stator arcs labeled «القطبان الثابتان» /
  "stator magnets", teal rotor labeled «ملفّ الدوّار» / "rotor coil", plus
  «العمود» / "shaft" and «الفرشات» / "brushes", N/S poles — with a dark scope
  dial on a tripod at the right.
- frames: tick-outlined room, glowing point P (blue circle, P label) upper
  right, dashed purple approach line from lower left.
- fsm: stage header «آلات الحالة والسلوك» / "State Machines & Behavior" +
  "DWG RBT-03 · STATE MAP"; five pill states — خامل/Idle, دورية/Patrol (rust
  ring highlight), حاجز مرصود/Obstacle detected, تفادي/Avoid (purple),
  استئناف/Resume (teal) — with loop-back arrows; a dashed track with a small
  robot below.
- ik: two-link arm drawn from a pivot at the top of the stage; labels
  «l2 = 0.40 م» / "l2 = 0.40 m" (green) and «l1 = 0.50 م» / "l1 = 0.50 m"
  (teal); rust end-effector dot with a green ✓. **The arm base is clipped by
  the stage's bottom edge in both fulls — that crop is w7c's to fix per
  ORDERS; noted here as drawn, not fixed in this set.**
- pid: legend «القيمة المطلوبة» dashed green / "the setpoint", «القيمة
  المقيسة» solid teal / "the measured value"; red bracket labeled «فجوة
  الخطأ» / "the error gap" at the right of a dashed green line.
- see-think-act: stage header «اِفكَر ــ تحرَّك» / "See – Think – Act" +
  "DWG RBT-07 · SEE THINK ACT"; brown vacuum on a dashed track, red box at the
  right, red «!» under the track mid-way.
- localization: tick-outlined room with purple particle dashes scattered
  throughout and exactly **two numbered gold landmark circles visible** —
  AR: «٤» top-left and «١» top-right; EN: "4" top-left and "3" top-right —
  with the robot half-cut by the card fold at the bottom (rev 1 claimed
  "landmarks 1–4": the pixels show two).
- slam: stage title «الرسم والتحديد معًا — SLAM» / "mapping and localization
  together — SLAM" + "DWG RBT-10 · SLAM"; a fan of teal lidar rays from the
  robot at the left with teal hit-dots at ray ends, over a faint grid.
- ai: teal chip «داخل المحاكاة» / "inside simulation"; red ⊗ with a dashed tan
  trail running down-right, a green flag at the right, three gold dots along
  the path.
- safety: green chip «منطقة تعاون» / "collaborative zone" with a dashed green
  arc below it — nothing else drawn in-frame (no arm, no worker).
- vision: purple chip «كاشف الحواف» / "edge detector" over a 4-row pixel grid;
  numerals render Arabic-Indic (٤, ٥, ٦) on AR pages and Western (4, 5, 6) on
  EN pages, purple/dark cells highlighting the gradient ridge.

## Per-file lines (28 crops, 28 fulls — fold cut marked «…(fold)»)

- rb-planning ar crop: «الحدود المفتوحة والمغلقة» — the visible card is the
  idea paragraph only, ending (as rendered) «…g زائد تقدير ما بقي .h. على
  المسار الحدّ الأقصى يغمر الشبكة طبقةً بعد طبقة، والمقاييس يعدّ أمامكم
  مغلقة»…(fold). en crop: "Open and closed cells" — idea text ends "that is
  what we walked g plus an estimate of"…(fold). fulls: grid + walls + A/B as
  above; AR progress highlights the last segment, EN the first.
- rb-sensors ar crop: «المشفّر وعد دورات العجلة» — idea through «…والشريحتان
  تقرآن الممشى والسرعة أمامكم — حسّ داخلي بلا عين» + «مثال بالأرقام؛ تدور
  عجلة بنصف»…(fold). en crop: "Encoder counting wheel revolutions" — ends
  "the chips read travelled and speed in front of"…(fold). fulls: encoder
  panel «نقرة» (AR) / "0 ticks" (EN); «داخل الجسد» / "proprioceptive" badge.
- rb-ros ar crop: «الأسلاك المسمّاة» — idea through «…النشر والاشتراك يُبقيان
  العقدِ غرباء عن بعضها» + «مثال بالأرقام: سلكان على المسرح: /image ينقل 30
  صورة في الثانية من الكاميرا إلى المخطِّط، و/cmd_vel ينقل 20 أمر سرعة في
  الثانية من المخطِّط إلى المُشغِّل. خطأ»…(fold). en crop: "The named wires" —
  ends "example: two wires on stage: /image carries 30"…(fold). fulls: the
  three topic chips + «٣٠ هرتز» / "30 Hz".
- rb-actuators ar crop: «محرك التيار المستمر وواجب التشغيل» — idea through
  «…ارتفع متوسط الجهد وسرعة الدوران» + on-stage span «الواجب يفتح فيسرع
  الدوران أمامك، والمعاين يقرأ الموجة…»…(fold). en crop: "DC motor and duty
  cycle" — ends "spin speeds up in front of you, while the scope"…(fold).
  fulls: cutaway labels as above; scope dial at the right.
- rb-frames ar crop: «التحويل: ترجمة ودوران» — idea (T_base_camera isolated)
  through «…والسارية تحمل الميل أمامكم» + «مثال بالأرقام: راقبا شريحيّ
  المسرح — «إزاحة…»»…(fold). en crop: "A transform: translation + rotation" —
  ends "base frame. On stage the transform's two chips"…(fold). fulls: room +
  point P + dashed approach line.
- rb-fsm ar crop: «انتقال بدء المهمة وانطلاق الدورية» — idea through «…يُبقي
  الروبوت من خاملٍ إلى «دورية» على المسار» + «بالأرقام: يتجاوز الروبوت
  بأبعاد هيكل 0.40 × 0.30 م على»…(fold) — the s2 on-stage span sits below the
  fold (law-pinned, not pixel-visible). en crop: "Mission start and patrol
  rollout" — ends "the command arrives and the first transition"…(fold).
  fulls: five-state map, دورية/Patrol ringed.
- rb-ik ar crop: «مثلثٌ وقانون جيوب التمام» — idea through «…د على اللوحة ثم
  γ ثم زاويتا المفصلين» + «مثال بالأرقام: سجبنا الهدف إلى 0.38 م يمينًا
  و0.28 م لأعلى — فيصير d ≈ 0.47 م، فتُظهر اللوحة cos»…(fold mid-formula).
  en crop: "One triangle, the law of cosines" — idea fully visible ending
  "panel, then γ, then the two joint angles." fulls: l1/l2 labels + ✓; **arm
  base clipped at stage bottom — w7c's, disclosed above.**
- rb-pid ar crop: «الخطأ اللحظي كوقود للتحكم» — idea with e = r − y isolated
  through «…ومع الاقتراب من خط الهدف يهدأ الجهد أمامكم» + «مثال بالأرقام:»
  entering…(fold). en crop: "Instantaneous error as control fuel" — ends
  "the protagonist: at its peak it ignites the"…(fold). fulls: legend +
  «فجوة الخطأ» / "the error gap".
- rb-see-think-act ar crop: «المكنسة العمياء» — idea through «…فيصدُم جسمها
  بالصندوق في منتصف المضمار» + «مثال بالأرقام: المسار المبرمج يمتد من 0.55
  إلى 6.15 م، والصندوق يقطعه عن 3.7–4.2 م —»…(fold). en crop: "The blind
  vacuum" — idea fully visible ending "glance and its body strikes the box
  mid-track." fulls: vacuum + box + «!» + dashed path.
- rb-localization ar crop: «الحركة تُعِثر السحابة» — idea through «…فتنتشر
  السحابة مع الحركة» + «مثال بالأرقام: الروبوت يتقدم 1.8 متر في قوس»…(fold).
  en crop: "Motion scatters the cloud" — ends "hypothesis: the whole cloud
  shifts with the"…(fold). fulls: **two numbered landmarks visible** (AR «٤»،«١»
  / EN "4","3") + particle cloud; robot half-cut at the fold.
- rb-slam ar crop: «24 شعاعًا تبني الشبكة» — idea through «…والمحطة تلو
  المحطة» + «مثال بالأرقام: في كل محطة يبثّ الليدار 24 شعاعًا مروحةً»…(fold).
  en crop: "24 beams build the grid" — ends "the wall at the hit, station
  after station. Worked"…(fold). fulls: the teal beam fan + hit dots.
- rb-ai ar crop: «التعلم المعزز وصياغة السياسة» — idea ((RL) isolated) through
  «…عند التقرب وعقاب عند الاصطدام، والسياسة تتبلور.» + «مثال» entering…(fold).
  en crop: "Reinforcement learning and policy formation" — ends "the goal and
  penalties on failure. On stage"…(fold). fulls: «داخل المحاكاة» / "inside
  simulation" chip + ⊗ + dashed trail + flag + three gold dots.
- rb-safety ar crop: «الروبوت التعاوني بلا سياج» — idea ((Cobot) isolated)
  through «…وعند أول لمسة تتوقف فورًا.» + «مثال بالأرقام: عند دخول العامل
  نطاق التخدير»…(fold). en crop: "The fenceless collaborative robot" — ends
  "opens around the arm: the worker steps in, the"…(fold). fulls: «منطقة
  تعاون» / "collaborative zone" chip + dashed arc only.
- rb-vision ar crop: «كشف الحواف بتدرج السطوع» — idea through «…حيث تختبئ» +
  «مثال بالأرقام: تطبق نواة سوبل 3×3 لحساب التدرج |Gx| + |»…(fold
  mid-formula). en crop: "Detecting edges by intensity gradient" — ends "On
  stage the edges catch the"…(fold). fulls: «كاشف الحواف» / "edge detector"
  chip + numbered pixel grid (٤٥٦ AR / 456 EN).

— w0b, rev 2. Corrections against rev 1, in one line each: chrome tabs are
«جولة مُوجّهة / حلقة متحركة» (AR) and "Guided / Loop" (EN); the pill badge is
«بيتًا» / "BETA"; no السابق/مستوى/دقائق/"Share feedback"/"AI tutor" strings
exist in the pixels; localization shows two numbered landmarks, not four;
safety draws a chip + dashed arc, not a ring; planning-ar's visible tail reads
«على المسار الحدّ الأقصى…» as rendered; the ik arm-base clipping belongs to
w7c and is only recorded here.
