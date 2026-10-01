# ANIMATION SPEC · rb-laws — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/robotics/rb-laws-scene.tsx` (481 L),
`rb-laws-labels.ts` (139 L), `src/content/robotics/rb-laws.ts`,
`src/content/seeds.ts:103-107`, quiz receipt `src/content/quizzes/robotics-a.ts:12-155`.
SME sheet `docs/sme-review/rb-laws.md` (seeded, unannotated).

## Concept
Asimov's Three Laws (Astounding, March 1942, "Runaround") are a narrative priority ladder, not robot software — real machine safety is engineered: fences, separation, e-stop (ISO 10218) and cobot force limits (ISO/TS 15066) (scene header rb-laws-scene.tsx:3-16; labels.ar.noConscience:86).

## Learning goal
After watching, the learner can recite the three laws in priority order with their chained yield-conditions (labels:65-70; scene ladder step), explain Speedy's orbit as Law-2-inward vs Law-3-outward equilibrium (scene:180-259), and name the engineering substitutes ISO 10218 / ISO/TS 15066 (labels:85,93).

## Misconception prevented
"The Three Laws govern real robots." Step 4/5 counter it verbatim: "لا يُبرمَج القانون الأول — يُفرَض هندسيًا" / "the First Law is never programmed — it is imposed by engineering" (rb-laws-labels.ts:86,128; content rb-laws.ts:15,41). (SME GAP: needs SME — misconception not itemized in any receipt; inferred from scene rhetoric.)

## States & causal sequence (5 steps; narration 10+11+12+12+12 s, content rb-laws.ts:62-135)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | story (10 s) | pulp cover (170,150 250×330) with planet art + date plate; open "Runaround" page (530,168 280×292); dashed beam cover→page (scene:77-129) | date-plate glow is a ONE-SHOT opacity pulse 0.4→1→0.4 over 2.4 s (90, comment "guided quiescence D-022") — deliberate, not a perpetual loop |
| 1 | laws (11 s) | three law bars y=140/252/364 (red/amber/green), rank badges shrink 20/17/14, cascade arrow up x=866 (136-175) | staggered slide-ins 0.25 s apart; arrow appears last (delay 1.1) so "higher prevails" lands after both ends are visible |
| 2 | loophole (12 s) | selenium crystal in danger zone r=58 at (480,344); orbit r=140; Speedy Device on orbit via `rotate(stepT·720°)` (180-259); Law-2 card arrow points INWARD, Law-3 arrow OUTWARD (204-221) | orbit angle is a pure function of stepT — two revolutions per step, scrub-safe (186,249); balance chip below orbit bottom (255-257) |
| 3 | reality (12 s) | fence rect 150,170→510,470 with 8 bars; static 3R SteelArm FK on pedestal; e-stop mushroom; DimLine separation 512→688; ISO 10218 chip + note (309-363) | entrance-only; arm angles hard-coded (th1=−80, th2=35, th3=−90, scene:267-269), bearings drawn above links (293-304) |
| 4 | cobots (12 s) | force gauge bar 290→670 with green fill animating to width 160 and limit line at x=594 (=80% of bar); WorkerGlyph + rounded CobotArm; sensing halo at FK'd wrist (679,273) (420-478) | gauge fill is framer (MotionConfig-gated); halo position hand-computed from the same angles — comment proves the FK (458-459) |

## Facts & numbers shown (labels file:line → receipt)
- "MARCH 1942" + Astounding + "Runaround" — labels:59,61,101,103; receipt rb-laws.ts:13,39,67; quiz robotics-a rb-laws-q*.
- Three Laws full text — labels:66,68,70,108,110,112; receipt rb-laws.ts:13,39.
- ISO 10218 — labels:85,127; receipt rb-laws.ts:15,41,25,51.
- ISO/TS 15066 — labels:93,135; receipt rb-laws.ts:15,41,26,52.
- "measured now · 42 N" — labels:92,134. NO receipt anywhere in repo (content gives no numeric limit). UNVERIFIED — needs SME receipt (ISO/TS 15066 annex limits are per-body-part pressure/force values) or removal. The limit line sits at 80% of the gauge (scene:432-435) implying a 100 N full scale / 80 N limit — implicit numbers, never labeled.
- "twenty years before any real robot" — labels:56,98; receipt rb-laws.ts:30,56 says "two decades" (1942→1961 is actually 19 years) — soft, keep or tighten.
- Zeroth Law 1985, ISO 10218 issued 1992/split 2006, ISO/TS 15066 2016, EPSRC 2010 — content rb-laws.ts:24,31-32,57-58 only (not shown in scene) UNVERIFIED (no external receipt in repo).

## Viewer controls
No bespoke handlers. Universal player: prev/next, segmented click-to-seek progress bar, speed, global pause, keyboard ←/→/Home/End, deep-link step (concept-overlay.tsx:119-150, terminal-frame.tsx:210-224).

## Quality gaps (feed sweep phases)
1. INVENTED NUMBER: "42 N" (labels:92,134) has no receipt; the 80% limit position (scene:434) encodes an unlabeled 80 N. Either source both or de-numeralize.
2. Scene-local blank-stage guard `s = clamp(step,0,4)` (scene:43-52) — defensive fix for a usePlayer −1 stepIndex bug reported platform-wide; rb-origins has NO such guard → inconsistent defense; the shared fix belongs in usePlayer.
3. Codemod whitespace artifacts: stray blank lines inside many `<Lbl>` JSX bodies (scene:80-82,93-95,107-109,152-155,197-199,211-213,346-349…) — harmless render-wise, noisy source.
4. Duplicated motion-token consts (INTRO/VISIBLE/EASE) re-declared per scene file (scene:32-34) instead of a shared module — Q6.1 motion-token work should absorb them.
5. Speedy's orbit uses a single `rotate()` transform (scene:249-251): the robot glyph spins upside-down twice per step instead of translating around the circle — physically odd for a walking robot; consider counter-rotating the glyph.
6. Reduced-motion: stepT orbit (186,249) runs under prefers-reduced-motion (rAF clock is outside MotionConfig) — systemic gap for all stepT-driven scenes.
