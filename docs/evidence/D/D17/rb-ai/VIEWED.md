# D17/rb-ai VIEWED — the §8 teaching-text pass, concept 3 of 3 for g2 (AR 390 + 1440, EN mirror)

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
- rb-ai-s1-ar-390-panel-after.png — s1 «أونيميت وهشاشة السيناريو الثابت»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (تلتقط الذراع 3 صناديق متتالية بنجاح من الموضع 349 بكسل، وحين ينحرف الصندوق الرابع بمقدار 61 بكسل تعجز عن التكيف وتلتقط الفراغ) + في الواقع (أول ذراع Unimate عام 1961 في General Motors). crop: crops/rb-ai-s1-ar-390-narration-crop.png
- rb-ai-s2-ar-390-panel-after.png — s2 «التعلم المعزز وصياغة السياسة»: الفكرة + مثال بالأرقام (بعد 3 محاولات فاشلة تنتهي باصطدامات، تكتشف الشبكة مسارًا ناجحًا يمر عبر 5 مكافآت ليصل من نقطة البداية 215 إلى الهدف 742) + خطأ شائع (الاعتقاد بأن الروبوت يتعلم ذكائيًا من أول محاولة؛ بل يحتاج ملايين الإطارات) + في الواقع (Stable-Baselines3 وRLlib وخوارزميات PPO وSAC). crop: crops/rb-ai-s2-ar-390-narration-crop.png
- rb-ai-s3-ar-390-panel-after.png — s3 «من المحاكاة للواقع بتعشية النطاق»: الفكرة + مثال بالأرقام (تنويع 3 معاملات: الضوء، والظلال، ومعامل الاحتكاك قبل النقل للذراع الحقيقية) + خطأ شائع (افتراض أن المحاكاة تطابق الواقع تمامًا؛ فاختلافات الاحتكاك البسيطة وتأخير المحركات تسبب انهيار السياسة) + في الواقع (NVIDIA Isaac Sim وGym مع Domain Randomization). crop: crops/rb-ai-s3-ar-390-narration-crop.png
- rb-ai-s4-ar-390-panel-after.png — s4 «نماذج الرؤية واللغة والعمل»: الفكرة + مثال بالأرقام (تدفق تيار الصور وأمر «أحضر الكوب الأزرق» إلى نموذج موحد يصدر إحداثيات زوايا المفصلين مباشرة) + في الواقع (نماذج Google RT-2 وOpenVLA القائمة على Transformers). crop: crops/rb-ai-s4-ar-390-narration-crop.png
- rb-ai-s5-ar-390-panel-after.png — s5 «محطات تطور الذكاء المجسد»: الفكرة + مثال بالأرقام (خط التطور عبر 4 محطات رئيسية: 1961، RL، sim2real، VLA) + في الواقع (Figure وBoston Dynamics) + سؤال سريع (الفائدة الجوهرية لتدريب الروبوت داخل المحاكاة — أ/ب/ج + الجواب: ب). crop: crops/rb-ai-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-ai-s1..s5-ar-1440-panel-after.png — desktop grid: stage top, panel below; crops/rb-ai-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-ai-s{1..5}-en-390-panel-after.png + rb-ai-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: b". crops/rb-ai-s{N}-en-390-narration-crop.png + crops/rb-ai-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-ai.test.mjs GREEN (149 assertions: audited geometry links [0.3, 0.26] m, reach 0.56 m, METAL_Q and VLA_Q mount limits and tip bounds, pick spot (349, 335), place bin (612, 218), one pose module, one schedule ATTEMPT_DELAYS, attempts drawn counter monotonicity, SimGrid conditions, no Arabic-Indic digits in EN)
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
