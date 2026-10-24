# Task 6-c — rb-localization text + quiz sub-agent (D6)

Date: 2026-10-25 · Branch: dev · Owner files: courses/robotics/concepts/rb-localization/content.yaml · src/content/quizzes/robotics-b.ts (+ regenerated src/content/robotics/rb-localization.ts, src/generated/content/rb-localization.ts)

## What I read first
- DIRECTOR.md §5 rb-localization (5-step room plan) + §8 (teaching-text structure 1–6, quiz rules) in full.
- courses/robotics/concepts/rb-ik/content.yaml — the accepted D4 step style (id/title/narration/duration, AR first, EN meaning-mirror).
- rb-localization content.yaml + meta.yaml + scene.yaml (scene loop desc lives in a separate labels module — not mine).
- src/lib/localization/scenario.ts — executed it to get the REAL numbers instead of trusting the brief.
- src/lib/quiz/types.ts, tests/ci/quiz-engine.test.mjs, scripts/quiz-census.mjs headers (shape laws).
- Validators: src/lib/course-package/validators*.ts (steps law: exactly 5, duration 6–20; body: exactly 3 paragraphs, keyTerms 4–6, realWorld exactly 3).

## Steps shipped (content.yaml, AR first / EN mirror)
| id | AR title | duration | AR narration words |
|----|----------|----------|--------------------|
| start | أين أنا؟ | 11 | 47 |
| move | الحركة تبعثر السحابة | 12 | 44 |
| sense | المعالم تصوّت بالمسافات | 13 | 45 |
| resample | الثقيل يُنسخ والخفيف يُحذف | 14 | 52 |
| repeat | الإيقاع يتقارب دورة بعد دورة | 14 | 53 |

- §8 checklist: worked example with real numbers in every step; خطأ شائع ×2 (move: "الحركة تصحّح التقدير" is false — motion only spreads belief; resample: "إعادة الاشتقاق تصنع معلومة جديدة" is false — it copies the likeliest); real life ×1 (repeat: AMCL في nav2 بنظام ROS 2).
- Loop desc (ar/en) rewritten: converge every cycle, kidnap every fourth, one sentence each.
- Overview paragraphs 2–3 + realWorld item 3 lightly retold for the room-and-landmarks story (exactly 3 paragraphs kept; p1, analogy, keyTerms, realWorld 1–2 untouched).

## Quiz shipped (src/content/quizzes/robotics-b.ts, rb-localization bank only)
- q1 mcq (PICTURE — frozen step 3): why most particles fade, a few grow heavy → prediction/measurement match.
- q2 mcq (PICTURE — step 4): what the solver does with faint particles at resampling → dropped, heavy copied.
- q3 mcq (conceptual): odometry moves+scatters vs sensing weighs+corrects.
- q4 ordering (4 items): move → sense/weigh → resample → converge.
- q5 matching (4 pairs): Odometry / Landmark / Resampling / AMCL.
- All explanations ≤ 240 chars per side (max used: 235), each teaches why the wrongs are wrong.

## Numbers cited (verified by RUNNING scenario.ts, not from the brief)
room 8×6 m · 4 numbered landmarks near corners · 200 particles · guided leg 1.8 m (dth 0.26) · measured ranges [2.95, 5.26, 5.44, 3.55] m (landmarks 1..4) · errors uniform 1.38 → moved 1.5 → first fix 0.12 → repeat series [0.12, 0.22, 0.25, 0.12, 0.07] · full series [1.38, 1.5, 0.12, 0.22, 0.25, 0.12, 0.07] · 60% of cloud within r60 = 0.28 m · loop: 4 cycles, kidnap on the 4th.

## ⚠ DISCREPANCY FOR PARENT
Brief said ranges [2.98, 5.34, 5.25, 3.51]; scenario.ts (HEAD and working tree identical on the guided run) produces [2.95, 5.26, 5.44, 3.55]. I taught the code truth (the brief's own law: "scenario.ts — THE REAL NUMBERS, do not invent"). If 6-a/6-b still tunes the seed/noise, my sense-step numbers (2.95 / 5.44) and quiz q1 ranges must be re-checked and the emitters re-run. Everything else (1.38/1.5/0.12/0.22/0.25/0.07, 0.28 m, 200, 1.8 m, 8×6) matches the brief exactly.

## Conventions followed
- Digits: Latin digits + dot decimals inside Arabic text — the corpus convention (zero Arabic-Indic digits exist in courses/** or src/content/**; e.g. py-types "0.1 + 0.2 يعطي 0.3"). Brief's example used Arabic-Indic; matching existing content won, per the brief's own instruction to check and match EXACTLY. Units spelled "متر/أمتار/سم" so the Q7.8 plausibility gate attributes them to distance_m.
- Bidi: Latin tokens inside AR as-is in parens, corpus style: (AMCL) (nav2) (ROS 2) (Odometry).

## Verification (all run from repo root, all exit 0)
1. bun scripts/emit-robotics-records.ts → "emitted 15 records"; git status shows src/content/robotics/rb-localization.ts M
2. bun run gen:registry → "emitted 49 files"; git status shows src/generated/content/rb-localization.ts M (the actual emitter of src/generated/content is gen:registry, not emit-robotics-records — both were run)
3. bun run courses:validate → all 3 courses OK
4. bun tests/ci/course-package-schema.test.mjs → ALL CHECKS PASSED
5. bun tests/ci/quiz-engine.test.mjs → ALL PASS
6. bun tests/ci/reading-time.test.mjs → ALL PASS
7. bun scripts/quiz-census.mjs → GREEN — 45/45 concepts · 218 questions total (networking 73, python 70, robotics 75)
8. bun run typecheck → OK
Extras: bun tests/ci/course-content-parity.test.mjs → PASS (byte-parity package ⇄ record ⇄ generated, 45/45) · bun run lint → 0 errors · bun tests/ci/rb-localization-filter.test.mjs (sibling's file, read-only check) → still green.

## Open questions for parent
1. The range-value discrepancy above (reconcile brief vs scenario.ts before evidence PNGs are shot).
2. worklog: the dispatch said /home/z/my-project/worklog.md (does not exist); the append-only ledger lives at deepwire/worklog.md — I appended there per the Q9.5 law (entry ≤ 15 lines, `---` + Task ID opener).
3. AR narrations are 44–53 words; strict unclamped AR dwell would want ≤ 27 words for a 14 s window, but the accepted D4/D5 style runs 30–53 words and dwellSeconds clamps at 14 — followed the accepted style per the brief's "≤ ~55 words" ceiling. Flag if the pacing validator (S381) ever lands.
