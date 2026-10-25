# VIEWED — rb-localization after shots (L10, opened one by one; not from code)

## The 17:25 fix lane (vt textsize → 0 at 390) — 10 after 390 PNGs re-shot and all 10 opened

Capture flow: the pinned ?step=N flow (no play click, settled, full 390×844 viewport, scene scrolled clear of the header).

rb-localization-s1-ar-390-after.png — s1 pinned: title (y 22) + the one-line hint at 16 u, the room (shifted +6 px — its hatches clear the 16-u hint block), the uniform cloud, the ؟ question chip on the true pose, "٢٠٠ فرضية" lane chip at 16 u, the wrapped paragraph card at 16 u — matches caption: yes
rb-localization-s1-en-390-after.png — "it knows the map / not where it is" hint, "200 hypotheses" chip, the paragraph — matches caption: yes
rb-localization-s2-ar-390-after.png — "الخطوة نفسها تُطبَّق على كل الفرضيات" hint at 16 u, the moved cloud + the gliding robot with its trail, "الحركة نفسها" chip, the note card — matches caption: yes
rb-localization-s2-en-390-after.png — "one step, applied to every hypothesis", "the same motion" chip — matches caption: yes
rb-localization-s3-ar-390-after.png — the sense rays (in-map labels carry none — the ranges live in the panel), the weighted cloud, "المتوافق يضيء" chip, the panel: "المسافات المقاسة" at 16 u, the four range chips at 16 u (١ · ٤.٣٠ م …), the wrapped range note (two lines inside the panel) — matches caption: yes
rb-localization-s3-en-390-after.png — "measured ranges", "1 · 2.95 m" … chips at 16 u, "each card is numbered like its beacon on the map" wrapped — matches caption: yes
rb-localization-s4-ar-390-after.png — the converged cloud + the belief ellipse, "الخطأ ١٢ سم · ٦٠٪ ضمن ٢٨ سم" lane chip at 16 u, the readout panel (labels + values 16 u, two fixed columns) — matches caption: yes
rb-localization-s4-en-390-after.png — "error 12 cm · 60% within 28 cm" chip, "error before/after resampling" + "hypotheses within 10 cm of the estimate 28" readouts — matches caption: yes
rb-localization-s5-ar-390-after.png — the error plot with "خطأ التقدير (م)" title at 16 u, the AMCL caption as two 16-u lines (the one-line chip ran 462 px past the 390 edge in AR), the wandering trail — matches caption: yes
rb-localization-s5-en-390-after.png — "estimate error (m)" plot title, "in real life / AMCL in ROS's nav2 stack" caption lines — matches caption: yes

L9 gate: rb-localization-vt.json new — ALL checks over --vp 390,360,1440 --lang ar,en --steps 1-5 → checked 30, totals ALL 0 (textsize 108 → 0). Three collision fixes rode the raise: the mobile title moved y 30 → 22 and the hint block rewrapped at 42 chars (44/65) — at the old single-line y56 lane a 16-u two-line hint hit both the title (0.42) and the room hatches; the room shifted +6 px through the ONE MVIEW map; the desktop title moved y 30 → 64 — at y30 it ran 0.6 under the floating top-centre chrome pill at 1440 (the regate caught it). The shared parts labels (ray ranges, plot title) 14 → 16 u.
