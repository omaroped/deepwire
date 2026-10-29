# D17/rb-ik VIEWED — the §8 teaching-text pass, concept 1 of 15 (AR 390 + 1440, EN mirror)

Opened every PNG below one by one (this file is the L10 record). Zoom crops cite the
tightest label per frame (ORDERS 15:07 #3): in this lane the tightest text IS the
narration panel itself (15 px), so each frame's crop is the exact narration-card clip.

**L21 re-frame (ORDERS 16:44, Oct 29):** the first batch anchored the bare narration
`<p>`, which left the step-title line clipped under the fixed header at 390. The
anchor now pins the whole CARD (title + text) 92 px below the header, and the crops
are captured as exact card clips in the same pass (scripts/d17-shots.mjs). All 20
full viewports + 20 crops re-shot 2026-10-29; the title line is fully visible in
every 390 frame (see crops/rb-ik-s1-ar-390-narration-crop.png). Honest note kept: at
1440 the panel sits below the stage and the narration continues under the fold — the
full narration is proven by the 390 set; the 1440 set proves the desktop stage+panel
layout and the panel header.

## AR 390 (full viewport 390×844, pinned ?step=N, player paused)
- rb-ik-s1-ar-390-panel-after.png — s1 «اسأل بالعكس: ما الزوايا؟»: title + 1/5 fully below the header; الفكرة + مثال بالأرقام (0.38 م/0.28 م → d ≈ 0.47 م) + في الواقع. crop: crops/rb-ik-s1-ar-390-narration-crop.png
- rb-ik-s2-ar-390-panel-after.png — s2 «مثلثٌ وقانون جيوب التمام»: drag-anchored example (cos γ ≈ 0.47 → γ ≈ 62°) + خطأ شائع + في الواقع (MoveIt/KDL). crop: crops/rb-ik-s2-ar-390-narration-crop.png
- rb-ik-s3-ar-390-panel-after.png — s3 «حلّان لهدف واحد»: d-invariance example (d ≈ 0.47 م) + خطأ شائع + في الواقع. crop: crops/rb-ik-s3-ar-390-narration-crop.png
- rb-ik-s4-ar-390-panel-after.png — s4 «حين يختفي الحل»: 0.90 م reach / 0.95 م no-solution / 0.10 م inner hole + خطأ شائع + في الواقع. crop: crops/rb-ik-s4-ar-390-narration-crop.png
- rb-ik-s5-ar-390-panel-after.png — s5 «الحلّال الحقيقي أثناء العمل»: مثال + في الواقع + سؤال سريع (أ/ب/ج + الجواب: أ) — the §8.6 inline quick check. crop: crops/rb-ik-s5-ar-390-narration-crop.png

## AR 1440 (full viewport 1440×900, stage + panel)
- rb-ik-s1..s5-ar-1440-panel-after.png — desktop grid: stage left, panel below; crops/rb-ik-s{N}-ar-1440-narration-crop.png cite the panel card (step title + counter + first lines).

## EN mirror (same numbers, same structure; parity law)
- rb-ik-s{1..5}-en-390-panel-after.png + rb-ik-s{1..5}-en-1440-panel-after.png — The idea / Worked example / Common mistake / In real life / Quick check all render; s5 quick check a/b/c + "Answer: a". crops/rb-ik-s{N}-en-390-narration-crop.png + crops/rb-ik-s{N}-en-1440-narration-crop.png.

## Laws
- tests/ci/rb-ik-plots.test.mjs GREEN (21 formula isolates, ≥16 u labels, geometry sane)
- tests/ci/rb-ik-loop.test.mjs GREEN
- courses:validate GREEN; gen:registry re-emitted; quiz census before/after: 218 questions, robotics 75 (unchanged — text-only pass; see docs/director/REPORTS.md)
