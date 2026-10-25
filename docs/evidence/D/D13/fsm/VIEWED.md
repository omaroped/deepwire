# VIEWED — rb-fsm after shots (L10, opened one by one; not from code)

12:20 verdict fixes viewed at 390×844: the state map scaled to the card (640 u pills, 44/40 u type), the zoom corridor strip (4.0 m window, 234 px/m — rover ≈ 33 px, box ≈ 25 px), the strip pills re-laid (first centre y 36 — the AR em-box no longer escapes the stage top).

rb-fsm-s1-ar-390-after.png — the five state pills span the card (خامل / دورية / حاجز مرصود / تفادي / استئناف), labels ≈ 15 px, elbows on the right rail, both loop-backs on the left rails, the entry arrow into idle — nothing clipped: yes
rb-fsm-s1-en-390-after.png — the same map in EN (Idle / Patrol / Obstacle detected / Avoid / Resume), every pill label ≥ 12 px rendered: yes
rb-fsm-s2-ar-390-after.png — the compressed map over the zoom strip: the rover (≈ 33 px, wheels + lidar puck readable) on the dashed patrol route inside its 4.0 m riding window, the idle→patrol step glowed: yes
rb-fsm-s2-en-390-after.png — the same riding-window strip in EN, the rover mid-corridor, the map pills above with clear gaps: yes
rb-fsm-s3-ar-390-after.png — the strip pins the box zone: the frozen rover 0.10 m short of the amber box (box ≈ 25 px tall, 41 px wide) with the red detection cross ON the box, radar rings around the rover, حاجز مرصود glowing amber: yes
rb-fsm-s3-en-390-after.png — the same freeze + box + cross in EN, "frozen: it answers only now" chip in the panel: yes
rb-fsm-s4-ar-390-after.png — the violet detour trapezoid drawn over the box, the rover riding it and rolling east at the window's right edge (window 2.25..6.25 m covers the whole ride), تفادي/استئناف glows: yes
rb-fsm-s4-en-390-after.png — the same detour + ride in EN, the box and rover both ≥ 24 px: yes
rb-fsm-s5-ar-390-after.png — the full map runs itself: the event chip «الطريق صار حرًا» riding the avoid→resume elbow INSIDE the stage (rail x 840, chip bbox ≤ 949 u), the glow hopping the pills: yes
rb-fsm-s5-en-390-after.png — the same loop in EN with the "path clear" chip on the rail, nothing clipped at the right edge: yes

L9 gate: rb-fsm-vt.json — visual-truth, all checks (clip, overlap, occlusion, chrome, textsize, bidi, stageclip), 390/360/1440 × ar/en × s1–s5 = 30 configs, totals all 0 (exit 0).
