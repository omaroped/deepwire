# VIEWED — D17 / rb-frames (w1) — §8 teaching-text weave

Opened by w1 before push (L10): all 20 full-viewport shots + 10 narration zoom crops + 1 bidi zoom, on this machine, this session. Naming: `rb-frames-s<step>-<lang>-<vw>-panel-after.png` (390×844 phone / 1440×900 desktop, pinned `?step=N` paused player, terms accepted once, 6.5 s settle — scripts/d17-shots.mjs, the accepted w5 flow).

## Per-frame lines (crop proves the tightest label = the narration paragraph, 15:07 #3)

- s1 ar 390 — clean. Crop: `zoom-rb-frames-s1-ar-390-narration.png`. Narration (الفكرة/مثال بالأرقام/في الواقع) fully readable; amber pair (2.90, 1.35) matches the stage's frozen chip.
- s1 en 390 — clean. Crop: `zoom-rb-frames-s1-en-390-narration.png`.
- s1 ar 1440 — clean; stage + side panel framed from the top; chips «P في إطار العالم (٢.٩٠, ١.٣٥) م» و«P في إطار الكاميرا (٢.٠٢, −٠.١٤) م» render live at the drive start.
- s1 en 1440 — clean; chips "P in world (2.90, 1.35) m" / "P in camera (2.02, −0.14) m" both legible.
- s2 ar 390 — clean. Crop: `zoom-rb-frames-s2-ar-390-narration.png`. T_base_camera correction reads cleanly with the mast chips («إزاحة 0.21 م»، «دوران 12°»).
- s2 en 390 — clean. Crop: `zoom-rb-frames-s2-en-390-narration.png`.
- s2 ar 1440 — clean; chain equation + mast chips «إزاحة ٢١ سم» / «دوران ١٢°» + T_world_ball product chip all inside their lanes.
- s2 en 1440 — clean; "translation 21 cm" + "rotation 12°" chips and the chain equation legible.
- s3 ar 390 — clean. Crop: `zoom-rb-frames-s3-ar-390-narration.png`. The full worked chain (rover (2.45, 0.85) → camera (2.60, 0.99) → ball (0.42, 0.21) → product (2.90, 1.35)) renders in the narration.
- s3 en 390 — clean. Crop: `zoom-rb-frames-s3-en-390-narration.png`.
- s3 ar 1440 — clean; tree diagram (العالم → القاعدة → الكاميرا → الكرة, R·t chips, query) unchanged and readable; narration panel below.
- s3 en 1440 — clean; world→base→camera→ball diagram + "The tree multiplies transforms" panel.
- s4 ar 390 — clean (re-shot after the bidi fix). Crop: `zoom-rb-frames-s4-ar-390-narration.png`; minus zoom: `zoom-rb-frames-s4-ar-390-minus-bidi.png`.
- s4 en 390 — clean (re-shot). Crop: `zoom-rb-frames-s4-en-390-narration.png`.
- s4 ar 1440 — clean (re-shot); rotate stage at the pinned sweep start: «دوران ١٥°»، «الكرة لم تتحرك سنتيمترًا»، chips «(٢.٩٠, ١.٣٥)» ثابتة و«(٠.٤٣, ٠.١٩)» حية، verdict pill «الأرقام تعيش في الإطار…».
- s4 en 1440 — clean (re-shot); "rotation 15°" label, chips (2.90, 1.35) frozen / (0.43, 0.19) live, verdict pill "numbers live in the frame, truth lives in the world".
- s5 ar 390 — clean. Crop: `zoom-rb-frames-s5-ar-390-narration.png`. سؤال سريع with 3 inline choices + «الجواب: أ» readable.
- s5 en 390 — clean. Crop: `zoom-rb-frames-s5-en-390-narration.png`. Quick check a/b/c + "Answer: a" readable.
- s5 ar 1440 — clean; everywhere diagram (tf2 + ذراع/مركبة/كاميرا rows) + «كل الروبوتات تتحدث لغة التحويلات».
- s5 en 1440 — clean; tf2 + the three use-case rows + "every robot speaks transforms".

## Honest notes (not blocking, recorded for the Director)

1. **390 card title clip (the known w5 L21):** in every 390 shot the narration card's step title is partially cut by the sticky header (visible e.g. s4 en 390, s1 ar 390). Same site chrome w5 logged for rb-ik; batched L21, re-frame in the next evidence batch.
2. **1440 fold:** at 1440 the narration panel starts below the fold; the shot frames stage + panel top (the w5 rb-ik "1440 fold" note). The 390 shots + crops prove the narration text itself.
3. **Unit note:** the stage renders the mast chip as «إزاحة ٢١ سم / translation 21 cm» while the narration carries the SI «0.21 م / 0.21 m» — same measured length (MAST_LEN = 0.206 m → chip rounds to 21 cm), two conventions side by side. Narration quoted in SI per R4; flag for the L21 batch if the Director wants the narration to mirror the chip's unit.
4. **Bidi fix (this pass):** the negative pair (0.45, −0.14) in the AR s4 narration is wrapped in an LRI…PDI isolate so the minus stays glued (first render detached it: `zoom-rb-frames-s4-ar-390-minus-bidi.png` shows the fixed render; the defect was caught and re-shot before push). Positive pairs keep the repo's plain prose convention; the negative pair renders as one LTR math token — noted for uniformity in the next batch.
5. **Pin state vs step story:** the pinned player captures each step's START. For s4 that is pan 15° with the violet chip live at (0.43, 0.19) m — the RAW-path chain value (chainAt(3,0)). The narration deliberately cites the SWEEP-END reading (0.45, −0.14) m — the state the learner reaches by playing — and never asserts the start value, so no line contradicts the pixels. (The E6 prose law's pan-start pair (0.43, 0.18) is the staged-rounding path; the stage renders the raw path (0.43, 0.19). Prose therefore cites only values valid under E6 AND visible in some honest state of the step. Director may want to reconcile E6's panRead with the raw path in a follow-up — not changed here, w4/D8-owned test.)

## Re-shoot — ORDERS 18:25 L21 follow-up (card-anchor framing)

Re-shot ALL 20 fulls + 20 auto card crops with w5's improved d17-shots.mjs (the narration CARD is anchored, not the bare <p>). Spot-opened after the re-shoot: s1 ar crop + s4 ar 390 full — the step titles now sit fully below the sticky header; the 18:25 L21 note («the 390 panel shot has the card top under the sticky header») is CLOSED for rb-frames. The narration text itself is unchanged since b13a88d8 (the Director's accepted version); only the framing moved. The earlier zoom-* crops (plus the minus-bidi zoom) remain valid history of the accepted state.
