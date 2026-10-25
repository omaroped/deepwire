# VIEWED — rb-safety after shots (L10, opened one by one; not from code)

## Round 3 — the 17:25 fix lane (vt textsize → 0 at 390) — 10 after fulls re-shot and all 10 opened

Capture flow: the d13w5 pinned flow (deep-linked ?step=N, no play click, settle ~2.3 s, viewport 390×844).

rb-safety-s1-ar-390-full.png — s1 pinned: the hatched fence yard, "خطر — ممنوع الاقتراب" chip at 16 u, the caged arm (kit badges ١/٢), the worker outside, "الذراع الصناعية" + the 3-line note at 16 u — matches caption: yes
rb-safety-s1-en-390-full.png — "danger — keep out" chip, "industrial arm" caption, the note — matches caption: yes
rb-safety-s2-ar-390-full.png — "منطقة تعاون" chip at 16 u, the TRUE warning ring arc, the decelerating cobot, the person stopped ON the ring, the 3-line note — matches caption: yes
rb-safety-s2-en-390-full.png — "collaborative zone", the ring + cobot + person — matches caption: yes
rb-safety-s3-ar-390-full.png — the certificate card: "شهادة السلامة" title at 16 u, ISO 10218 / TS 15066 chips at 16 u, the edition line WRAPPED to two lines inside the card (16 u one line ran 634 px past the 286-u card), "معتمد" stamp caption at 16 u, the cert chip + note — matches caption: yes
rb-safety-s3-en-390-full.png — "the safety certificate", both standard chips, "the 2025 edition / measured in the workplace" two lines, "certified", the cert chip — matches caption: yes
rb-safety-s4-ar-390-full.png — the yard: arm + rover in their TRUE module rings, the person on the lane; the legend chips at 16 u (the radii printed from fmtLen — no hand digits); "سرعة الروبوت / سريع / 0.70 m · 1.00 m/s / المسافة عن الروبوت" readout at 16 u; the 3-line note — matches caption: yes
rb-safety-s4-en-390-full.png — "warning 90 cm · 60 cm" / "stop 50 cm · 30 cm" legend chips, "robot speed / fast", the sep/speed chip, "separation", the note — matches caption: yes
rb-safety-s5-ar-390-full.png — the three ethics chips at 16 u, the balance, the verdict chip — matches caption: yes
rb-safety-s5-en-390-full.png — "jobs? / accountability? / privacy?", the balance, "safety is a property of the application" — matches caption: yes

L9 gate: rb-safety-vt.json new — ALL checks (clip,overlap,occlusion,chrome,textsize,bidi) over --vp 390,360,1440 --lang ar,en --steps 1-5 → checked 30, totals ALL 0 (textsize 108-ish findings → 0). One desktop fix rides along: the s4 zone legend chips moved (190,150/184) → (250,466/498) — at the old spot the stop chip ran 0.47 under the arm's joint badge at 1440 (the overlap the regate caught; the mobile chips were already clear). rb-safety.test.mjs section D tightened ≥12 u → ≥16 u.
