# ANIMATION SPEC · py-lists — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-lists-scene.tsx` (345 L),
`py-lists-labels.ts` (64 L), `py-lists-scene-texts.ts` (31 L),
`src/content/python/py-lists.ts`, quiz receipt
`src/content/quizzes/python-a.ts` (py-lists-q1…q5).

## Concept
A list is a shelf indexed from zero; negative indexes count from the back;
append/pop mutate in place; slices take a half-open window; comprehensions
build a list in one line (scene header :3-10).

## Learning goal
Index fruits[0] and fruits[-1], predict len after append/pop, read [1:3] as
"1 included, 3 excluded", and trace n**2 over (1,2,3) (labels s1-s5Hint).

## Misconception prevented
"Slices include the end bound" — the right gate is dashed red with an
excluded Cross while the left gate is solid green (scene:245-259); "lists
copy on b = a" — inherited from py-variables' bind step and reinforced by
in-place append/pop staging. (SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 11+12+12+11+13 s, content py-lists.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | shelf (11 s) | Shelf of تمر/قهوة/هيل, index rail 0..2, cell 0 highlighted (scene:86-105); code line with CodeTspan LTR islands for the Arabic literals (93-100, UAX#9 comment 88-91); len(fruits)→3 Note (104) | code and shelf co-present — the literal maps 1:1 onto cells |
| 1 | index (12 s) | dual rails: positive 0,1,2 above (delay 0.6+i·0.15), negative −3,−2,−1 below (delay 1.0+i·0.15); jump arrows fruits[0] (delay 1.5) and fruits[-1] (delay 1.9); result box `"تمر" · "هيل"` (delay 2.3, scene:111-175) | both rails before either jump; results last |
| 2 | mutate (12 s) | three stacked shelves: len 3 (delay 0.25) → append chip + 4th cell سكر highlighted, len 4 (delay 0.8) → pop chip + back to len 3 (delay 1.5, scene:180-221) | before/after shelves coexist vertically — append lands, pop lifts, len readout tracks each row |
| 3 | slice (11 s) | 4-cell shelf with index rail; green included window over cells 1-2 (delay 0.9); left gate solid green, right gate dashed red + Cross + excluded label (delay 1.4); code `fruits[1:3] = ["قهوة","هيل"]` + Check (delay 1.2, scene:225-279) | gates explain the code, code confirms the gates |
| 4 | comprehension (13 s) | code `squares = [n**2 for n in (1,2,3)]` (delay 0.25); source beads 1,2,3 (delay 0.8+i·0.2); n**2 machine (delay 1.2); result shelf [1,4,9] appears with the machine (scene:284-343) | conveyor reads left→right; result shelf is static once shown — no per-bead transform is staged |

## Facts & numbers shown
- FRUITS تمر/قهوة/هيل; سكر — texts:4,16,26-30; narration content:66-95; quiz py-lists-q*.
- Indexes 0..2 / −3..−1 — scene:124-141; narration content:70-73.
- len 3→4→3 — scene:191,205,213; narration content:76-79.
- [1:3] → قهوة,هيل; bounds 1 included / 3 excluded — scene:246-273, texts X7 "1 · ضمن" / X8 "3 · خارج" (:18-20).
- Squares 1,4,9 from (1,2,3) — scene:311-336; narration content:88-95.
- All teaching constructs; no external-world claims.

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. Latin literals OUTSIDE code blocks: "len 3"/"len 4" Lbls (scene:191,205,213), "len(fruits)" Note title (scene:104), "fruits[0]"/"fruits[-1]" chips (scene:151,159) — none sit in a data-dw-code <g>; either wrap as code or extract.
2. Step 4 stages no actual transformation: beads, machine and result shelf all appear via entrance fades; narration "تُولد القائمة" (born in one line) is satisfied, but the squaring is never shown happening — candidate for a stepT-driven per-bead stamp.
3. Whitespace artifacts: X7/X8 trailing "\n        " (texts:18,20); codemod blank lines inside Lbl bodies (scene:49-50,81-83…).
4. Shelf code rect (x=300 w=360) ends at x=660 while the 3-cell shelf spans 330→618 — code and shelf are left-biased; the right half of the step is empty except the len Note.
5. Duplicated INTRO/VISIBLE/EASE (scene:20-22); no reduced-motion static frames (systemic).
6. pop chip label composes as `popChip + '() → "سكر"'` (texts T13:30) — reads correctly but the paren pair lives in a data const while the word is prose; split is fragile for EN/AR reordering.
