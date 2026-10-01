# ANIMATION SPEC · rb-localization — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-localization-scene.tsx` (507 L),
`rb-localization-labels.ts` (104 L), `src/content/robotics/rb-localization.ts`,
`src/content/seeds.ts:138-142`, quiz receipt `src/content/quizzes/robotics-b.ts` (rb-localization block, 5 questions).
SME sheet `docs/sme-review/rb-localization.md` (seeded, unannotated).

## Concept
Localization answers "where am I on a known map?": odometry alone drifts quadratically, GPS dies indoors, and a particle filter (AMCL) fuses map + lidar scan into a live pose estimate (scene header rb-localization-scene.tsx:3-22).

## Learning goal
After watching, the learner can explain why encoder-only position estimation accumulates unbounded drift (labels.ar.s2Hint:46), why satellites fix outdoors but not under a roof (labels:53,84), and how the particle cloud's two phases — motion scatters, sensing weighs — converge on the true pose (labels:59,90; CLOUD_SPLIT scene:326).

## Misconception prevented
"Encoders/GPS alone tell the robot where it is." Odometry trail visibly diverges from the truth path while wheels keep counting (scene:148-238); the ±3 m outdoor fix is invalidated indoors by an exploding error balloon (243-318). (SME GAP: needs SME — not itemized in receipts; inferred from scene structure.)

## States & causal sequence (5 steps; narration 10+12+11+14+12 s, content rb-localization.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | question (10 s) | known map card (green segments ON drawn walls, 97-113) above; unknown corridor + robot with dashed danger halo (116-131); "?" medallion interrupting the connector (134-141) | map → corridor → link ordering: the missing link appears only after both ends exist |
| 1 | odometry (12 s) | robot glides 300 px by smoothstep(stepT) while drift = 52·stepT² (151-152); wheels' spokes rotate with stepT (188); odometry bezier trail follows; red drift gauge connects robot→truth line; trail label RIDES the robot (155-157,231-236); note leader tracks the wheels (158-160,217-226) | pure functions of stepT — scrub = scrub; gap grows slowly then visibly (quadratic claim encoded in the formula) |
| 2 | gps (12 s) | outdoors: 3 satellites, converging dashed signals, clean fix circle + Check; indoors: roof bar, 3 signals dying at the roof with Cross marks, error radius r = 54+16·stepT swells (246) | error balloon is stepT-driven; capped inside the card (comment 244-245) |
| 3 | particles (14 s) | 26 quantized-scatter particles around the true pose; cloud scale = two-phase clock: beat A 0→0.35 swells ×1.45, beat B 0.35→1 collapses (CLOUD_SPLIT 326-330); low-weight dots fade below k<0.7 (335,365-378); lidar beam sweeps 2π with stepT (338-340) | scatter→weigh causality is IN the stepT function, not in delay chains; chips "motion scatters"/"sensing weighs" pin the two beats (392-396) |
| 4 | amcl (12 s) | map + scan cards flow into the AMCL node; pose flows out to a consumer map; payload dots ride bezier/linear paths via frac(stepT·0.9+phase), phase-offset 0/0.33/0.66 so streams never pulse in unison (424-433,479-488); static pose readout "x 4.2 · y 7.8 · θ 12°" | continuous flow = player clock; dot count and phases are constants |

## Facts & numbers shown (labels file:line → receipt)
- "360° · tick" / "360° لكل نبضة" — labels:48,79. NO receipt; wording ambiguous (reads as one tick per revolution — opposite of a plausible encoder spec). UNVERIFIED, SUSPECT — SME must re-source or reword.
- "±0.1% / m" encoder accuracy — labels:49,80. NO receipt in repo. UNVERIFIED.
- "±3 m" outdoor GPS accuracy — labels:58,89. NO receipt in repo (typical civil-GPS figure but unreceipted here). UNVERIFIED.
- "x 4.2 · y 7.8 · θ 12°" pose readout — labels:69,100. Illustrative demo values (tabular-nums, scene:468); harmless but never labeled as illustrative.
- Content-only receipts, not shown in scene, no external receipt: Amazon warehouse fiducial markers (rb-localization.ts:57), Stanley 2005 DARPA Grand Challenge (58) — UNVERIFIED (needs course constants).

## Viewer controls
No bespoke handlers; all motion is (step, stepT)-pure (header law 20-23). Universal player only: prev/next, segmented click-to-seek, speed, pause, keyboard (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224). Because causality lives in stepT, this scene survives scrubbing best-in-track.

## Quality gaps (feed sweep phases)
1. NARRATION OVERCLAIM: step 5 "راقبوا الرقم المتغير: عدد الجسيمات يتكيف" / "Watch the changing number: the particle count adapts" (content:95,132) — the scene shows a STATIC pose triple and no particle count anywhere. Add an adaptive particle count or rewrite narration.
2. UNRECEIPTED numbers: 360°/tick (suspect), ±0.1%/m, ±3 m (labels:48-49,58,79-80,89) — the scene header even claims "including the numeric readouts" live in the labels tree (labels:3-5) but nothing sources them. Route through facts receipting.
3. Step 3 narration promises reflection/multipath ("الإشارة تنعكس على الجدران وتخبو", content:81,118) — scene renders only 3 crossed dashes at the roof (300-305); no reflection is drawn. Minor overclaim.
4. `qj()` jitter and `cloudScale` constants (×1.45, k<0.7 fade) are magic numbers without motion-map rows — name them (cf. rb-perception's documented jitter comment).
5. Reduced-motion: steps 1-4 are stepT-pure (rAF clock keeps advancing under prefers-reduced-motion) — the systemic gap; framer entrances are gated but the teaching motion is not.
