# VIEWED — D17 / rb-localization (w1) — §8 teaching-text weave, concept 4/15

Opened by w1 before push (L10): all 20 full-viewport shots + 18 of 20 card crops + the s1/s4 1440 crop spot-checks, this machine, this session. Captured with w5's IMPROVED d17-shots.mjs (ea07f2d: the narration **card** is anchored, not the bare <p>) — the 390 titles sit fully below the sticky header (rb-frames' clip note does NOT recur here).

## Per-frame lines (the crop proves the narration card; 15:07 #3)

- s1 ar 390 — clean. Full + crop: title «أين أنا؟» fully visible; الفكرة/مثال بالأرقام/في الواقع (AMCL nav2) read cleanly.
- s1 en 390 — clean; crop verifies title + full text.
- s1 ar 1440 — clean; uniform 200-tick cloud, hidden robot «؟», chip «٢٠٠ جسيم».
- s1 en 1440 — clean; "200 hypotheses" chip, same cloud.
- s2 ar 390 — clean. Crop verifies; numbers (1.35, 1.35) → (2.67, 2.58) and 1.38→1.50 م match the module; خطأ شائع + في الواقع (Perseverance visual odometry) legible.
- s2 en 390 — clean; same content verified.
- s2 ar 1440 — clean; spread cloud + «الحركة نفسها» note card.
- s2 en 1440 — clean; "the same motion" note card + narration panel.
- s3 ar 390 — clean. Crop verifies the four ranges (2.95 / 5.26 / 5.44 / 3.55 م) + في الواقع (fiducials).
- s3 en 390 — clean; crop verifies.
- s3 ar 1440 — clean; the four range labels render «٢.٩٥ / ٥.٢٦ / ٥.٤٤ / ٣.٥٥» — pixel-exact match with the narration's verified values; «المتوافق يقضي» chip.
- s3 en 1440 — clean; labels "2.95 m / 5.26 m / 5.44 m / 3.55 m" — exact match; "agreement glows".
- s4 ar 390 — clean. Crop verifies 1.50→0.12 م، 60% داخل 28 سم، خطأ شائع، في الواقع (AMCL adaptive N).
- s4 en 390 — clean; crop verifies.
- s4 ar 1440 — clean; converged cloud on the robot, chip «الخطأ ١٢ سم · 60% داخل 28 سم» — matches the narration numbers.
- s4 en 1440 — clean; chip "error 12 cm · 60% within 28 cm" — exact match.
- s5 ar 390 — clean. Crop verifies the error-curve numbers (1.38→0.12، يرفرف 0.07–0.25) and سؤال سريع with أ/ب/ج + «الجواب: ب».
- s5 en 390 — clean; crop + full verify the quick check a/b/c + "Answer: b".
- s5 ar 1440 — clean; mini-plot «خطأ التقدير (م)» shows the drop + flutter curve; chip «في الواقع: عقدة AMCL في حزمة nav2 بنظام ROS».
- s5 en 1440 — clean; "estimate error (m)" plot; chip "in real life: AMCL in ROS's nav2 stack".

## Honest notes

1. **1440 fold:** at 1440 the narration card is partially below the fold; the auto-crop records exactly the visible card band (top of card: title + first lines). The 390 shots + crops prove the full text of every step.
2. **Number provenance:** every number in the new narrations was computed from the seeded module this session (buildGuidedRun/buildRepeatRun, SEED 0xd606): ranges 2.95/5.26/5.44/3.55 · errors 1.38/1.50/0.12/0.12 · r60 0.28 m · cycle flutter 0.07–0.25 · truth path (1.35, 1.35, 0.62) → (2.67, 2.58, 0.88) · leg 1.8 m / 0.26 rad. The stage renders the same values (Arabic-Indic in AR) — narration (Western digits) and stage agree digit-for-digit.
3. **No prose-number law exists for rb-localization** (D6's laws are filter/loop behavior) — the E6-style discipline was applied manually: all pairs verified from the module before writing.
4. **Census unchanged:** 218 = 218 (bank untouched; the سؤال سريع is the inline §8 check, not a bank question).
