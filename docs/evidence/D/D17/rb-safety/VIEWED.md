# D17/rb-safety VIEWED — the §8 teaching-text pass, concept 1 of 3 for g2 (AR 390 + 1440, EN mirror)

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
- rb-safety-s1-ar-390-panel-after.png — s1 «العملاق خلف السياج المحكم»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (ذراع بمفصلين 0.42 م و0.34 م يبلغ مداها 0.76 م وسرعتها تتجاوز 2 م/ث والعامل خارج السياج) + في الواقع (General Motors). crop: crops/rb-safety-s1-ar-390-narration-crop.png
- rb-safety-s2-ar-390-panel-after.png — s2 «الروبوت التعاوني بلا سياج»: الفكرة + مثال بالأرقام (دخول نطاق التحذير 0.90 م، زوايا 0°، تلامس دون 140 نيوتن) + خطأ شائع (الروبوت التعاوني ليس آمنًا بذاته بمشرط حاد) + في الواقع (Universal Robots UR5). crop: crops/rb-safety-s2-ar-390-narration-crop.png
- rb-safety-s3-ar-390-panel-after.png — s3 «الشهادة للتطبيق لا للكتالوج»: الفكرة + مثال بالأرقام (ISO 10218 وTS 15066، 140 نيوتن لليد و210 نيوتن للذراع) + خطأ شائع (شراء ذراع بختم مطابقة لا يعفي من تقييم مخاطر الأداة) + في الواقع (TÜV). crop: crops/rb-safety-s3-ar-390-narration-crop.png
- rb-safety-s4-ar-390-panel-after.png — s4 «مراقبة السرعة والمسافة بالأرقام»: الفكرة + مثال بالأرقام (1.00 م/ث فوق 0.60 م، 0.45 م/ث داخل حلقة التحذير، توقف 0.00 م/ث عند 0.30 م) + في الواقع (ماسحات SICK). crop: crops/rb-safety-s4-ar-390-narration-crop.png
- rb-safety-s5-ar-390-panel-after.png — s5 «أخلاقيات الروبوتات والمسؤولية التشغيلية»: الفكرة + مثال بالأرقام (حادث مركبة ذاتية بـ0.45 م/ث وتوزيع المسؤولية) + في الواقع (IEEE) + سؤال سريع (قاطع ليزري حراري على كابوت — أ/ب/ج + الجواب: ب). crop: crops/rb-safety-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-safety-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-safety-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-safety-s{1..5}-en-390-panel-after.png + rb-safety-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: b". crops/rb-safety-s{N}-en-390-narration-crop.png + crops/rb-safety-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-safety.test.mjs GREEN (88 assertions: ring truth, walk geometry, speed law, monotone non-increasing speed, one truth rendered, phone composition, no Arabic-Indic digits in EN)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
