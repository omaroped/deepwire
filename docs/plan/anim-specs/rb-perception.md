# ANIMATION SPEC · rb-perception — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-perception-scene.tsx` (483 L),
`rb-perception-labels.ts` (151 L), `rb-perception-scene-texts.ts` (5 L),
`src/content/robotics/rb-perception.ts`, quiz receipt `src/content/quizzes/robotics-a.ts` (rb-perception block).
SME sheet `docs/sme-review/rb-perception.md` (seeded, unannotated).

## Concept
A robot perceives through five complementary eyes (camera/lidar/sonar/encoders/IMU) whose readings are noisy, must be fused (Kalman) into one estimate, and finally compressed into landmark features (scene header rb-perception-scene.tsx:4-20).

## Learning goal
After watching, the learner can name each eye's power AND its blindness (full 5-row table, labels:77-86,120-129), explain why two measurements of the same wall differ (noise, labels:93,136), and describe fusion as testimonies blended with a shrinking uncertainty halo (labels:94-98,137-141).

## Misconception prevented
"One good sensor is enough" and "sensors report exact truth". The scene counters verbatim: "لا عين تكفي وحدها — كل قوة تُجيب عن عمى" (labels:87,130) and "الضجيج ليس عيبًا في العين — هو طبيعة كل قياس" (labels:93,136).

## States & causal sequence (5 steps; narration 12+13+12+13+12 s, content rb-perception.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | gallery (12 s) | five sensor panels x={44,222,400,578,756} (scene:78) each rendering the SAME world its own way; the one world beneath (ground line + wall + robot + crate, 182-192); sight lines drop from panels to world (195-201) | panels stagger in 0.14 s apart (0.2→0.76), world last, sight lines final — eye→world dependency encoded by draw order |
| 1 | complement (13 s) | 5-row power/blindness table ROW_Y=[178..426] with Check/Cross columns and verdict line (210-259) | rows slide in 0.15 s apart; verdict lands last (1.2 s) AFTER all evidence rows |
| 2 | noise (12 s) | true wall x=430; two 16-point clouds jittered around it (267-274); amber "difference" connectors between the first 10 pairs (307-312); noise Note | clouds appear left then right (0.5/0.8 s), connectors at 1.1 s — the difference is shown only after both measurements exist |
| 3 | fusion (13 s) | three testimonies (cyan/pink/violet) funnel into the Kalman box (339-362); fused estimate flows out (365-368); raw cloud beneath; fused wall x=580 with shrinking green uncertainty rect 110→34 wide (389-398); uncertainty gauge bar 142→30 (409) | halo and gauge shrink on the SAME tween clock (delay 1.35/1.55, 1.2 s, comment 325-326) — one quantity, two views; deterministic pseudo-scatter via quantized jitter() (44-54, hydration-safe) |
| 4 | features (12 s) | raw cloud room (left, 90 authored points, door gap SKIPPED not painted over, 423-433) → extraction arrow → golden feature map: wall line, corner circle, door edge (420-479) | cloud → arrow → features ordering by delay 0.3/0.8/1.0 s |

## Facts & numbers shown (labels file:line → receipt)
- No numerals in labels. Qualitative claims: lidar "centimeter-accurate range" (labels:79,122) — no external receipt in repo UNVERIFIED (soft); "millions of points → handful of features" (labels:99,142) — rhetorical scale, no receipt.
- Content-only numbers (not shown in scene, no repo receipt): Waymo 5th-gen lidar 300 m (rb-perception.ts:57); Neato XV-11 2010 first sub-$400 home lidar (58) — UNVERIFIED (needs course constants / SME).
- Kalman filter naming (labels:95,138) — standard term; no attribution claimed in scene.

## Viewer controls
No bespoke handlers; scene does not consume `stepT` (destructure scene:56). Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224): prev/next, segmented click-to-seek, speed, pause, keyboard.

## Quality gaps (feed sweep phases)
1. NARRATION OVERCLAIM ×2 (SME protocol Q4): step 2 narration "الآن تتناوب اللوحات أمامكم" / "Now the panels alternate before you" (content:74,111) — the scene shows a STATIC table, nothing alternates; step 4 narration "Watch the fused wall hold steady even as each source dances on its own" (content:125) — sources don't dance in the guided step. Soften narration or animate.
2. `rb-perception-scene-texts.ts` is a one-string companion (T1 = "العين") — legal Q5.4 artifact but an odd shape; fold into the labels tree when labels next change.
3. Step-1 sonar panel renders only static arcs (146-153) while narration says the panels show "each eye's" rendering — acceptable, but the lidar/sonar micro-glyphs differ in information density from the camera's; sweep should check readability at 480×270 ambient sizes if reused.
4. Reduced-motion: shrink tweens (389-398, 409) are framer (gated) — good; but the whole scene is entrance-tween only, so reduced-motion loses no causality here. No gap beyond the systemic stepT class.
5. Encoders label "مقاييس دوران" (labels:71) vs content keyTerms wording — check AR consistency in the bilingual QA pass (Q5.7).
