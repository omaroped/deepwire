# D17/rb-vision VIEWED — the §8 teaching-text pass, concept 2 of 3 for g2 (AR 390 + 1440, EN mirror)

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
- rb-vision-s1-ar-390-panel-after.png — s1 «الكاميرا ترى شبكة من الأرقام»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (مصفوفة بكسلات 10×7 تحوي 70 بكسلًا بقيم سطوع رمادية بين 0 و255) + في الواقع (بروتوكولات GigE Vision وGenICam). crop: crops/rb-vision-s1-ar-390-narration-crop.png
- rb-vision-s2-ar-390-panel-after.png — s2 «كشف الحواف بتدرج السطوع»: الفكرة + مثال بالأرقام (مرشح سوبل 3×3 لحساب التدرج |Gx|+|Gy| بين 0 و6) + خطأ شائع (الاعتقاد بأن الضجيج حواف حقيقية؛ يُطبّق تجانس غاوسي أولًا) + في الواقع (OpenCV وخوارزمية Canny). crop: crops/rb-vision-s2-ar-390-narration-crop.png
- rb-vision-s3-ar-390-panel-after.png — s3 «مطابقة الملامح والزوايا المميزة»: الفكرة + مثال بالأرقام (رصد 4 نقاط مميزة بمقياس 0.42 مع متجهات واصفة) + خطأ شائع (توقع صمود الملامح البسيطة أمام تدوير الزاوية أو تغير الإضاءة؛ تُستخدم كواشف لا متغيرة) + في الواقع (خوارزميات SIFT وORB في Visual SLAM). crop: crops/rb-vision-s3-ar-390-narration-crop.png
- rb-vision-s4-ar-390-panel-after.png — s4 «التعرف بصندوق الإحاطة وثقة التصنيف»: الفكرة + مثال بالأرقام (صندوق إحاطة بأبعاد 186×186 بكسل ونسبة ثقة 0.94) + في الواقع (نماذج YOLOv8 وRT-DETR على بطاقات Jetson). crop: crops/rb-vision-s4-ar-390-narration-crop.png
- rb-vision-s5-ar-390-panel-after.png — s5 «سلسلة القرار من الرؤية للالتقاط»: الفكرة + مثال بالأرقام (ذراع 2R بمفصلي 120 و104 بكسل تتحرك من [-55°,-20°] إلى [-105°,-79°] مع قبضة 14 بكسل) + في الواقع (MoveIt 2 مع معايير كاميرات المعايرة Eye-in-Hand) + سؤال سريع (صندوق إحاطة ثقته 0.35 — أ/ب/ج + الجواب: ب). crop: crops/rb-vision-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-vision-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-vision-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-vision-s{1..5}-en-390-panel-after.png + rb-vision-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: b". crops/rb-vision-s{N}-en-390-narration-crop.png + crops/rb-vision-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-vision.test.mjs GREEN (94 assertions: pixel-grid truth, Sobel gradients, feature coordinates, bounding-box scale, arm joint angles and kinematics, no Arabic-Indic digits in EN)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
