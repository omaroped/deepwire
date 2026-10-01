# ANIMATION SPEC · py-oop — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/python/py-oop-scene.tsx` (**411 L —
breaks the 400-line law**, confirmed), `py-oop-labels.ts` (64 L),
`py-oop-scene-texts.ts` (12 L), `src/content/python/py-oop.ts` (176 L — the
only Python record with a motionIdeas block, :140-176), quiz receipt
`src/content/quizzes/python-b.ts:232+` (py-oop-q1…q5).

## Concept
A class is a blueprint on drafting paper; calling it stamps an instance via
__init__; the object card carries attributes (data) and methods (actions);
inheritance bridges Drone(Robot); super() runs the parent init first
(scene header :3-10).

## Learning goal
Read a class body, predict what Robot("رفيق") produces, distinguish
attribute from method wings, and order the super().__init__ → child init
sequence (labels s1-s5Hint).

## Misconception prevented
"The class holds the data" — the blueprint draws dashed placeholder lines
while only the instance card carries real values (scene:80-91 vs 186-194);
"child init replaces the parent's" — the ①/② ladder stages parent-first
(scene:383-400). (SME GAP: not itemized in a quiz distractor.)

## States & causal sequence (5 steps; narration 11+12+12+12+12 s, content py-oop.ts:62-97)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | blueprint (11 s) | BlueprintFrame (dashed card, corner rivets, title plate) delay 0.3; drawn attributes name/battery with dashed underlines (delay 0.8); method chips charge()/speak() (delay 1.2); __init__ slot tint (delay 1.6); footer line (scene:70-127) | placeholders first, constructor slot last — a plan, not an object |
| 1 | birth (12 s) | call `r1 = Robot("رفيق")` (delay 0.25); small blueprint left (delay 0.5); stamping arrow (delay 1.0); instance card scales in right at delay 1.3 with r1 plate, robot glyph, `name = "رفيق"`, `battery = 100` (scene:132-197) | call → arrow → stamped card; the card never appears before the arrow lands |
| 2 | members (12 s) | object core r1 with attributes wing (X3 + battery=100, delay 0.8) and methods wing (r1.charge()/r1.speak(), delay 1.2); demo row `r1.speak() → "أنا رفيق"` + Check (delay 1.7, scene:202-272) | data wing, action wing, then one method call proving the action wing works |
| 3 | inherit (12 s) | parent blueprint with member summary line (delay 0.3); inheritance arrow (delay 0.9); child blueprint with inherited summary dimmed + own `fly()` added (delay 1.7); Note "Drone is-a Robot / everything inherited" (scene:277-325) | parent before arrow before child; the + fly() is the child's only new thing |
| 4 | super (12 s) | child __init__ code with `super().__init__(name)   # 1` (delay 0.25); Robot.__init__ / Drone.__init__ boxes (delay 0.7); green ① up-arrow (delay 1.2) + parentRuns chip (delay 1.4); amber ② down-arrow (delay 1.8) + thenChild chip (delay 2.0, scene:330-409) | numbered arrows make the ordering literal; chips name each phase as its arrow lands |

## Facts & numbers shown
- r1 = Robot("رفيق"); name = "رفيق"; battery = 100; "أنا رفيق" — texts X1-X4 (:4-10); scene:144-194,261-265; narration content:66-83; quiz py-oop-q*.
- Members "name · battery · charge() · speak()" — scene:288,307; child adds fly() (scene:314).
- altitude = 0 (Drone.__init__) — scene:378.
- battery = 100 is an invented default — UNVERIFIED persona number (harmless; ledger note).
- motionIdeas receipts for the AMBIENT loop's data-motion-map claims — content py-oop.ts:140-176 (S303 Law #3).

## Viewer controls
Universal player only (usePlayer.ts:127-199; concept-overlay.tsx:95-139;
terminal-frame.tsx:177-266). No bespoke handlers.

## Quality gaps (feed sweep phases)
1. FILE SIZE: 411 L > 400-law (Q8.2); BlueprintFrame + 5 steps over the budget by 11.
2. Latin prose literals: "Drone is-a Robot" / "everything inherited" Note lines (scene:323) — PROSE in .tsx, invisible to Arabic-only rules; extract or exempt.
3. s1Hint reused inside the footer composition `blueprint · s1Hint` (scene:124) — the hint effectively appears twice on step 0 (top band + footer).
4. Whitespace artifacts: X2/X3 trailing "\n … " slices (texts:6-8); codemod blank lines in Lbl bodies (scene:83-84,101-102…).
5. Step 1's instance card nameplate "r1" duplicates the call-line variable — correct, but the glyph's eye dots (scene:184-185) are the only "robot" signal; a wing/rotor cue would connect to the drones course.
6. Duplicated INTRO/VISIBLE/EASE (scene:19-21); no reduced-motion static frames (systemic).
