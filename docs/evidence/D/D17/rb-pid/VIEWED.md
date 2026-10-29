# D17/rb-pid VIEWED — the §8 teaching-text pass, concept 3 of 3 for round 2 (AR 390 + 1440, EN mirror)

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
- rb-pid-s1-ar-390-panel-after.png — s1 «الحلقة المغلقة ومفهوم التغذية الراجعة»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (المستشعر يقيس الموضع كل نبضة زمنية 0.05 ثانية، ويحسب الفرق عن خط الهدف الثابت عند 1.0 م بقوة دفع متجددة 20 مرة كل ثانية) + في الواقع (STM32 وArduino ومقاطعات Timer Interrupts). crop: crops/rb-pid-s1-ar-390-narration-crop.png
- rb-pid-s2-ar-390-panel-after.png — s2 «الخطأ اللحظي كوقود للتحكم»: الفكرة + مثال بالأرقام (انطلاق العربة من 0.0 م مع خطأ ذروي 1.0 م بأقصى قوة دفع أولية تتلاشى مع الاقتراب من 1.0 م) + خطأ شائع (المتحكم لا يعلم البيئة الخارجية أو الموضع المطلق، بل يرى الخطأ اللحظي e فقط) + في الواقع (ROS 2 مقارنة nav2_msgs مع /odom). crop: crops/rb-pid-s2-ar-390-narration-crop.png
- rb-pid-s3-ar-390-panel-after.png — s3 «تكامل التناسب والتكامل والاشتقاق معًا»: الفكرة + مثال بالأرقام (u = P + I + D حيث يسهم P بـ 2.0 ويراكم I تدريجيًا بينما يتدخل D بقيمة سالبة تصل −0.99 لكبح السرعة) + خطأ شائع (رفع Kp المفرط يسبب تذبذبات حادة واهتزازات تضر بالمفاصل) + في الواقع (مكتبات ros2_control pid_controller). crop: crops/rb-pid-s3-ar-390-narration-crop.png
- rb-pid-s4-ar-390-panel-after.png — s4 «سباق الضبط بين P وPID»: الفكرة + مثال بالأرقام (بـ P وحده Kp=2 تستقر العربة عند 0.67 م بخطأ 33%، وبإضافة I بـ Ki=0.8 يزول الخطأ مع تجاوز 24% في 15.25 ث، وبـ PID بـ Kd=1.5 تستقر في 7.3 ث بلا تجاوز 0%) + خطأ شائع (ظاهرة Integrator Windup الناتجة عن تراكم I دون كبح D) + في الواقع (معايير Ziegler-Nichols وCohen-Coon). crop: crops/rb-pid-s4-ar-390-narration-crop.png
- rb-pid-s5-ar-390-panel-after.png — s5 «تطبيقات التحكم المغلق في الواقع»: الفكرة + مثال بالأرقام (دورة تحكم كل 0.05 ثانية لتستقر العربة عند 1.0 م بنطاق سماحية ±2%، محققة موثوقية تشغيل تفوق 95% في الصناعة) + في الواقع (حلقات PID المتداخلة Cascaded PID في PX4 وArduPilot) + سؤال سريع (فشل P-only في إيصال العربة للهدف بسبب قوة النابض k=1 — أ/ب/ج + الجواب: أ). crop: crops/rb-pid-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-pid-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-pid-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-pid-s{1..5}-en-390-panel-after.png + rb-pid-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: a". crops/rb-pid-s{N}-en-390-narration-crop.png + crops/rb-pid-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-pid.test.mjs GREEN (142 assertions: dt 0.05 s, T_END 20 s, 400 steps, setpoint 1 m, ±2% band, cart plant, Kp=2 droop tail 2/3 m 33% error, PI overshoot 24%, PID overshoot 0% settling 7.3 s ≤ 0.6 × 15.25 s, u = p + i + d bit-exact, U+2212 minus signs, strip-chart layout geometry)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
