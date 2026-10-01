# ANIMATION SPEC · py-dicts — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-dicts-scene.tsx` (345 L),
`py-dicts-labels.ts` (58 L), `py-dicts-scene-texts.ts` (38 L),
`src/content/python/py-dicts.ts`, quiz receipt
`src/content/quizzes/python-a.ts` (py-dicts-q1…q5).

## Concept
A dict is a labeled cabinet: each drawer has a key plate; lookup is a direct
hash jump (vs a list's linear scan); .get() fetches with a fallback instead
of crashing; pairs keep insertion order; comprehensions build dicts
(scene header :3-10).

## Learning goal
Read `user["المدينة"]` as a direct jump, explain why KeyError happens and
how .get avoids it, and state that dicts preserve insertion order (labels
s1-s5Hint).

## Misconception prevented
"Dicts search like lists" — the green jump arc is drawn over the unscanned
drawers with the "dict: 1 jump — O(1)" note (scene:143-156); "missing keys
must crash" — the two-panel KeyError vs .get comparison (scene:170-219).
(SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 11+12+11+12+13 s, content py-dicts.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | cabinet (11 s) | code `user = {"الاسم": "سارة", …}` with CodeTspan islands (scene:85-98, comment 82-84); three Drawers slide in stagger 0.5+i·0.25, key plates MEASURED via useMeasuredTextWidth (scene:33-35, Q3.6 comment); pairs chip + key→value legend | code before cabinet; first drawer pre-highlighted |
| 1 | lookup (12 s) | request `user["المدينة"]` (delay 0.25); cabinet with only المدينة drawer hot (T5 flags, texts:16-20); green jump arc from request to drawer (delay 1.0); contrast Note + Check (delay 1.4, scene:117-158) | the arc lands before the comparison note — jump first, then why it beats a scan |
| 2 | get (11 s) | left panel: `user["الهاتف"]` → Cross + KeyError + "✗ crash" (delay 0.9, scene:172-192); right panel: `.get("الهاتف", "—")` → Check + "—" + safe/notFound labels (delay 1.2, scene:195-219) | risky access staged first, safe access arrives as the answer |
| 3 | items (12 s) | literal with three keys in order (scene:237-252); Drawers at y=230+i·84 each stamped with arrival badge 1/2/3 ("arrived"), stamp delay 0.85+i·0.28 (scene:255-270); insertionOrder chip (272) | stamps are the payoff: same cabinet, now ordered |
| 4 | comprehension (13 s) | code `{n: n**2 for n in (1,2,3)}` (delay 0.25); beads 1,2,3 → machine `n : n**2` → born cabinet 1:1, 2:4, 3:9 (delay 1.5+i·0.25, scene:279-343) | same conveyor idiom as py-lists step 5 |

## Facts & numbers shown
- user record الاسم/سارة، المدينة/الرياض، العمر/27 — texts T3,T5,T8 (:8-30); narration content:66-95; quiz py-dicts-q*.
- KeyError + "—" fallback — scene:185,212, texts T7/X6 (:22-24).
- "list: scan n items" / "dict: 1 jump — O(1)" — scene:154 (complexity claim; Python-semantics true, no repo receipt).
- Squares 1:1, 2:4, 3:9 — scene:331-339.
- Age "27" is an invented persona number — UNVERIFIED as a fact claim (harmless, but record it in the facts ledger).

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. Latin prose/data literals in .tsx: "KeyError" (scene:185), "✗ crash" (scene:190), "arrived" (scene:266), "list: scan n items"/"dict: 1 jump — O(1)" Note lines (scene:154) — the last is PROSE visible to no rule; extract.
2. Inline literal bypass: `<CodeTspan text={'"—"'} …>` (scene:204) hardcodes the fallback string instead of a scene-texts const — a codemod leftover that will drift from T7.
3. Step 3 layout: chip at y=496 with the last drawer bottom at y=458 (scene:257,272) — 38px margin to the 540 floor; at 390px crops this is the scene's tightest band.
4. Step 1: the "hash jump" label sits at x=296 mid-arc (scene:147-149) — with AR labels the hashJump string lengthens and can clip the arc path; measured-width check needed at 390.
5. Whitespace artifacts in drawer consts (texts:9-12 indent slices); duplicated INTRO/VISIBLE/EASE (scene:20-22); no reduced-motion static frames (systemic).
