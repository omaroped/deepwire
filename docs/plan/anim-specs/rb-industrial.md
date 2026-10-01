# ANIMATION SPEC · rb-industrial — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-industrial-scene.tsx` (324 L),
`rb-industrial-labels.ts` (106 L), `src/content/robotics/rb-industrial.ts`,
`src/content/seeds.ts:108-112`, quiz receipt: NONE — `robotics-a.ts` covers rb-laws/timeline/service/questions/see-think-act/perception only; `robotics-b.ts` starts at rb-localization. rb-origins + rb-industrial have NO quiz (gap for the quiz phase).
SME sheet `docs/sme-review/rb-industrial.md` (seeded, unannotated).

## Concept
Unimate (1961, GM's Ternstedt plant): a three-joint FK arm whose pick-and-place cycle — repeatability, tireless operation, zero injuries on the most dangerous job — created the industrial-robot economy (scene header rb-industrial-scene.tsx:3-11).

## Learning goal
After watching, the learner can name the kinematic chain θ1 shoulder/θ2 elbow/θ3 wrist and what each contributes (labels:49-52,81-84), scrub the full pick-cycle phases home→reach→grip→swing→release→return (phase table CYCLE scene:35-44; phase labels 86-90), and cite why the arm displaced humans from die-casting.

## Misconception prevented
"Industrial arms are general humanoids" / "robots took jobs for cheapness alone". The scene frames the swap as safety ("hazardous job" note labels:43,75; "precision that never tires and never fears" labels:64,96). (SME GAP: needs SME — not itemized in receipts.)

## States & causal sequence (5 steps; narration 11+12+14+11+11 s, content rb-industrial.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | context (11 s) | persistent stage furniture: die-cast machine block (DeviceBlock 330,330) + output belt (BeltBlock 640,330) + arm at home pose; 1961 chip + context Note (192-201) | furniture persists across ALL steps; context note only in step 0 |
| 1 | anatomy (12 s) | same arm, static pose t=0.14, numbered bearings 1/2/3 ABOVE links (`showTags`, 111-117), θ1/θ2/θ3 labels at FK'd positions (211-219), chain Note (209) | bearings are static siblings over rotating groups — pivots visibly fixed (comment 110) |
| 2 | cycle (14 s) | THE player-clock step: `t = stepT` (129); pose = smoothstep-interpolated CYCLE table of 8 keyframes (th1/th2/th3/grip/payload); gripper splay = 6+grip·10 (73); payload rides the chain until release (98-101); phase badge recomputed from t thresholds 0.12/0.18/0.32/0.62/0.78 (231-237); landed part rect appears when t>0.62 (142-144) | pure function of stepT — scrubbing scrubs the arm; the badge text and the geometry can never disagree (both derive from t) |
| 3 | why (11 s) | three stat cards: ±0.05 inch / 24/7 hours / 0 injuries + green Check (256-287) | cards stagger in 0.15 s apart; value and unit never share a band (M15 comment 267) |
| 4 | impact (11 s) | economic Note (3 bullets) + 6 rising adoption bars (scaleY 0→1 staggered 0.1 s, 298-313), axis label | bars are symbolic (no numbers) — the Note carries the claims |

## Facts & numbers shown (labels file:line → receipt)
- "1961", GM Ternstedt plant — scene:195, labels:45-46,77-78; receipt rb-industrial.ts:13/67,104 + seeds.ts:110 tagline.
- "±0.05 inch" repeatability — scene:258, labels:60,92; narration receipt says "نصف عُشر البوصة" (half a tenth) rb-industrial.ts:88 AR but EN:125 says "within a tenth of an inch" — AR/EN disagree (0.05 vs 0.1). No external receipt UNVERIFIED; SME must source the true Unimate spec and align EN wording.
- "24/7 hours" continuous operation — scene:259, labels:61,93; rhetorical, receipt = narration 88,125.
- "0 injuries" — scene:260, labels:62-63,94-95; receipt = narration only ("صفر إصابات في أخطر مهمة"). Strong historical claim with NO external receipt — UNVERIFIED, flag to SME (real Unimate history includes incidents).
- "One arm replaced three full shifts", "recouped within two years" — labels:66-67,98-99; receipt = narration 95,132 only UNVERIFIED.
- "millions across the world's factories" — labels:70,102; soft receipt rb-industrial.ts:58 ("exceed four million") UNVERIFIED externally.
- Engelberger/Unimation 1962, first arm priced "less than a car" — content:57 only, not staged UNVERIFIED.

## Viewer controls
Step 2 is explicitly scrub-driven: narration instructs "drag the progress bar to drive the arm" (labels:59,91 — cycleHint), delivered by the universal PlayerBar's segmented seek (terminal-frame.tsx:210-224). Plus standard prev/next/speed/pause/keyboard (concept-overlay.tsx:119-150). The phase badge is the scene's state-sync readout for that scrub.

## Quality gaps (feed sweep phases)
1. AR/EN FACT DIVERGENCE: "half a tenth of an inch" (نصف عُشر, content:88) vs "a tenth of an inch" (content:125) vs staged "±0.05" (scene:258) — three renderings of one claim; reconcile at SME review and add a receipt.
2. "0 injuries" is a strong unreceipted historical claim staged as a stat card — highest-priority fact-check in this concept.
3. "24/7 hours" unit pairing reads malformed (24/7 is not an hour count) — copy fix.
4. Dead re-export: scene:14 duplicates the labels import path (registry imports from the labels file directly); same dead-code class as rb-origins scene:24.
5. Codemod whitespace artifacts inside `<Lbl>` bodies (scene:269-271 etc.).
6. Adoption bars use hard-coded gradient opacities (0.28+i·0.12, scene:307,309) — decorative, fine, but they encode "growth" with no axis numbers; narration calls them "the adoption curve" (132) — acceptable, keep symbolic but note for SME.
