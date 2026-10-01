# ANIMATION SPEC · py-tuples — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-tuples-scene.tsx` (**420 L —
breaks the 400-line law**, confirmed), `py-tuples-labels.ts` (58 L),
`py-tuples-scene-texts.ts` (18 L), `src/content/python/py-tuples.ts`,
quiz receipt `src/content/quizzes/python-b.ts:128-231` (py-tuples-q1…q4+).

## Concept
A tuple freezes values behind parentheses walls: read by index works, write
is rejected; packing gathers values, unpacking spreads them onto names,
swap is a one-liner, and immutability buys hashability — a tuple may key a
dict (scene header :3-10).

## Learning goal
Predict t[1]→20 and t[1]=99 rejection, unpack x,y,z = point, perform a,b =
b,a, and explain why ("جدة","مكة") keys a dict while ["جدة","مكة"] cannot
(labels s1-s5Hint).

## Misconception prevented
"Single-value change needs a mutable sequence" — every write attempt is
staged with a Cross (scene:114-126,166-178); "swap needs a temp variable" —
narration: "دون أي متغير مؤقت" (content:88). (SME GAP: not itemized in a
quiz distractor.)

## States & causal sequence (5 steps; narration 10+10+11+11+12 s, content py-tuples.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | frozen (10 s) | code `t = (10, 20, 30)` (delay 0.25); FrozenTuple with ice glaze + 4 snowflake ticks stagger 1.0+i·0.12 (scene:92-110); rejected `t[0] = 99` row with Cross (delay 1.4, scene:114-127) | freeze imagery completes before the write attempt fails |
| 1 | read (10 s) | tuple + index rail 0,1,2 (delay 0.3); `t[1] → 20` with Check + dashed pointer (delay 0.8); `t[1] = 99` rejected (delay 1.2); readByIndex chip (scene:134-183) | read succeeds first, write fails second — contrast by order |
| 2 | unpack (11 s) | left panel: beads 10,20,30 drop in (delay 0.6+i·0.25), packed tuple below, caption `point = 10, 20, 30`; flow arrow (delay 1.7); right panel: tuple + name plates x,y,z (delay 2.6+i·0.2) with drop lines, caption `x, y, z = point` (scene:188-244) | packing fully staged before unpacking begins |
| 3 | swap (11 s) | one-liner `a, b = b, a`; before boxes a=5/b=9 (delay 0.6); crossing arcs (delay 1.1); after boxes a=9/b=5 (delay 1.6); Note "b, a → (9, 5) / then unpack" (delay 1.2, scene:249-323) | arcs bridge before/after rows; the intermediate-tuple Note lands mid-swap |
| 4 | key (12 s) | dict literal `distances{("جدة","مكة"): 79}` with CodeTspan islands (scene:339-354); frozen key enters hash() gate (delays 0.6/1.0); drawer "79 km" (delay 1.4); contrast `[...]` list key struck, "list ✗ unhashable" (delay 1.9, scene:397-415) | hash gate between key and drawer is the causal hinge |

## Facts & numbers shown
- t = (10,20,30); 20; 99; swap 5/9→9/5 — scene:85,158,172,278-314; narration content:66-87; quiz py-tuples-q* (python-b.ts:128+).
- "79 km" for ("جدة","مكة") — scene:349,391. **UNVERIFIED**: no receipt in py-tuples.ts (grep 79/km/كيلومeter → 0); the Jeddah–Makkah road distance is ≈70-80 km — needs a sourced receipt or de-numeralization.
- NARRATION CONFLICT: key narration stages coordinates "(21.4225, 39.8262)" and value «الكعبة» (content:91-95) — the scene stages the city-name pair and "79 km" instead. Two different lessons; adjudicate at SME.
- NARRATION CONFLICT: swap narration says "a = 1 و b = 2" (content:85) — scene shows a=5, b=9 (scene:278,286).

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. FILE SIZE: 420 L > 400-law (Q8.2); the FrozenTuple glyph + 5 step components could shed ~30 L via a shared tuple-cell const.
2. NARRATION CONFLICTS (two, see facts): swap's 1/2 vs 5/9 and key's coordinates/«الكعبة» vs cities/79 km — the narration appears written for an earlier scene revision.
3. UNVERIFIED "79 km" (see facts) — flag for the facts ledger.
4. DEAD DUPLICATION: scene-texts exports T1…T7 where T4/T5/T6/T7 byte-equal T1/T2 ('"جدة"','"مكة"') — 4 consts for 2 values (texts:4-16).
5. Latin literals: "point = 10, 20, 30" (scene:213), "x, y, z = point" (239), "hash()" (368), "79 km" (391), "list ✗ unhashable" (413), Note "b, a → (9, 5) / then unpack" (321).
6. Duplicated INTRO/VISIBLE/EASE (scene:20-22); no reduced-motion static frames (systemic).
