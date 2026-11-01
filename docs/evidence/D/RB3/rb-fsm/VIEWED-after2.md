# VIEWED — RB3-w5 round 2: the chip-clear frames (ORDERS 08:05 + 08:58)

12 frames — the 3 riding steps (s2 start · s3 see · s4 avoid/clear/resume) × {390×844, 360×740} × {ar, en} — shot on tip ac81cbc2 with the LANDED chip-clear geometry (commit 232c2c… the chips hover in the corridor's clear band, stage y 301.4; the law's derived numbers: pills bottom 267 + 8, detour peak 335.8 − 8). Capture: goto → cookie → reload (warm mount) → the chip's svg text plateau (opacity ≥ 0.9, stable 2 ticks) → +600 ms settle → shot.

**The occlusion disclosure (read first):** the in-scene caption card (w0b's d18-fit F6, landed 2f30167e) overlays the stage's lower band on phones — at 390 it covers the stage from ≈ y 210 down (row 5 «استئناف»/Resume and the whole metre corridor render under it), and at 360 it fills essentially the whole stage. This is the SYSTEMIC card-over-scene defect the Director routed to w0b in ORDERS 08:58 ("card bbox ∩ (nodes ∪ connectors ∪ labels) = ∅ … → w0b") — the rb-fsm chips are svg labels in that law's scope, and in these frames they sit BEHIND the card. What the frames DO show, and what the wired law proves, is recorded per frame below; the chips' clearance from pills/connectors is machine-checked (30→0, rb-fsm-chipclear-red/green.txt) independent of the card.

## Per-frame checks (each chip against its own arrow and caption)

- fsm-s2-ar-390 / fsm-s2-en-390 — s2 2/5 «انتقال بدء المهمة وانطلاق الدورية» / "Mission start and patrol rollout". Chip = «بدء المهمة» / "mission start" (ACC — its own arrow is the ACC idle→patrol elbow; the elbow renders clean at the pill column's right, uncrossed). Caption match: «ينتقل بدء المهمة: من «خامل» إلى «دورية»» / "a command arrives and the first transition fires: idle to patrol, onto the route" — the chip text IS the caption's event name. Pills/arrows clean in frame (no chip touches them — the law's 0 hits).
- fsm-s3-ar-390 / fsm-s3-en-390 — s3 3/5 «الحدث الحساس يوقف الحركة فورًا» / "Sensor event stops motion instantly". Chip = «الحساس يرى حاجزًا» / "obstacle seen" (AMBER — the AMBER patrol→obstacle arrow with its ✗ on the box). Caption match: «الحساس يرى حاجزًا — الحالة تنقلب فورًا إلى «حاجز مرصود»» / "the sensor sees an obstacle — the state flips instantly to obstacle-detected". The EN chip's shortened text stays the caption's fact; the AR text is the caption's opening words verbatim.
- fsm-s4-ar-390 / fsm-s4-en-390 — s4 4/5 «مناورة التفادي ثم استئناف المسار» / "Avoidance detour then route resumption". Three sequential chips at x 175/440/765: «أمر التفادي»/"avoid cmd" (VIOLET — the violet detour arrow), «الطريق صار حرًا»/"path clear" (CYAN — the cyan re-acquisition arrow), «التقاط المسار»/"route re-acquired" (ACC). Caption match: «أمر التفادي ثم «الطريق صار حرًا» — فيلتقط مساره من جديد» / "the avoid command, then path-clear — it picks its route back up" — the three chips are the caption's three events, left to right.
- fsm-s2/s3/s4-*-360 — the same steps at 360×740: the caption card fills the stage (the systemic F6 defect, w0b's lane per ORDERS 08:58) — the pills/arrows/chips render under it. Recorded honestly; no rb-fsm claim is made from these pixels.

## What each frame verifies despite the occlusion

1. The pill column renders with NO chip on it (the 08:05 defect — the chips covering «دورية»/the pill ends — is GONE at 390; the law holds 0 pill hits at both viewports).
2. The elbows/arrows render uncrossed (the envelope check: 0 hits).
3. The chips' absence from view is the card overlay (z-order measured: the card's inner box 323..427 viewport vs the chip rect 345..363 — the chip UNDER the card, opacity 1 at its pulse peak per the detector) — w0b's systemic law owns the card.
4. The chips' own geometry (stage x/y, half-widths per locale, the pairwise disjointness of the s4 trio) is pinned by the wired law, which is the acceptance instrument for this box.

## Disclosures

- Shot on a `bun next dev -p 3210` server, tip ac81cbc2, cookie accepted, goto→reload so each frame catches the chip's pulse from a warm mount (dev compiles ran 40–90 s per route on the shared box).
- The 390 s2-ar frame's chip is partially clipped by the STAGE's top on the AR side? — no: verified at the DOM level, the chip's rect is inside the stage; the AR hint card below the stage belongs to the MPanel flow.
- The rb-fsm scene file stays at its 400-line budget (rb-d13 green); typecheck 0; the pre-existing lint warnings + w4's in-flight scene-overlap-desktop merge-marker parse error (their working tree, not mine) disclosed in the heartbeat.
