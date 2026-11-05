# LABELX fix tranche 1 — robotics scene-side crossings (w5c, 2026-11-05)

The follow-up the census commit promised (ORDERS c58ed614 16:50 row w5c:
«fix crossings in robotics»; Director 17:22). Scene-side + rb-kit fixes
only; the shared player chrome (stage.tsx) is NOT touched — its
top-centre crosshair tick class (374 rows fleet-wide: 129 robotics +
245 python) routes to the chrome owner per OWNERSHIP.md.

## Fixed classes (before → after, the probe banked both sides)

| concept | class | rows retired | fix |
|---|---|---|---|
| rb-actuators | desktop title × chrome tick (s1..s5 en@1440) | 5 | title baseline y 30 → 36 (clears the tick's svg 6..18 band) |
| rb-actuators | compass «N»/«S» × their own 20 u magnet bands | 2 | the marks ride radius 74 (inside the bands' inner edge 86), clear of the dashed pitch circle + rotor |
| rb-actuators | s3 callout leaders' tails inside the label boxes («gear train», «potentiometer») | 2 | leader tails moved right of the AR/EN label boxes |
| rb-actuators | s3 «output shaft» × its leader | 1 | label x 415 → 448 |
| rb-actuators | s5 «camera joint — servo (SG90)» × its leader tail | 1 | leader tail drops below the chip text box |
| rb-frames | DESKTOP world axis letters × the room walls (+ inside hatches) | ~10 | letters ride the SCENE (RotTriad labels off): x below the floor wall, y right of the left-wall hatches |
| rb-frames | MOBILE world letters × walls/hatches/«world» | ~120 | same scene-side pattern: x anchors to the SOUTH WALL (max screen y) far end below it, y beside the left wall's mid-span; the kit's corner offsets put a 38 u letter ON the walls |
| rb-frames | «camera»/«الكاميرا» × the rover chassis outline + sight line | ~6 | cam lane (camS+102,+40) → (camS+89,−86) — above the chassis, clear of the sight line |
| rb-frames | s4 «P» ∩ the frozen-truth caption | ~3 | P lane y −26 → −18 (the note keeps its accepted law-E lane) |
| rb-ai | s3 the three in-map randomisation chips × the SimGrid cell strokes | ~30 | chips REMOVED — this file's own contract says the names ride the panel swatches (they already do); the law row (phone legend names all three) stays green via the MSwatch rows |
| rb-ai | s1 brittleness chip ∩ belt/bin labels | 6 | chip y 430 → 446 |
| rb-ai | s2 card heading × the route path's rise + a ghost tail | 4 | heading (480,182) → (500,170) |
| rb-ai | s3 colSim heading (AR descenders) × the grid's top strokes | 2 | heading y 196 → 186 |
| rb-ai | s4 motion caption × the kit base plate + hatches | ~4 | caption y 430 → 444 |
| rb-ai | s4 model heading (AR box) ∩ the VLA chip text | 2 | heading y 240 → 230 |
| rb-kit ArmGlyph | joint digit badges × the link capsules / rotation arcs / pedestal (rb-ai s3/s4 at 390/360, + the desktop «1») | ~19 | the badge spot is now CHOSEN: exact rect-vs-stroke clearance (Liang–Barsky, generous em box half 10×11) over every stroke the glyph draws — the tuned FL1-w8 spot is kept unless a candidate beats it by > 1 u; distance bumps r+26/r+34 as needed. Clean scenes keep pixel-identical badges (the rb-kinematics canary measured unchanged). |

## Method

- every fix re-measured with the same fl18 probe (labelx-census.mjs,
  CONCEPTS-scoped, standalone production builds, no SW_KILL): the
  BEFORE side is the banked census (the born-red birth record — the
  FL119 no-second-red discipline), the AFTER side verify-6 (banked here).
- BORN RED (the law): tests/ci/labelx-robotics-class-a.test.mjs asserts
  ZERO findings for the three concepts at all three widths — on the
  pre-fix tree it reproduces the census rows (exit 1); the sandbox
  killed 3 local builds of the fixed tree, so the law's own green run
  rides CI (CI authoritative).
- SPEED-ORDER disclosure: no MD5SUMS, no re-verification of untouched
  widths; the rb-frames mobile x letter is OMITTED in the final tree
  (a text-node removal retires exactly its own rows — monotone).
- the rb-kinematics pages ride as the kit-change CANARY (its scene bytes
  are untouched here): its census classes reproduce exactly — the badge
  changes did not disturb clean scenes.

## Files

- before/verify JSONs banked beside this README (MD5SUMS.txt)
- the frames opened literally are listed in VIEWED.md
