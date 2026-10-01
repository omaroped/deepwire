# ANIMATION SPEC · py-types — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-types-scene.tsx` (320 L),
`py-types-labels.ts` (76 L), `py-types-scene-texts.ts` (14 L),
`src/content/python/py-types.ts`, quiz receipt `src/content/quizzes/python-a.ts:15-130` (py-types-q1…q5).

## Concept
Every value wears its type as part of itself: int grows without a ceiling,
float is an approximate 64-bit IEEE 754 number, str is sealed Unicode, and
the NAME carries no type — the value declares it (scene header
py-types-scene.tsx:3-10; content py-types.ts:14,40).

## Learning goal
Read `type()` as inspecting the value's badge, predict 0.1+0.2's tail, know
str mutation is rejected, and explain that re-binding a name flips its type
(labels:71-76; narration content:68-96).

## Misconception prevented
"Types belong to variables" — step 5 stages the name tag x unchanged while
the int value sinks away and a str value arrives (scene:286-312); narration:
"النوع صفة القيمة لا الاسم" (content:91). (SME GAP: misconception not
itemized in a quiz distractor; inferred from scene rhetoric.)

## States & causal sequence (5 steps; narration 10+11+12+12+13 s, content py-types.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | badge (10 s) | TypedValue 5/int (delay 0.25) then "مرحبا"/str (delay 0.55), name tags n/s above with pointer lines (delay 0.9), participation chip (scene:67-106) | values first, names after — badges are welded to values, tags are separate |
| 1 | int (11 s) | doubling cascade 2→4→8→16→1024→1048576, tile i at delay 0.4+i·0.28, ×2 labels between; green "overflow monitor" panel pops at delay 2.2 (scene:110-150) | monitor appears only after the cascade proves growth — silence is the punchline |
| 2 | float (12 s) | discs 0.1 + 0.2, adding machine (delay 0.7), output box slides in with 0.30000000000000004 (delay 1.2), danger tail label (scene:155-195) | machine built before the output exists; tail is the last thing seen |
| 3 | str (12 s) | sealed strip + wax seal; مرحبا renders CONNECTED as one text node (scene:218-221, anti-isolation comment 215-217); codepoint ruler ticks stagger 0.9+i·0.14 (223-231); `s[0] = "z"` attempt rejected with Cross at delay 1.9 (238-253); immutable chip (255) | read path (ruler) completes before the write attempt fails |
| 4 | dynamic (13 s) | code `x = 5 … x = "خمسة"`; name tag x (delay 0.6); old int detaches and sinks 1.8 s (delay 0.9, times [0,0.35,0.7,1], scene:299-306); str value arrives delay 2.0 (309-312); type-follows-value chip | old value fully gone before the new one enters — same discipline as the loop's discrete swap |

## Facts & numbers shown
- "int / str / float" badges — scene:75,81,123,165,169,304,310; receipts: content py-types.ts:14,23,49; quiz py-types-q1-q5 (python-a.ts:15-130).
- 64-bit / IEEE 754 — narration content:81,118 + keyTerms :23,49. Receipt exists (prose), no numeric source doc.
- 0.1, 0.2, 0.30000000000000004 — scene:165,169,184. **UNVERIFIED in repo**: no file states the exact tail; it IS the true IEEE 754 double result, but the facts-ledger needs a receipt (or a computed one-liner) before re-staging.
- Doubling ladder 2,4,8,16,1024,1048576 — scene:112. Math-true; UNVERIFIED as a set (skips 32…512,524288 — see gaps).
- Codepoint ruler `U+0645…U+0627` — computed at scene:227 from PY_TYPES_SCENE_T2 (texts:6). Self-verifying, correct for مرحبا.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266; global-pause gate concept-overlay.tsx:73-77).
No bespoke handlers in the scene (grep: no onClick).

## Quality gaps (feed sweep phases)
1. NARRATION OVERCLAIM: "ثم مئات الخانات تتصاعد" / "hundreds of digits climbing" (content:74,107) — the stage shows exactly 6 values, max 1 048 576 (7 digits). Either stage the climb or soften the line.
2. NARRATION OVERCLAIM: step 5 narration stages "True + 3 → 4" and "3 + text → TypeError" (content:91-92,124,127) — NEITHER is on the 960×540 stage (StepDynamic has only the name flip). Classic false-claims class.
3. Latin literals in .tsx the Arabic-only rules cannot see: "overflow monitor" (scene:141) — this one is PROSE, not code; extend the zero-prose-literals rule.
4. Doubling tiles are evenly spaced (190+i·120, scene:122) while values jump ×64 then ×1024 — the ×2 labels lie spatially between non-consecutive doublings; either densify or label the skip.
5. `U+0${hex}` template (scene:227) silently assumes 4-digit codepoints — correct for Arabic but brittle for BMP edges; prefer padStart(4,"0").
6. Trailing whitespace artifacts in PY_TYPES_SCENE_X3 ("مرحبا\n          ", texts:8); duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames.
