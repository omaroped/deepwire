# D17/rb-actuators VIEWED — the §8 teaching-text pass, concept 2 of 3 for round 2 (AR 390 + 1440, EN mirror)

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
- rb-actuators-s1-ar-390-panel-after.png — s1 «المشغلات وتحويل الأمر إلى حركة»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (موجة PWM بتردد 500 هرتز ودورة 2 مللي ثانية، ونبضة سيرفو 500 إلى 2500 ميكروثانية، ونبضات ستيبر 1.8° لكل نبضة) + في الواقع (دوائر قيادة L298N وTMC2209). crop: crops/rb-actuators-s1-ar-390-narration-crop.png
- rb-actuators-s2-ar-390-panel-after.png — s2 «محرك التيار المستمر وواجب التشغيل»: الفكرة + مثال بالأرقام (موجة حاملة 500 هرتز ودورة 2 ms وسرعة قصوى 12.0 rad/s: واجب تشغيل 25% يعطي 3.0 rad/s، و60% يعطي 7.2 rad/s، و100% يعطي 12.0 rad/s) + خطأ شائع (تقطيع الجهد لا يسبب حركة متقطعة لقصور المحرك الذاتي ومحاثة الملفات) + في الواقع (محركات N20 في TurtleBot عبر H-Bridge). crop: crops/rb-actuators-s2-ar-390-narration-crop.png
- rb-actuators-s3-ar-390-panel-after.png — s3 «محرك السيرفو وتحديد زاوية الموضع»: الفكرة + مثال بالأرقام (إطار 20 ms وتردد 50 Hz: نبضة 500 إلى 2500 µs ترسم 0° إلى 180°، نبضة 1500 µs تعطي 90° ونبضة 2000 µs تعطي 135°) + خطأ شائع (السيرفو لا يعرف موضعه دون مقاومة متغيرة داخلية تغلق حلقة التغذية الراجعة) + في الواقع (SG90 وسيرفوهات Dynamixel). crop: crops/rb-actuators-s3-ar-390-narration-crop.png
- rb-actuators-s4-ar-390-panel-after.png — s4 «المحرك الخطوي وحساب الخطوات المنفصلة»: الفكرة + مثال بالأرقام (1.8° لكل نبضة: 200 نبضة لدورة 360°، و12 نبضة تعطي 21.6°) + خطأ شائع (فقدان الخطوات Skipped Steps عند زيادة الحمل الميكانيكي) + في الواقع (محركات NEMA 17 و28BYJ-48 في طابعات 3D وCNC). crop: crops/rb-actuators-s4-ar-390-narration-crop.png
- rb-actuators-s5-ar-390-panel-after.png — s5 «اختيار المشغل المناسب لكل مهمة»: الفكرة + مثال بالأرقام (عجلة بـ7.2 rad/s تحتاج duty 60%، ومفصل بـ90° يحتاج نبضة 1500 µs، وأداة بـ21.6° تحتاج 12 نبضة ستيبر) + في الواقع (دمج الأنواع الثلاثة في روبوتات المناولة) + سؤال سريع (المشكلة الأساسية عند زيادة الحمل المفرط على محرك خطوي — أ/ب/ج + الجواب: أ). crop: crops/rb-actuators-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-actuators-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-actuators-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-actuators-s{1..5}-en-390-panel-after.png + rb-actuators-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: a". crops/rb-actuators-s{N}-en-390-narration-crop.png + crops/rb-actuators-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-actuators-signals.test.mjs GREEN (30 assertions: servo mapping 500 µs → 0°, 1500 µs → 90°, 2500 µs → 180°, clamping, monotonicity, measured PWM duty, duty → omega linear up to 12 rad/s, stepper 1.8° per step, 200 pulses → 360°, binary waveforms, scope traces)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
