# ANIMATION SPEC · dr-anatomy — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-anatomy-scene.tsx` (269 L),
`dr-anatomy-labels.ts` (136 L), `src/content/drones/dr-anatomy.ts`, quiz
receipt `src/content/quizzes/drones-a.ts` (dr-anatomy-q1…q5). NO
`-scene-texts.ts`.

## Concept
A drone is not a part but a system of five subsystems — frame / propulsion
/ power / control / comms — and beat 5 turns them into the course's unit
map, chips pulsing in course-phase order (scene header :4-10).

## Learning goal
Name the five systems, attribute components (PLA/CF → frame, ESC×4 →
propulsion, LiPo 6S → power, FC → control, 2.4/5.8 links → comms), and
retain the unit map as the course compass (labels mapTitle…phaseComms).

## Misconception prevented
"buy the right part and it flies" — no subsystem flies alone (sysLine1);
"ESC belongs to power" — ESC ×4 sits under propulsion in step 2 while the
battery feeds it in step 3. Quiz: drones-a anatomy q1 asserts "five".

## States & causal sequence (5 steps; narration 10+12+12+12+11 s, content dr-anatomy.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | system (10 s) | QuadTop arm=38 (:104); five zone chips staggered 0.09·i at ZONE_POS (:105-114); two Notes; telemetry SYS 5 / MAT PLA/CF (:57-62) | chips light in sequence then stay — "no light glows alone" only after all five are lit |
| 1 | structure (12 s) | QuadTop arm=52 (:129); 4 dashed Wires to PLA / carbon chips + ESC×4 bus (:132-138); notes frame/prop | material + muscle attribution around one airframe |
| 2 | power (12 s) | BatteryGlyph cells=6 level .85 "LiPo 6S" (:153); 3× Wire flow green bus (:156-158); violet dashed wire to FC chip (:159-160) | power feeds everyone; FC wire is control, not power |
| 3 | comms (12 s) | QuadTop + AntennaGlyph (:175-177); RcGlyph + ground hatch (:179-183); 3 ForceArrows cmd/data/fpv (:185-187); FPV screen rect + stand (:189-200) | commands climb (up-right arrow), data + video descend; "FPV" label is the only EN literal on stage |
| 4 | map (11 s) | hub mini-quad in circle (:235-248); 5 spokes; 5 chips + phase captions, each group with SMIL `animate opacity` pulse (pulseAnim start i·0.2, dur 12s, :253-263) | the course compass: phases light in build order inside a 12 s SMIL cycle |

## Facts & numbers shown
- "5" systems — telemetry :60 + quiz q1.
- "PLA/CF", "6S", "2.4G", "40km" — telemetry :61-71; receipts: PLA/CF content :31; 6S → BatteryGlyph label + content :15; 2.4GHz content :58 (labels linkLine1); 40km content :32 ("نحو 40 كم" telemetry realWorld) — receipted but the 5.8 GHz of the same line is only in note text, not telemetry.
- "1..5" zone numbering — labels zone* :16-20.
- "ESC ×4" — scene:138/labels :37 (course: one ESC per arm).

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; no stepT use (scene never reads stepT).

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION: :257 `<animate attributeName="opacity" values={pa.values} keyTimes={pa.keyTimes} dur="12s" repeatCount="indefinite">` ×5 — the unit-map chips pulse on a free-running 12 s SMIL clock instead of stepT/framer (the "phase sequence" teaching payload is invisible to the freeze audit). Replacement: framer staggered opacity loop keyed to step entry, or a stepT-phase function.
2. Kit-sourced SMIL: QuadTop→Rotor spin (kit.tsx:233-240) in steps 0/1/2/3; AntennaGlyph ripples (kit.tsx:710) in step 3. Wire `flow` ×3 in step 2 uses SMIL dashoffset inside shared.tsx:558.
3. NARRATION vs scene: narration "خمسة أضواء تباعًا… لا ضوء يضيء وحده" (content:68) — chips light staggered then all stay lit; acceptable, but the "aircraft hovers over its launch pad" (تعلّق فوق منصة الإقلاع) has no pad and no hover motion (static QuadTop).
4. Latin/EN literals in .tsx: telemetry "5"/"PLA/CF"/"6S"/"2.4G"/"40km" (:57-72), "FPV" screen label (:193) + "FPV" in labels (legit there).
5. Readout-adjacent typography: Note/Chip floors fine (13.5) but kit Readout label is 11 px (kit.tsx:833) — below the scene's own 13.5 floor; not used here, systemic kit debt.
6. Reduced-motion: step-4 SMIL pulses + rotor spins ignore prefers-reduced-motion; entrance staggers are framer-gated (fine).
