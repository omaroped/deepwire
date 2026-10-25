
P1 fix pass (16:52Z, ORDERS 15:55 "fixes after the table") — the s5 scatter card:
The caption row «١ .. ٢٠ محاولة» collided with the true-gap legend value «٤٠ سم» (vt overlap 22 %, AR+EN s5) — the 428/462/496 rows pitched 35 u apart while 36 u em boxes are ~51 u tall. Fix: the trials summary moved to the panel (an MRow: "trials 1 .. 20" / «محاولات ١ .. ٢٠»), the plot gives back 20 u (Y1 400→380), and the two legend rows re-pitch to 424/480 (56 u — every text bbox disjoint).
rb-sensors-s5-ar-390-after.png + rb-sensors-s5-en-390-after.png — the card after the fix: title, plot, ONE compact legend row visible pre-dots with the value clear of everything; the trials summary in the panel: yes (both viewed; s1–s4 after-shots refreshed by the same run — content unchanged)
vt (s5, all 7 checks, ar+en): totals all 0 — was overlap 2.

Director 18:01 must-dos (settled proof + R7 law):
rb-sensors-s5-ar-390-settled.png + rb-sensors-s5-en-390-settled.png — captured SETTLED (play → polled until mean ± spread rendered → frame): all 20 sample dots on the scatter plot around the green true-gap line, the amber mean legend row «— ٣٩٫٨ سم» / "— 39.8 cm" beside the green «··· ٤٠ سم» / "··· 40 cm", the panel carrying trials 1..20, mean and mean ± spread — BOTH legend rows visible and clear: yes (both viewed)
Law R7 in rb-sensors.test.mjs: legend rows ≥ 51 u apart (56 on the new rows; the old 462/496 pitched 34 — must-fail red), every legend text top (y−30) ≥ the plot's Y1, and the old in-svg caption line gone. Green on the new geometry, red on the old.
