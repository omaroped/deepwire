# ANIMATION SPEC · py-loops — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-loops-scene.tsx` (374 L),
`py-loops-labels.ts` (67 L), `py-loops-scene-texts.ts` (10 L),
`src/content/python/py-loops.ts`, quiz receipt
`src/content/quizzes/python-a.ts` (py-loops-q1…q5).

## Concept
for walks a collection bead by bead; range(5) emits 0..4 with the bound
excluded; while re-checks its lamp before every pass; continue skips one
bead, break halts the track; loop-else runs only when no break fired
(scene header :3-10).

## Learning goal
Predict what a for loop prints, explain range's excluded bound, read the
while lamp-first discipline, and choose continue vs break vs else
(labels s1-s5Hint; narration content:66-96).

## Misconception prevented
"range includes the end" — the 5 is staged crossed out with exclusive label
(scene:148-160); "else runs on loop exit" — the noBreak→elseRuns verdict
chip chain ties else strictly to no-break (scene:364-371).
(SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 11+10+12+12+12 s, content py-loops.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | walk (11 s) | code `for item in basket:`; 3 beads تمر/قهوة/هيل on a wire; pointer hand grips bead `idx = min(2, floor(stepT*3))` — PURE function of the player clock (scene:50, scrub-safe); output console appends `print(word)` rows per visited bead (107-112) | the only stepT-driven Python scene; hand position and console rows are both derived from the same idx — state-sync by construction |
| 1 | range (10 s) | faucet + pipe; numbers 0..4 drop in stagger 0.7+i·0.3 (139-147); excluded 5 fades in crossed-out at delay 2.3 (149-160); chip "range → 0 1 2 3 4" (163) | the bound's rejection lands after all emitted numbers settle |
| 2 | while (12 s) | code `while count > 0:`; machine: lamp (checked-FIRST label) → body box `print(count) · count -= 1` → amber return arrow; count cell shows static "2" (scene:170-233) | arrows close the cycle; the lamp glow is static green — no dimming when the condition dies |
| 3 | break-continue (12 s) | track a..e (item 2 amber = continue, item 4 red = break); runner dot slides in once (delay 0.6, dur 0.7) then rests at bead a; continue leap arc draws pathLength 0→1 (delay 0.9); break wall pops (delay 1.5); lever chips (scene:239-303) | the track is a STATIC diagram — the runner never actually travels; all causality is annotated, not simulated |
| 4 | loop-else (12 s) | code `for item in box: … else: print("لا مفتاح")`; 4 item cards all strike-marked, stagger 0.8+i·0.22; magnifier slides across 1.6 s linear (delay 0.7) then rests on item 1; noBreak → elseRuns verdict (delay 1.9, scene:308-373) | every item must be visibly rejected before the verdict chips appear |

## Facts & numbers shown
- WORDS تمر/قهوة/هيل + T1 تمر/قهوة/هيل/سكر — texts:4,6; narration content:66-67,90-95.
- range → 0 1 2 3 4, excluded 5 — scene:139-163; narration content:70-73; quiz py-loops-q*.
- Body code `print(count) · count -= 1` and static count cell "2" — scene:211,229.
- "لا مفتاح" (X2, texts:8) — narration content:90-95.
- All teaching constructs; no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). stepT flows in only on step 1 (scene:30,37).

## Quality gaps (feed sweep phases)
1. NARRATION/SCENE CONFLICT: while narration says "العدّاد يرتفع خطوة" (the counter RISES, content:79) while the staged code DECREMENTS (`count -= 1`, scene:211) and the cell freezes at "2" (scene:229) — pick one direction and animate the cell 3→2→1.
2. NARRATION OVERCLAIM: "لاحظوا العنصر الموسوم… وما بعده واصل السير" (content:85) — the runner dot never moves past bead a; the leap/wall are static annotations. Either animate the traverse or reword.
3. NO-OP MOTION: `<motion.g animate={{ x: 0 }}>` wrapper around the pointer hand (scene:88) animates 0→0 — dead framer node; the hand teleports via plain transform.
4. DUPLICATED HINT: s4Hint rendered twice on stage (scene:244 top band + scene:300 bottom) — same string visible simultaneously.
5. Step 0 pointer clamps at bead 3 of 3 (min(2,…), scene:50) — fine today, but the clamp silently truncates if WORDS ever grows; derive count from WORDS.length.
6. Latin literals "output" (scene:105), "item" via label but `print(w)` rows are code-class; duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic).
