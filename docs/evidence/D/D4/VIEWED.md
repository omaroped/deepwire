# VIEWED — rb-ik after shots (L10, opened one by one; not from code)

## The 17:25 fix lane (vt textsize → 0 at 390 + the bidi readouts isolated, with a law) — 10 after 390 PNGs re-shot and all 10 opened

Capture flow: the pinned ?step=N flow (no play click, settled, full 390×844 viewport, scene scrolled clear of the header).

rb-ik-s1-ar-390-after.png — s1 pinned: the ring stage, the target handle + "الهدف" chip + "اسحبني" at 16 u, the panel: the question at 16 u, the five Readouts at 16 u (labels left / values right), the verdict line — matches caption: yes
rb-ik-s1-en-390-after.png — "which angles put the gripper here?", target x/y, distance d, angle θ1/θ2 readouts at 16 u, "solvable — see the two angles" — matches caption: yes
rb-ik-s2-ar-390-after.png — the triangle: l1/l2/d/θ1 labels at 16 u pushed 0.1 m off the links (their tails no longer graze the capsules), the math in Arabic-Indic digits reading LTR inside the isolates; the law panel: three 16-u law lines wrapped to ≤ 2 rows inside their bands, the θ2 result row highlighted — matches caption: yes
rb-ik-s2-en-390-after.png — "l1 = 0.50 m" / "l2 = 0.40 m" / "d = 0.41 m" / "θ1 = 80.2°" at 16 u clear of the links; the law panel "cos γ = (0.5² + 0.4² − 0.41²) / (2·0.5·0.4) = 0.60" wrapped, "γ = acos(0.60) = 52.8°", the θ2 branch note wrapped — matches caption: yes
rb-ik-s3-ar-390-after.png — the two branch cards ("مرفق لأعلى" / "مرفق لأسفل") at 16 u with their θ1/θ2 rows isolated (Arabic-Indic digits, LTR math), the pick line + the wrapped solver rule — matches caption: yes
rb-ik-s3-en-390-after.png — "elbow up" / "elbow down" cards, "θ1 = 81.9° · θ2 = −125.5°" rows, "click a card to flip the active solution", the wrapped solver rule — matches caption: yes
rb-ik-s4-ar-390-after.png — the outer breach: the stretched arm + the ✗, the panel at 16 u ("لا حلّ — خارج المدى", distance/max/min readouts), the inner-hole note wrapped with the |l2 − l1| math run on its own isolated line — matches caption: yes
rb-ik-s4-en-390-after.png — "no solution — out of reach", "distance d 1.06 m / max reach 0.90 m / min reach 0.10 m", the wrapped note + "|l2 − l1| = 0.10 m" line — matches caption: yes
rb-ik-s5-ar-390-after.png — the ب path with the tracked target + the arm, "مسار حرف الباء" label, the three live plots with the COMPACT 16-u titles ("θ1 · درجة", "θ2 · درجة", "d · م" — the full labels collided across the 112-u box lane at 16 u) — matches caption: yes
rb-ik-s5-en-390-after.png — the hint reads correctly LTR now ("the target runs the ب stroke and the arm tracks it" — the EN hint carries the embedded ب term, so the line rides an LTR isolate inside the rtl-detected node; the old render scrambled the words), "the ب path" label, "θ1 · deg / θ2 · deg / d · m" plot titles — matches caption: yes

L9 gate: rb-ik-vt.json new — ALL checks over --vp 390,360,1440 --lang ar,en --steps 1-5 → checked 30, totals ALL 0 (textsize ~200 → 0; bidi 14 → 0; the 1440 s3 solverRule chip moved clear of the floating bottom-right chrome pill). The law (ORDERS 17:25: "with a law") lives in tests/ci/rb-ik-plots.test.mjs: no <Ltr> wrapper survives in the rb-ik files (the isolates ride inside the strings — an Lbl fed an element child computed no string and never declared rtl, which was the 14-finding bug); every formula line carries the LRI…PDI isolate (or rides the render wrap); the mobile authored sizes ≥ 16 u.

### 2026-10-26 regate (w5) — the rb-ik watch item from ORDERS 22:43: CONFIRMED CLEAN, UNCHANGED
Fresh production build (BUILD_ID 2026-10-26T05:19Z, includes 9fefa4d): vt re-run ALL checks --vp 390,360,1440 --lang ar,en --steps 1-5 → checked 30, totals ALL 0 (clip / overlap / occlusion / chrome / textsize / bidi / stageclip / codeorder). rb-ik-s1-ar-390 re-shot from that build (scratch capture, then removed — the accepted PNG above is untouched) and viewed next to the accepted copy: pixel-identical composition — the s1 AR hint card's bottom line still runs close to the DWG RBT-08 plate (a few px of daylight, no bbox intersection: overlap 0), exactly as the lead flagged; nothing regressed, nothing clips. The plate gap stays a batched cosmetic (L21) for the lead's call.
