# ANIMATION SPEC · rb-see-think-act — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-see-think-act-scene.tsx` (376 L),
`rb-see-think-act-labels.ts` (103 L), `src/content/robotics/rb-see-think-act.ts`,
`src/content/seeds.ts:128-132`, quiz receipt `src/content/quizzes/robotics-a.ts` (rb-see-think-act block).
SME sheet `docs/sme-review/rb-see-think-act.md` (seeded, unannotated).

## Concept
The fundamental robot loop — see → think → act — with the return arrow as the whole secret: open loop crashes, closed loop converges, loop rate must match the world's speed, and every robot body runs the same cycle (scene header rb-see-think-act-scene.tsx:3-12).

## Learning goal
After watching, the learner can draw the three-node cycle with its feedback return (step 1), explain open-vs-closed loop via the crash and the shrinking error wedge/bar (steps 2-3), order loop rates 5 Hz → 50 Hz → 8 kHz for home/car/racing drone (step 4), and transfer the loop to vacuum/drone/cobot bodies (step 5).

## Misconception prevented
"Programming a path is enough — sensing is optional" (open-loop confidence). The struck box, the severed feedback arrow (scene:166-171) and "no eye checks, no decision corrects" (labels:52,82) are the counter-evidence. (SME GAP: needs SME.)

## States & causal sequence (5 steps; narration 11+12+12+12+12 s, content rb-see-think-act.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | cycle (11 s) | triangle of eye(480,200)/think(700,380)/act(260,380) with breathing Auras (62-64), three colored arrows eye→think→act and the green world→eye return (67-74), feedback chip "the whole secret" (120) | nodes in see→think→act order, world+feedback LAST (1.3 s) — the return arrow is the punchline |
| 1 | open (12 s) | dashed danger programmed path (140), box drops in at 0.9 s (145-148), robot slides in and stops INSIDE the box (150-155), impact marks at 1.55 s (157-161), Cross + "collision!", severed feedback arrow X (167-171) | event chain: path → obstacle → crash → verdict; the severed arrow names the cause (no feedback) |
| 2 | closed (12 s) | desired green path; actual cyan path whose control points pull toward it as stepT advances (`inset=(1-err)·26`, 185-187, 204-209); error wedge fades (214); robot rides the path; error bar width + % readout are live functions of stepT (230-234, color flips at err 0.4) | FULLY stepT-pure — scrub = scrub; the % readout is computed, never faked |
| 3 | frequency (12 s) | 3 rows: 5 Hz / 50 Hz / 8 kHz chips + tick-density bars 10/26/64 ticks (253-278), latency caption "latency = deciding about an old world" (283-285) | row stagger 0.3 s; tick COUNT (not length) encodes frequency — honest at 3 orders of magnitude |
| 4 | everywhere (12 s) | three body panels: vacuum + bed leg (301-311), X-frame drone + balance arrows (314-337), cobot arm rotated away from a human hand (340-367); "the same loop" chip (371) | panels stagger; all static illustrations; the unifying chip lands last |

## Facts & numbers shown (labels file:line → receipt)
- "5 Hz" home robot, "50 Hz" self-driving car, "8 kHz" racing drone — scene:255-257, HARD-CODED in the component (not in the labels contract). No numeric receipt in repo; narration only says "few / tens / thousands" (content:88,125) and Betaflight supports the drone magnitude (content:57). Exact values UNVERIFIED — SME should source (50 Hz and 8 kHz are plausible industry figures).
- Error % readout — computed from stepT (scene:232), self-receipted ✓.
- Tick counts 10/26/64 — decorative density mapping (scene:274), self-consistent with 5:50:8000 (log-ish), fine.
- ISO/TS 15066 cobot link — content rb-see-think-act.ts:58 only, not staged (no number) — consistent with rb-laws receipts.

## Viewer controls
No bespoke handlers. Step 3 is the stepT showcase (error convergence); step 1 uses breathing Aura loops (shared component; opacity-only, B.2-legal). Universal player only (concept-overlay.tsx:119-150; terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. NUMBERS OFF-CONTRACT: Hz values live in the component rows array (scene:255-257) while every other string is in the labels tree — move to labels AND add receipts.
2. NARRATION OVERCLAIMS: step 4 "watch what happens when the rate slows before a fast obstacle… delay becomes collision" (content:88,125) — nothing slows or collides in the step (static ladder); step 2 "the only safety here is a steel cage" (74,111) — no cage drawn; step 5 "a collaborative arm easing away from every human touch" (95,132) — the arm is a static rotated pose, no ease-away. Rebuild: animate or soften.
3. DEAD NODE: `<circle r={0}>` at scene:282 renders nothing — leftover.
4. Codemod whitespace artifacts inside `<Lbl>` bodies (83-85, 94-97, 109-112, 231-234, 242-245).
5. Step-2 robot "slides in and stops inside the box" (150-155) — the crash reads as a gentle arrival; impact marks land 0.65 s later without any recoil — consider a one-frame nudge for causality (SME judgment).
6. Reduced-motion: step-3 convergence is stepT-driven (systemic clock gap); Aura breathing is opacity-only (legal) but confirm shared implementation carries reducedMotion gating.
