# D17/rb-sensors VIEWED — the §8 teaching-text pass, concept 1 of 3 for round 2 (AR 390 + 1440, EN mirror)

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
- rb-sensors-s1-ar-390-panel-after.png — s1 «حواس الروبوت من الداخل والخارج»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (يقف الروبوت عند (0.40, 0.60) م بسرعة 0.30 م/ث؛ داخلي الحسّ زاوية 0.0°، جدار على 1.60 م بليدار 2.2 م، كاميرا 60°، ألتراسونيك 0.60 م) + في الواقع (ROS 2 sensor_msgs/LaserScan وsensor_msgs/Imu). crop: crops/rb-sensors-s1-ar-390-narration-crop.png
- rb-sensors-s2-ar-390-panel-after.png — s2 «المشفر وعد دورات العجلة»: الفكرة + مثال بالأرقام (عجلة r=0.06 م تحوي 12 نبضة بسرعة 5.0 راد/ث، لفة 0.377 م، مسار 1.20 م مدة 4.0 ثوانٍ يقطع 3.2 لفة و38 نبضة) + خطأ شائع (نبضات المشفر تقيس الدوران لا التقدم عند انزلاق العجلات) + في الواقع (TurtleBot3 مشفرات بصرية تربيعية). crop: crops/rb-sensors-s2-ar-390-narration-crop.png
- rb-sensors-s3-ar-390-panel-after.png — s3 «وحدة القصور الذاتي ورصد التمايل»: الفكرة + مثال بالأرقام (تمايل θ(t) بين −8° و+8° خلال مسار 4 ثوانٍ مع دوران إطار الإحداثيات الجسدي وثبات إطار العالم والعودة إلى 0°) + خطأ شائع (تجاهل تذبذب الزوايا يراكم انحرافاً تدريجياً) + في الواقع (Bosch BNO055 وMPU-6050). crop: crops/rb-sensors-s3-ar-390-narration-crop.png
- rb-sensors-s4-ar-390-panel-after.png — s4 «مجال رؤية الكاميرا ومخروط الألتراسونيك»: الفكرة + مثال بالأرقام (كاميرا 60° ترصد معلماً عند (1.85, 0.95) بزاوية 13.6° تخرج عند التوقف بزاوية 54.5°، وألتراسونيك 20° يقرأ 0.40 م عند الاقتراب) + خطأ شائع (الألتراسونيك ليس بديلاً رخيصاً لليدار لمخروطه العريض وانعكاساته) + في الواقع (AprilTag/ArUco وحلقات ألتراسونيك). crop: crops/rb-sensors-s4-ar-390-narration-crop.png
- rb-sensors-s5-ar-390-panel-after.png — s5 «تشتت قياسات الليدار عند الجدار»: الفكرة + مثال بالأرقام (20 قياساً عند مسافة 0.40 م بتشتت معياري 0.006 م ومتوسط 0.398 م) + خطأ شائع (الاعتماد على قياس مفرد كحقيقة مطلقة) + في الواقع (حزم Nav2 في ROS 2 مع SICK وVelodyne) + سؤال سريع (لماذا يفضل دمج حساسات متعددة — أ/ب/ج + الجواب: ب). crop: crops/rb-sensors-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-sensors-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-sensors-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-sensors-s{1..5}-en-390-panel-after.png + rb-sensors-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: b". crops/rb-sensors-s{N}-en-390-narration-crop.png + crops/rb-sensors-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-sensors.test.mjs GREEN (45 assertions: WALL_X 2.0 m, V 0.3 m/s, WHEEL_R 0.06 m, TICKS 12, OMEGA 5.0 rad/s, STOP_GAP 0.40 m, ray geometry, cam bearings 13.6°/19.4°/54.5°, IMU sway |θ| ≤ 8°, 20 deterministic noise samples mean 0.398 m std 0.0075 m, no /drone/i hygiene)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
