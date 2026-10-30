# VIEWED — D17 / rb-ros (w1) — §8 teaching-text weave, concept 11/15

Opened by w1 before push (L10): all 20 full-viewport shots + all 10 (390) narration card crops, this machine, this session. w5's card-anchor framing (scripts/d17-shots.mjs); 390 titles fully visible below the sticky header.

## Per-frame lines (the crop proves the narration card; 15:07 #3)

- s1 ar 390 — clean after the bidi fix. Full + crop: الفكرة (three nodes /camera /planner /driver)/مثال بالأرقام (ثلاث عقد)/خطأ شائع (لغة واحدة أو عملية واحدة)/في الواقع (ros2 run, rclcpp/rclpy) legible; title «عقد لا عملاق واحد» visible.
- s1 en 390 — clean; crop verifies full text ("/camera reads the world, /planner plans the route, /driver drives the wheels"; ros2 run, rclcpp or rclpy).
- s1 ar 1440 — clean; the monolith replaced by the three node cards with roles «يقرأ العالم/يحسب المسار/يقود العجلات».
- s1 en 1440 — clean; node cards "reads the world / plans the route / drives the wheels".
- s2 ar 390 — clean. Crop + full verify /image ‏30 صورة/ثانية و/cmd_vel ‏20 أمرًا/ثانية (slash-side correct via LRI…PDI), خطأ شائع (الاستدعاء المباشر), في الواقع (/image_raw، geometry_msgs/Twist).
- s2 en 390 — clean; crop verifies (30 images per second, 20 speed commands per second, /image_raw, geometry_msgs/Twist).
- s2 ar 1440 — clean; stage chips /image «٣٠ هرتز» و/cmd_vel «٢٠ هرتز» + captions «الكاميرا تنشر/المخطِّط يأمر» — digit-exact with the narration.
- s2 en 1440 — clean; "30 Hz" / "20 Hz" chips — exact.
- s3 ar 390 — clean. Crop verifies 30 صورة و20 أمرًا، 3 صور لكل أمرين، أبطأ نحو 15 مرة + خطأ شائع (ما تراه ليس السرعة الحقيقية) + في الواقع (nav2 /cmd_vel نحو 20 هرتز، TurtleBot).
- s3 en 390 — clean; crop + full verify (3 photos per 2 commands, about 15 times slower, nav2, TurtleBot).
- s3 ar 1440 — clean; photo-frame payloads on /image, cmd arrows on /cmd_vel, «٣٠ هرتز/٢٠ هرتز», rateNote «على الحديد: ٣٠ صورة و٢٠ أمر سرعة كل ثانية — الرسم أبطأ لتراه عينك», talk chip «العقد تتكلم، ولا أحد يدخل داخل جاره».
- s3 en 1440 — clean; "on metal: 30 images and 20 speed commands every second — the drawing runs slower so your eye can follow".
- s4 ar 390 — clean. Crop verifies 1.6 × 0.6 متر، شبكة 0.2 متر، عقبة 0.2 متر، 0.40 × 0.30 متر عند (0.9, 0.3) + خطأ شائع (إعادة كتابة الكود) + في الواقع (Gazebo/Isaac/Webots، nav2، Isaac Sim 2025).
- s4 en 390 — clean; crop verifies "1.6 × 0.6 metre floor on a 0.2 metre grid, one 0.2 metre obstacle cell, and a 0.40 × 0.30 metre rover parked at (0.9, 0.3) in both" — digit-exact.
- s4 ar 1440 — clean; SIM and METAL columns with the SAME metre world (8×3 grid, one obstacle cell, same parked rover) and the three node chips landed in METAL, «نفس الكود» check.
- s4 en 1440 — clean; "same code" chip, SIM/METAL columns identical world.
- s5 ar 390 — clean. Crop verifies 4 إطارات و3 حواف، tf2 تبث /tf بمعدل 50 لقطة/ثانية + في الواقع (tf2, lookupTransform) + سؤال سريع أ/ب/ج + «الجواب: ب».
- s5 en 390 — clean; crop + full verify the quick check (a/b/c) + "Answer: b — transforms chain from the base to the camera, then to the ball".
- s5 ar 1440 — clean; tf2 badge + «٥٠ هرتز» chip, tree world → base → camera → ball, summary «سؤال واحد يتكرر في كل عقدة تتحرك» — exact.
- s5 en 1440 — clean; "tf2" + "50 Hz" badges, world → base → camera → ball — exact.

## Honest notes

1. **Number provenance:** every number re-verified from the scene modules this session — ROS_HZ {image: 30, cmdVel: 20, tf: 50} and PACKET_SLOW 15 / 3:2 convoy in rb-ros-kit.tsx; WORLD 1.6 × 0.6 m, CELL_M 0.2, obstacle cell x 0.4..0.6 / y 0.2..0.4 m, ROBOT_POSE (0.9, 0.3, th 0), chassis 0.40 × 0.30 m in rb-ros-scene.tsx; TF_NODES world/base/camera/ball in rb-ros-scene-tf.tsx. The stage renders the same values — digit-for-digit in both languages.
2. **Bidi fix caught by the first shot round (L10 working as intended):** the first s1 390 AR render showed the leading slash of /camera, /planner, /driver detached to the trailing side (the classic RTL defect). Fixed with the rb-frames LRI…PDI isolate pattern on all 10 leading-slash tokens in the AR narrations, evidence fully re-shot (rm + re-run of d17-shots.mjs), and re-verified: slashes now sit left-attached exactly as the stage chips render them. The committed PNGs match the committed text.
3. **1440 fold:** the narration card extends below the 1440 fold in every 1440 shot (known lane pattern); the 390 fulls + 10 crops carry the complete text proof.
4. **lookupTransform wrap:** the long Latin token wraps mid-word at 390 (CSS overflow wrap, both langs) — readable, no text clipped or covered; noted for honesty, no law touched.
