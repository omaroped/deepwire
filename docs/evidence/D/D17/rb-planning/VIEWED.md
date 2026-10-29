# VIEWED — D17 / rb-planning (w1) — §8 teaching-text weave, concept 6/15

Opened by w1 before push (L10): all 20 full-viewport shots + all 10 (390) narration card crops, this machine, this session. w5's card-anchor framing; 390 titles fully visible.

## Per-frame lines (the crop proves the narration card; 15:07 #3)

- s1 ar 390 — clean. Full + crop: الفكرة/مثال بالأرقام (12×8، 0.5 م، 6×4 م)/في الواقع (costmap) legible; title «الأرضية تصير شبكة» visible.
- s1 en 390 — clean; crop verifies full text.
- s1 ar 1440 — clean; grid stage with walls A/B, A→B dashed line, «الخريطة معروفة — لماذا لا نمشي مستقيمًا؟».
- s1 en 1440 — clean; "the map is known" card, "why not just walk straight?" pill.
- s2 ar 390 — clean. Crop verifies g:5/h:15/f:20، خطأ شائع، 53 مغلقة/87 مفتوحة + في الواقع (Dijkstra/A* in every planning library).
- s2 en 390 — clean; crop verifies.
- s2 ar 1440 — clean; frontier legend «مغلقة/مفتوحة» + «f = g + h» chip at expansion start.
- s2 en 1440 — clean; "closed 0 · open 1" + f = g + h chip.
- s3 ar 390 — clean. Crop verifies gaps (3,3)/(6,6)، 24 بدل 18 + في الواقع (came_from backward walk).
- s3 en 390 — clean; crop verifies.
- s3 ar 1440 — clean; chips «التكلفة ٢٤ خطوة» و«مستقيمًا ١٨ خطوة» + «قراءة الجواب» card — digit-exact with the narration.
- s3 en 1440 — clean; "cost 24 steps / straight 18 steps" — exact.
- s4 ar 390 — clean. Crop verifies 24 × 0.5 م = 12 م + في الواقع (nav2 planner/controller split).
- s4 en 390 — clean; crop verifies.
- s4 ar 1440 — clean; robot on the lit S path, «الروبوت يسير على المسار · مضى ٠ سم».
- s4 en 1440 — clean; "the robot on the path · travelled 0 cm".
- s5 ar 390 — clean. Crop verifies الجشع يصطدم عند (3,5) + خطأ شائع + في الواقع (nav2 A*/Dijkstra) + سؤال سريع أ/ب/ج + «الجواب: ب».
- s5 en 390 — clean; crop + full verify the quick check + "Answer: b".
- s5 ar 1440 — clean; greedy-fail stage «الجشع: فشل» + «A*: ٢٤ خطوة» — exact.
- s5 en 1440 — clean; "greedy: failed / A*: 24 steps" — exact; "in real life" nav2 card.

## Honest notes

1. **Number provenance:** every number re-verified from src/lib/planning/ this session (buildAstarRun: cost 24, opened 87, closed 53; buildGreedyRun: reached=false, hit (3,5), 6 cells walked; manhattan 18; labelledCells f = g + h with the g:5/h:15/f:20 cell; gaps (3,3)/(6,6) on the path). The stage renders the same values — digit-for-digit in both languages.
2. **Census unchanged:** 218 = 218 (bank untouched; the سؤال سريع is the inline §8 check).
3. **1440 fold:** narration card partially below the fold at 1440 (auto-crop records the visible band); the 390 shots + crops prove the full text of every step.
4. **Queue complete:** with rb-planning this closes the w1 queue from ORDERS 18:32 (rb-localization → rb-slam → rb-planning, all landed).
