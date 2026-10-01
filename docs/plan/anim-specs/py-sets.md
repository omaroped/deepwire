# ANIMATION SPEC · py-sets — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-sets-scene.tsx` (381 L),
`py-sets-labels.ts` (61 L), `py-sets-scene-texts.ts` (5 L),
`src/content/python/py-sets.ts`, quiz receipt
`src/content/quizzes/python-b.ts:14-96` (py-sets-q1…q5).

## Concept
A set dissolves duplicates, mutates via add/discard without drama, and its
hash table makes membership a single jump — union | and intersection & are
drawn as venn operations, raced against a list scan (scene header :3-10).

## Learning goal
Predict {3,7,3,9} → {3,7,9}, use add/discard safely, compute s1|s2 and
s1&s2, and explain why `in` is fast on sets (labels s1-s5Hint).

## Misconception prevented
"discard on a missing key errors" — narration: "لا شيء ينفجر" (content:74);
"containment cost is the same everywhere" — the O(n) scan lane vs the O(1)
hash lane (scene:319-378). (SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 10+11+11+11+12 s, content py-sets.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | unique (10 s) | incoming beads 3,7,3,9; the duplicate 3 (i=2) animates to opacity 0.15 and sinks (times [0,0.35,1], delay 0.9+i·0.25, scene:57-74); dissolve X marker (delay 1.9); result ellipse {3,7,9} with beads stagger 1.5+i·0.2 (89-103) | duplicate visibly dies before the clean set assembles |
| 1 | membership (11 s) | set circle {3,7}; add(5) chip + arrow (delay 0.6), glowing new 5 (delay 1.0); discard(9) chip (delay 1.5) with the 9 dimming to 0.18 (delay 0.3, dur 2.4, times [0,0.72,1], scene:112-163); membership Note "5 in s → True / 9 in s → False" (162) | the 9 exists from t=0 and dims on schedule — see gap 2 |
| 2 | union (11 s) | static venn A={1,2,3} B={3,4,5} (r=110 at x=360/600); result row `s1 | s2 = {1,2,3,4,5}` (delay 1.1, scene:169-243) | no merging animation — the union is asserted textually under two overlapping circles |
| 3 | intersection (11 s) | same two circles; green lens path at x=480 pulses to 0.28 (delay 0.9); shared 3 in the lens (delay 1.3); non-shared 1,2,4,5 fade to 0.3; result `s1 & s2 = {3}` (scene:247-313) | lens lights, then the rest dim — "shared only" |
| 4 | speed (12 s) | race: list lane 12 cells flashing in sequence (0.5 dur, delay 0.7+i·0.22), scanner dot sweeps x 0→484 over 2.6 s linear (scene:334-341), O(n) label (X1); set lane: hash gate → one green jump → found slot "5 ✓" (delay 1.9); verdict (scene:343-378) | scan and jump run concurrently — the visual race is the argument |

## Facts & numbers shown
- {3,7,3,9}→{3,7,9}; add(5); discard(9); {1,2,3,4,5}; {3} — scene:57,92,144,150,232,304; narration content:66-95; quiz py-sets-q* (python-b.ts:14-96).
- "O(n)" — texts X1 (:4, with trailing "\n        " artifact); "O(1)" — scene:154 via labels.inO1.
- 12 scan cells / 2.6 s sweep / 1 jump — scene:334-357 (staged mechanics, not claims).
- Note "5 in s → True / 9 in s → False" — scene:162.
- All teaching constructs; no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. GEOMETRY LIE (top finding): in steps 2-3 the circles r=110 at (360,330) and (600,330) are 240 apart — 240 > r+r=220, so the drawn circles NEVER overlap, yet a lens path is drawn at x=480 (scene:262-270) and union/intersection captions sit under disjoint circles. Shrink radius to ≥121 or pull centers to ≤220 apart.
2. NARRATION/SCENE CONFLICT: membership narration says "أمر discard(7) يخرجه" (content:74) — the scene discards 9 (scene:150,156). One of them is wrong; the loop for this concept discards neither.
3. ORDERING: the 9 to be discarded sits in the set from the step's first frame and dims at ≈2.0 s (delay 0.3 + 0.72×2.4) — it was never "added", so the set silently contradicts {3,7}+add(5). Stage the 9's arrival or start the set as {3,7,9}.
4. NARRATION OVERCLAIM: union "تتقاربان الآن… يصبّ عناصر كلتيهما في دائرة واحدة كبيرة" (content:78-79) — circles are static and never merge; see gap 1.
5. Latin literals: "add(5)"/"discard(9)" chips (scene:144,150), "5 in s → True / 9 in s → False" Note (162), "s1"/"s2" (198,221), "{1, 2, 3, 4, 5}"/"{3}" result rows (232,304), "list"/"set"/"hash"/"5 ✓" (331-363).
6. Duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic); scanner `repeat: 0` prop on framer motion.rect (scene:335) is a no-op in this one-shot context.
