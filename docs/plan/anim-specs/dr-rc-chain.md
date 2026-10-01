# ANIMATION SPEC · dr-rc-chain — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-rc-chain-scene.tsx` (286 L),
`dr-rc-chain-labels.ts` (71 L), `src/content/drones/dr-rc-chain.ts`, quiz
receipt `src/content/quizzes/drones-b.ts` (dr-rc-chain-q1…q5). NO
`-scene-texts.ts`.

## Concept
The command chain — pilot's sticks → radio waves → RC Rx → FC → 4× ESC →
motors in five stations — then pairing + FlySky's six channels, the
PWM/PPM languages with the PPM Encoder bridge, the GPS downlink, and the
manual override as the emergency path (scene header :4-10).

## Learning goal
Order the five stations, explain pairing and channel count, distinguish PWM
(to motors) from PPM (Rx→FC) with the encoder bridge, and justify manual as
the emergency path (labels chainTitle…manualLine2).

## Misconception prevented
"any Tx works with any Rx" — pairing is what lets them read each other
(pairLine1); "PPM and PWM are the same thing" — two trains + bridge (step 3).

## States & causal sequence (5 steps; narration 12+11+12+11+12 s, content dr-rc-chain.ts:63-98)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | chain (12 s) | RcGlyph 1.5 "Tx · 6CH" (:69-72); 2 antennas + 3 wave arcs SMIL opacity (:75-88); "RC Rx" chip + FC box (:91-95); 4 ESC chips each with Wire flow + SMIL-kit Rotor (:98-105); 3× FlowDot SMIL over the whole chain + 1 short hop (:108-111); 5 numbered station medallions (:114-130) | the pulse visibly crosses station after station; "أقل من لمحة" = 2.6 s dot |
| 1 | pairing (11 s) | pairing box around Tx+Rx + lock glyph (:148-159); 6 channel bars "CH1-6" with SMIL width pulses (fills per channel, :164-174); "FlySky · 6CH" chip (:163) | pairing = one box; six bars = six independent commands |
| 2 | signals (12 s) | Rx → "PPM Encoder" → FC chips + flow wires (:190-195); PwmTrace 6 cycles duty 0.12 (packed PPM, :198); ESC + PwmTrace 5 cycles duty 0.5 (PWM, :203) + MotorGlyph spinning (:207); serial tag | two languages drawn at two densities; bridge sits between |
| 3 | downlink (11 s) | up/down wires + 6× FlowDot SMIL (:225-236); pilot's GPS screen "GPS 24.7 · 46.7" (:241-250); cmd/data chips | give-and-take: commands climb, coordinates descend to a screen |
| 4 | manual (12 s) | big bright RcGlyph (:263-266); QuadTop 0.75 (:269); automated systems dimmed 0.38 + Cross (:272-276); bold override arrow glowClass (:279-281) | static composition of "emergency returns to the sticks" |

## Facts & numbers shown
- 6 channels, FlySky — telemetry "6" (:48), "Tx · 6CH" (:71), "FlySky · 6CH" (:163); receipts content :16,:31 + labels pairLine2 + quiz.
- 4 ESC units — chips ESC1-4 (:101); receipt narration :68 ("وحدات ESC الأربع").
- "50Hz" PWM telemetry (:50) — **UNVERIFIED**: RC PWM frame rate not in content/quiz; the concept teaches duty, not Hz.
- "24.7 · 46.7" GPS coordinates (:248) — **UNVERIFIED**: plausible Riyadh lat/long, no receipt.
- PWM/PPM duty 0.5/0.12 — staged mechanics (kit PwmTrace geometry).
- "1→5" station count (:129) — matches the five-stations claim.

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; no stepT use.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :86 `<animate opacity 0.75;0.25;0.75 dur=2.2+i·0.5>` ×3 — radio wave arcs (step 0). Replacement: framer opacity loop with stagger.
   - :171 `<animate width values={fills[c]} dur=3+c·0.4>` ×6 — the six channel bars (step 1's payload). Replacement: framer width/keyframe loop, or stepT phase.
   - FlowDot ×13 (steps 0/3) + Wire flow ×8 (steps 0/2/3) — SMIL animateMotion/dashoffset. Replacement: framer offset-path + dashoffset.
   - Kit Rotor ×4 (:103) + MotorGlyph spinning ×2 (:207) — kit SMIL.
2. NARRATION naming mismatch (step 0): "نتبع النقطة الزرقاء" (content:68) — the command dot is net-violet (violet), not blue (cyan is used for telemetry); color naming off by one palette slot.
3. NARRATION overclaim (step 3): "يحوّل الإشارة جيئة وذهابًا" (content:82) — encoder flows run ONE way (Rx→FC); nothing returns through it.
4. NARRATION overclaim (step 5): "تخفت الأنظمة الآلية جميعها فجأة ويبقى الضوء مسلطًا" (content:96) — the dim is a static opacity 0.38; no sudden-dimming beat.
5. Latin/EN literals in .tsx: "Tx · 6CH" (:71), "RC Rx" ×3 (:91,:151,:190), "FC" (:94), "ESC1-4" (:101), "1→5" (:129), "FlySky · 6CH" (:163), "CH1-6" (:167), "PPM Encoder" (:191), "ESC" (:202), "BLDC" (:207), "GPS"/"24.7 · 46.7" (:245-248), telemetry "6"/"OK"/"50Hz" (:48-50).
6. Reduced-motion: flows/pulses/spins ungated; the step-4 static composition is the most freeze-friendly in the scene.
