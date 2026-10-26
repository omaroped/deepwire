# D17/rb-ik VIEWED — the §8 teaching-text pass, concept 1 of 15 (AR 390 + 1440, EN mirror)

Opened every PNG below one by one (this file is the L10 record). Zoom crops cite the
tightest label per frame (ORDERS 15:07 #3): in this lane the tightest text IS the
narration panel itself (15 px), so each frame's crop is the panel card.

Honest notes: at 390 the scroll anchor pins the narration card under the fixed header,
so the step-title line clips at the viewport top edge — the narration body (the §8
payload) is complete in every shot. At 1440 the panel sits below the stage and its
text continues under the fold; the full narration is proven by the 390 set, the 1440
set proves the desktop stage+panel layout and the panel header (`crops/*-1440-narration-crop.png`).

## AR 390 (full viewport 390×844, pinned ?step=N, player paused)
- rb-ik-s1-ar-390-panel-after.png — s1 «اسأل بالعكس: ما الزوايا؟»: الفكرة + مثال بالأرقام (اسحبوا الهدف إلى 0.38 م/0.28 م → d ≈ 0.47 م) + في الواقع. crop: crops/rb-ik-s1-ar-390-panel-crop.png
- rb-ik-s2-ar-390-panel-after.png — s2 «مثلثٌ وقانون جيوب التمام»: drag-anchored example (cos γ ≈ 0.47 → γ ≈ 62°) + خطأ شائع + في الواقع (MoveIt/KDL). crop: crops/rb-ik-s2-ar-390-panel-crop.png
- rb-ik-s3-ar-390-panel-after.png — s3 «حلّان لهدف واحد»: d-invariance example (0.38/0.28 → d ≈ 0.47 م) + خطأ شائع + في الواقع. crop: crops/rb-ik-s3-ar-390-panel-crop.png
- rb-ik-s4-ar-390-panel-after.png — s4 «حين يختفي الحل»: 0.90 م reach / 0.95 م no-solution / 0.10 م inner hole + خطأ شائع + في الواقع. crop: crops/rb-ik-s4-ar-390-panel-crop.png
- rb-ik-s5-ar-390-panel-after.png — s5 «الحلّال الحقيقي أثناء العمل»: مثال + في الواقع + سؤال سريع (أ/ب/ج + الجواب: أ) — the §8.6 inline quick check. crop: crops/rb-ik-s5-ar-390-panel-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-ik-s1..s5-ar-1440-panel-after.png — desktop grid: stage left, panel below; crops/rb-ik-s{N}-ar-1440-narration-crop.png cite the panel header (step title + 2/5 counter + first line).

## EN mirror (same numbers, same structure; parity law)
- rb-ik-s{1..5}-en-390-panel-after.png + rb-ik-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: a".

## Laws
- tests/ci/rb-ik-plots.test.mjs GREEN (21 formula isolates, ≥16 u labels, geometry sane)
- tests/ci/rb-ik-loop.test.mjs GREEN
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see REPORTS.md)
