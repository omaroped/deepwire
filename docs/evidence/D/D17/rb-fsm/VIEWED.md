# D17/rb-fsm VIEWED — the §8 teaching-text pass, concept 1 of 2 for round 3 (AR 390 + 1440, EN mirror)

Opened every PNG below one by one (this file is the L10 record). Zoom crops cite the
tightest label per frame (ORDERS 15:07 #3): in this lane the tightest text IS the
narration panel itself (15 px), so each frame's crop is the exact narration-card clip.

L21 standard: the 390 shot anchors the narration CARD (title + text) 92 px below the
header, and the crops are captured as exact card clips in the same pass (scripts/d17-shots.mjs).
All 20 full viewports + 20 crops shot from production standalone build; title line is fully visible
in every 390 frame. Honest note kept: at 1440 the panel sits below the stage and the narration
continues under the fold — the full narration is proven by the 390 set; the 1440 set proves the
desktop stage+panel layout and the panel header.

## AR 390 (full viewport 390×844, pinned ?step=N, player paused)
- rb-fsm-s1-ar-390-panel-after.png — s1 «خمس حالات صريحة على الخريطة»: title + 1/5 fully below header; الفكرة + مثال بالأرقام (5 حالات منضبطة و6 انتقالات مسموحة تمتد على مسار دورية بطول 8.0 م وبارتفاع أمان 0.60 م) + في الواقع (FreeRTOS وBoost.MSM). crop: crops/rb-fsm-s1-ar-390-narration-crop.png
- rb-fsm-s2-ar-390-panel-after.png — s2 «انتقال بدء المهمة وانطلاق الدورية»: الفكرة + مثال بالأرقام (أبعاد هيكل 0.40 × 0.30 م على طول ممر الدورية من x = 0.30 م إلى 6.50 م بتموّج تعليق 0.05 م) + خطأ شائع (الاعتماد على دوال تأخير زمنية delay تعطل الاستجابة للأحداث) + في الواقع (روبوتات المستودعات AMR وعقد ROS 2 تنشر عبر /cmd_vel وتراقب /odom). crop: crops/rb-fsm-s2-ar-390-narration-crop.png
- rb-fsm-s3-ar-390-panel-after.png — s3 «الحدث الحساس يوقف الحركة فجأة»: الفكرة + مثال بالأرقام (عائق مستطيل 0.50 م بين x = 4.0 و4.5 م بارتفاع 0.30 م يتجمد الروبوت أمامه عند x = 3.70 م بمسافة أمان أمامية 0.10 م للمصد الأمامي) + خطأ شائع (افتراض حاجة الروبوت لتذكر تاريخ المسار؛ فالآلة تقرر بناءً على الحالة اللحظية والمدخل الحالي فقط) + في الواقع (حساسات SICK وقواطع CAN-bus في أقل من 10 مللي ثانية). crop: crops/rb-fsm-s3-ar-390-narration-crop.png
- rb-fsm-s4-ar-390-panel-after.png — s4 «مناورة التفادي ثم استئناف المسار»: الفكرة + مثال بالأرقام (الانعطاف عبر 4 نقاط مسار ليرتفع إلى y = 0.60 م مجتازًا العائق ذا الارتفاع 0.30 م بهامش خلوص 0.15 م خلال 3.2 ثانية) + خطأ شائع (نسيان حالة وسيطة للاستئناف والعودة للمسار مما يسبب الدوران أو تجاوز الهدف) + في الواقع (مكتبات BehaviorTree.CPP وSMACH في ROS 2 بآلات حالات هرمية HFSM). crop: crops/rb-fsm-s4-ar-390-narration-crop.png
- rb-fsm-s5-ar-390-panel-after.png — s5 «إغلاق دورة الحالات وانتهاء المهمة»: الفكرة + مثال بالأرقام (دورة كاملة من 6 انتقالات تغطي الحالات الخمس بلا نهاية ميتة مع العودة للموضع المرجعي بعد 8.0 م) + في الواقع (مكانس iRobot Roomba الذكية للعودة للشحن والخمول) + سؤال سريع (توقف العربة عند x = 3.70 م أمام العائق 4.0 م — أ/ب/ج + الجواب: أ). crop: crops/rb-fsm-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-fsm-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-fsm-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-fsm-s{1..5}-en-390-panel-after.png + rb-fsm-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: a". crops/rb-fsm-s{N}-en-390-narration-crop.png + crops/rb-fsm-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-fsm.test.mjs GREEN (table truth: 5 states, 6 transitions, loop sequence; guards fire on exact bits; reachable states, 0 dead ends; corridor geometry: 8 m route, 0.40×0.30 m chassis, 0.50×0.30 m obstacle at x 4.0..4.5, 0.60 m detour height with 0.15 m top clearance, 0.10 m freeze gap; q2 hydration; kit truth; typography ≥ 12 px)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
