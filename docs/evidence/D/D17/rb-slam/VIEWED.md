# VIEWED — D17 / rb-slam (w1) — §8 teaching-text weave, concept 5/15

Opened by w1 before push (L10): all 20 full-viewport shots + all 10 (390) narration card crops + s1/s4 1440 crop spot-checks, this machine, this session. w5's improved card-anchor framing (390 titles fully below the sticky header).

## Per-frame lines (the crop proves the narration card; 15:07 #3)

- s1 ar 390 — clean. Full + crop: title «لغز الدجاجة والبيضة» visible; الفكرة/مثال بالأرقام (5.2 × 3.2 م، 52 × 32، 1664 خلية، 10 سم)/في الواقع (مكنسة الروبوت) legible.
- s1 en 390 — clean; crop verifies full text.
- s1 ar 1440 — clean; the two-arrow puzzle stage «الموقع؟ ⇄ الخريطة؟», hidden robot «؟», footer «الشبكة: ٥٢ × ٣٢ = ١٦٦٤ خلية · ١٠ سم» — digit-exact with the narration.
- s1 en 1440 — clean; footer "grid 52 × 32 = 1664 cells · 10 cm" — exact.
- s2 ar 390 — clean. Crop verifies 24 شعاعًا / 270° / 2.2 م / 19% / 15 م / 81% + في الواقع (GMapping/Cartographer).
- s2 en 390 — clean; crop verifies.
- s2 ar 1440 — clean; fan stage «٢٤ شعاعًا»، «المدى ٢.٢٠ م»، «المسار ١٥٫٠٠ م»، coverage chip.
- s2 en 1440 — clean; side stats "24 rays · range 2.20 m · path 15.00 m" — exact match.
- s3 ar 390 — clean. Crop verifies 0.34 م drift + خطأ شائع + في الواقع (warehouse dock).
- s3 en 390 — clean; crop verifies.
- s3 ar 1440 — clean; drift stage «الأثران يتسلسلان · ٠ سم» (animates to 34 cm), believed vs truth trails in the stamped grid.
- s3 en 1440 — clean; "drift creeps in · 0 cm" card, believed/truth legend.
- s4 ar 390 — clean. Crop verifies العقدة 9→العقدة 0، تناقض 0.32 م، بقايا 7 سم، خطأ شائع + في الواقع (Cartographer graph optimization).
- s4 en 390 — clean; crop verifies.
- s4 ar 1440 — clean; pose-graph stage «إغلاق الحلقة · الخطأ ٣٢ سم»، S9→S0 edge, «نقطة البداية» — exact match with the narration's 0.32 م.
- s4 en 1440 — clean; "loop closure · error 32 cm" — exact.
- s5 ar 390 — clean. Crop verifies 81% / جولة 15 م + nav2/AMCL في الواقع + سؤال سريع أ/ب/ج + «الجواب: ب — البقايا القصوى بعد الجذب 7 سم فقط».
- s5 en 390 — clean; crop + full verify the quick check + "Answer: b — … just 7 cm."
- s5 ar 1440 — clean; final grid «في العالم الحقيقي»، «التغطية ٨١٪»، the three-problem table (تحديد الموقع / الرسم / SLAM) — matches the narration's table.
- s5 en 1440 — clean; "coverage 81%", "localization / mapping / SLAM" table — exact.

## Honest notes

1. **Number provenance:** every number re-verified from src/lib/slam/slam.ts this session: GRID 52×32=1664 cells @0.1 m · RAYS 24 · FOV 270° · RANGE 2.2 m · PATH_LEN 15.00 m · DRIFT_MAX 0.34 m · LOOP_ERROR_M 0.320 · relaxError worst residual 7.0 cm · coverage first station 19% → final 81% (GRID_STAGES series 0,19,31,…,81). The stage renders the same values — digit-for-digit in both languages.
2. **"Three strong constraints" dropped:** the old s4 text said "بثلاثة قيود قوية / three strong constraints" — I could not verify the count 3 from the module (scan-match constraint set is authored in the scene steps, not the pure module), so the weave says "قيود قوية / strong constraints" without the count. Flagging for w5 (scene owner) to either pin the count in a law or keep it uncounted.
3. **1440 fold:** narration card partially below the fold at 1440 (auto-crop records the visible band); 390 shots + crops prove the full text.
4. **AR decimal mark:** the AR side stat «المسار ١٥٫٠٠ م» renders its Arabic decimal separator very thin at stage size (can read as «١٥٠» at a glance); the EN "15.00 m" is unambiguous. Scene-owned formatting (w5) — noted, not touched.
5. Census unchanged: 218 = 218 (bank untouched; the سؤال سريع is the inline §8 check).
