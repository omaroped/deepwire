# D17/rb-kinematics VIEWED — the §8 teaching-text pass, concept 2 of 15 (AR first, EN mirror)

Opened one by one: every AR 390 narration crop (s1–s6), the EN 390 crops (s1, s4, s6),
the full 390 s2-ar and the full 1440 s4-ar. Every one of the 24 full shots was
additionally machine-verified by the shooter log, which prints the rendered card
title per frame after the 6.5 s pinned-step settle (all 24 matched their step).
Crops are exact narration-card clips captured in the same pass (L21 framing: the
card is anchored 92 px below the sticky header, so the step title is fully visible
in every 390 frame). Honest note (same as accepted rb-ik): at 1440 the panel sits
below the stage and the narration continues under the fold — the full narration is
proven by the 390 set; the 1440 set proves the desktop stage+panel grid and the
chain ledger tokens (l1·cos q1 / +l2·cos(q1+q2) / +l3·cos(q1+q2+q3)).

## AR 390 (full viewport 390×844, pinned ?step=N, player paused)
- s1 «سلسلة من المفاصل والوصلات» — الفكرة (وصلة تحمل، مفصل يتحرك) + مثال بالأرقام (0.42+0.34+0.23 = 0.99 م نصف قطر القبة) + في الواقع (URDF في ROS). crop: crops/rb-kinematics-s1-ar-390-narration-crop.png
- s2 «عدّ الحركات المستقلة» — الفكرة + خطأ شائع (عدّ الوصلات بدل المفاصل) + مثال (0.42+0.34+0.23 م امتداد لا حركة) + في الواقع (6-axis). crop: crops/rb-kinematics-s2-ar-390-narration-crop.png
- s3 «الزوايا في، الموضع خارج» — مثال بالأرقام drag/stage-anchored (q = 22°/+36°/+18° → الطرف (0.63، 0.67) م كما تطبعه لوحة موضع الأداة) + خطأ شائع (الزاوية عن الأرض بدل الوصلة السابقة) + في الواقع (/joint_states). crop: crops/rb-kinematics-s3-ar-390-narration-crop.png
- s4 «الحركة الأمامية سلسلة دوران» — مثال (38°/+54°/−14° → الحدود (0.33، 0.26) → (0.32، 0.60) → (0.37، 0.82)؛ 0.99 م أطوال مقابل 0.90 م بُعدًا — جمع متجهات) + خطأ شائع + في الواقع (tf2). crop: crops/rb-kinematics-s4-ar-390-narration-crop.png
- s5 «حلقة الوصول» — مثال (خارجي 0.99 م، داخلي 0 م، القبة نصفها العلوي، q1 بين ≈10° و≈90°) + خطأ شائع (الوصول تحت الأرض) + في الواقع (working range). crop: crops/rb-kinematics-s5-ar-390-narration-crop.png
- s6 «لماذا ستة مفاصل؟» — الفكرة + مثال (3+3 = 6، والإنسان درجة سابعة) + في الواقع (UR/KUKA) + سؤال سريع (أ/ب/ج + الجواب: ب) — the §8.6 inline quick check. crop: crops/rb-kinematics-s6-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-kinematics-s1..s6-ar-1440-panel-after.png — desktop grid; the s4 full shows the chain ledger (سجل الحدود) beside the arm; crops/rb-kinematics-s{N}-ar-1440-narration-crop.png cite the panel card.

## EN mirror (same numbers, same structure; parity law)
- rb-kinematics-s{1..6}-en-390-panel-after.png + rb-kinematics-s{1..6}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s6 quick check a/b/c + "Answer: b". crops/rb-kinematics-s{N}-en-390-narration-crop.png + crops/rb-kinematics-s{N}-en-1440-narration-crop.png.

## Stage facts (verified against the pure modules, not eyeballed)
- LINKS [0.42, 0.34, 0.23] → REACH {inner: 0, outer: 0.99} (reachAnnulus); TARGET_Q [22°,+36°,+18°] → tip (0.63, 0.67); CHAIN_Q [38°,+54°,−14°] → partial sums (0.33,0.26)→(0.32,0.60)→(0.37,0.82), tip dist 0.90; sway q1 ≈ [10°, 90°]. All fk()-computed via bun from rb-kinematics-poses.ts + rb-kit/fk.ts.

## Laws
- tests/ci/rb-kinematics.test.mjs GREEN (196 assertions)
- typecheck GREEN; courses:validate GREEN; gen:registry re-emitted; no-inline-bilingual / no-arabic-literals / course-content-parity / text-dir GREEN; plausibility scan: 0 warnings for rb-kinematics
- quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
