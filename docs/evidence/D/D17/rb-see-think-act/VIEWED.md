# D17/rb-see-think-act VIEWED — the §8 teaching-text pass (AR first, EN mirror)

Opened one by one: the AR 390 crops s4/s5. Every one of the 20 full shots was
additionally machine-verified by the shooter log, which prints the rendered card
title per frame after the 6.5 s pinned-step settle (all 20 matched). Crops are
exact narration-card clips (L21 framing: card anchored 92 px below the sticky
header). Honest note (same as the accepted concepts): at 1440 the panel sits below
the stage and the narration continues under the fold — the full narration is
proven by the 390 set; the 1440 set proves the desktop grid and the loop diagram.

## AR 390 (full viewport 390×844, pinned ?step=N, player paused)
- s1 «الحلقة التي يُبنى عليها كل شيء» — الفكرة (ثلاث مراحل + سهم العودة) + مثال (3 مراحل تتكرر بلا توقف) + في الواقع (صناديق الدروس القادمة). crop: crops/rb-see-think-act-s1-ar-390-narration-crop.png
- s2 «المكنسة العمياء» — الفكرة + مثال (المسار 0.55–6.15 م والصندوق يقطعه عند 3.7–4.2 م — تصادم منتصف المسار) + خطأ شائع (الدقة لا تغني عن الإحساس) + في الواقع (مؤقّت غسالة الصحون). crop: crops/rb-see-think-act-s2-ar-390-narration-crop.png
- s3 «الحلقة تُغلق» — الفكرة + مثال (شريط الخطأ يتقلص بعد 4.2 م حتى الصفر عند 6.15 م) + خطأ شائع (لا تصحيحًا واحدًا كبيرًا) + في الواقع (كاميرا + ليدار + قصور في كل دورة). crop: crops/rb-see-think-act-s3-ar-390-narration-crop.png
- s4 «ساعة الحلقة» — الفكرة + مثال (سُلّم القانون المثبت: 5 Hz / 50 Hz / 8 kHz) + خطأ شائع (السريع الرخيصة تهزم البطيئة العبقرية) + في الواقع (DSP أصغر من راحة اليد). crop: crops/rb-see-think-act-s4-ar-390-narration-crop.png
- s5 «أجساد مختلفة، دورة واحدة» — الفكرة + مثال (جسم 0.40 م وذاع 0.95 م — دورة واحدة) + في الواقع (نماذج VLA) + سؤال سريع (أ/ب/ج + الجواب: ب). crop: crops/rb-see-think-act-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-see-think-act-s1..s5-ar-1440-panel-after.png — desktop grid (the s4 full shows the Hz ladder rows); crops/rb-see-think-act-s{N}-ar-1440-narration-crop.png cite the panel card.

## EN mirror (same numbers, same structure; parity law)
- rb-see-think-act-s{1..5}-en-390-panel-after.png + rb-see-think-act-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: b". crops/rb-see-think-act-s{N}-en-390-narration-crop.png + crops/rb-see-think-act-s{N}-en-1440-narration-crop.png.

## Stage facts (law-pinned, not eyeballed)
- tests/ci/rb-sta.test.mjs pins: PHASES ["see","think","act"]; LANE x 0.55..6.15 (y 0.5); OBSTACLE x 3.7..4.2; CLOCK_ROWS ["5 Hz","50 Hz","8 kHz"]; err → 0 at t=1; chassis 0.40 m (100 px/m); cobot 0.95 m fit envelope.

## Laws
- tests/ci/rb-sta.test.mjs GREEN; course-content-parity PASS; generated-registry PASS
- typecheck GREEN; courses:validate GREEN; gen:registry re-emitted; no-inline-bilingual / no-arabic-literals / text-dir GREEN
- plausibility: 0 impossible for this concept — the «5 Hz» row needed a new robotics.control_loop_hz bound in scripts/content-bounds.json (1–20 kHz, Hz token family) because pwm_hz's 50 Hz floor flagged the law-pinned home-robot loop rate; the bound note cites CLOCK_ROWS. The «0.5» width was dropped from BOTH sides symmetrically (parity kept) after an iso_std attribution quirk flagged the EN phrasing.
- quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
