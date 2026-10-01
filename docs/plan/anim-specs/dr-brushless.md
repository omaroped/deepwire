# ANIMATION SPEC · dr-brushless — Protocol v4 C-ANIM (extracted from code)

Sources: `src/components/animations/drones/dr-brushless-scene.tsx` (296 L),
`dr-brushless-labels.ts` (126 L), `src/content/drones/dr-brushless.ts`, quiz
receipt `src/content/quizzes/drones-a.ts` (dr-brushless-q1…q5). NO
`-scene-texts.ts`.

## Concept
Why drones run brushless: the brushed contact problem (sparks, heat, wear),
the contactless anatomy (stator coils + rotor magnets + air gap), the A→B→C
phase sequence that flips the field, the RPM race, and KV-vs-size read off
the 520KV datasheet (scene header :4-10).

## Learning goal
Explain why contact fails at high revs, identify stator/rotor/gap, follow the
three-phase commutation, and use KV = revs per volt with size as the second
axis (labels kvLine1-2 :57-58).

## Misconception prevented
"KV alone picks the motor" — kv2Line1 "الرقم وحده لا يكفي" (:60); "bigger
motor = higher KV" — same KV, two sizes, two thrusts (step 5).

## States & causal sequence (5 steps; narration 12+12+12+12+13 s, content dr-brushless.ts:64-99)
| # | id | what the scene shows | causality / timing |
|---|----|----------------------|--------------------|
| 0 | brushes (12 s) | motor cross-section r=95 (:79); commutator drum with 6 segments on SMIL rotate 3.2s (:82-88); 2 carbon brushes pressing (:92-98); 4 spark paths SMIL opacity 0.5+i·0.17 (:100-117); static WEAR gauge (24/130 filled) (:120-126) | contact wear composed; sparks flicker is the only motion |
| 1 | anatomy (12 s) | MotorGlyph scale 1.55 spinning (kit SMIL :630) + stator/rotor callout chips + gap label (:140-153) | contactless pair named; the spin is the claim |
| 2 | phases (12 s) | MotorGlyph spinning (:175); ESC box "3-phase" (:177-183); 3 phase wires with SMIL opacity pulse begin i·1.2 dur 3.6 (:185-197); 3 endpoint dots SMIL r 4;8;4; "A → B → C" chip (:199) | sequence visible as staggered pulses — A then B then C every 1.2 s |
| 3 | why (12 s) | two rev bars: brushed 80/240 vs brushless 240/240 (:216-236); life/maintenance captions; MotorGlyph 0.85 "BLDC" (:245) | static bars; "collapses at the first third" is literally the 80/240 fill |
| 4 | kv (13 s) | two MotorGlyphs scale 0.85 / 1.45 spinning (:261-262); "520KV" chip (:264); thrust stub arrows short/long (:266-275); datasheet card "520KV · 14\"" + computed `RPM ${round(rpmNoLoad(520, 14.8))}` = "RPM 7696 = KV × V" (:277-291) | the KV law computed from course-constants, not typed |

## Facts & numbers shown
- KV 520 — chipKv (labels :62) + MOTOR_KV (course-constants:59) + content :17,:32.
- RPM 7696 = 520 × 14.8 — scene:289 via rpmNoLoad(MOTOR_KV, SERIES_VOLTAGES[4]) ✓ computed (course-constants:16,54).
- "14\"" prop — scene:283 **UNVERIFIED** (prop size not in content/quiz; brushless quiz nums are 1/0/2/3/4/5 only).
- "thrust / amps" datasheet row (scene:286) — schematic, no numbers.
- Telemetry "A·B·C"/"ABC"/"520"/"×V"/"high/low" (scene:43-53) — identifiers/qualia.

## Viewer controls
Universal player only (usePlayer.ts:30-60; overlay keys :119-135; PlayerBar).
Bespoke: none; scene never reads stepT.

## Quality gaps (feed P03 BUILD)
1. SMIL LAW VIOLATION. Inventory:
   - :84 `<animateTransform rotate 0;360 dur=3.2s>` — commutator drum (step 0). Replacement: framer rotate Infinity.
   - :115 `<animate opacity 1;0.15;1 dur=0.5+i·0.17>` ×4 — contact sparks (step 0). Replacement: framer opacity loop with per-spark delay.
   - :188 + :191 `<animate opacity / r>` ×3 each, begin i·1.2s dur 3.6s — the A→B→C commutation (step 2, the scene's core teaching beat). Replacement: framer staggered pulses at 1.2 s offsets, or a stepT-phase function so the freeze audit can see the order.
   - Kit MotorGlyph spinning ×5 (:140,:175,:245,:261,:262) — kit.tsx:630 SMIL. One kit fix clears all.
2. NARRATION LIE (step 4): "عدّاد لفات… يصعد إلى أرقام عالية جدًا" (content:90) — NO counter staged; two static bars with text labels only.
3. NARRATION LIE (step 0): "لاحظوا مؤشر السرعة: كلما ارتفع ازداد التآكل" (content:69) — no speed dial exists; WEAR gauge is static.
4. NARRATION/SCENE MISMATCH (step 5): narration "صفّان من المحركات: KV صغير يرفع… وKV كبير يلهث خلف السرعة، ونفس KV بحجم أكبر" (content:97) — the scene stages ONLY the same-KV/two-sizes comparison (kvHint "KV واحد — حجمان", labels :55); the low-KV-vs-high-KV race is never drawn.
5. Latin/EN literals in .tsx: "WEAR" (:124), "ESC"/"3-phase" (:179-182), "A"/"B"/"C" (:193-194), "A → B → C" chip (:199), "BLDC" (:245), "520KV · 14\""/"thrust / amps" (:283-286), "RPM … = KV × V" (:289).
6. Reduced-motion: all teaching motion (spins, sparks, phase pulses) is SMIL — invisible to freeze audits and ungated by prefers-reduced-motion.
