# VIEWED — rb-vision after shots (L10, opened one by one; not from code)

rb-vision-s1-ar-390-full.png — the 10×7 brightness grid (violet 5/6 cells printed on the mug wall/handle, greys elsewhere), "كائن واحد" chip, "أرقام خام" caption — matches caption (the camera sees only a grid of numbers): yes
rb-vision-s1-en-390-full.png — same grid, "one object" chip, "raw numbers" caption — matches caption: yes
rb-vision-s2-ar-390-full.png — the Sobel edge grid (4/5/6 values printed on the contour cells), "كاشف الحواف" chip, dark/light legend — matches caption (edges catch the brightness jumps): yes
rb-vision-s2-en-390-full.png — same edge grid with printed values, "edge detector" chip — matches caption: yes
rb-vision-s3-ar-390-full.png — TWO frames (الإطار الحالي / من ذاكرة النموذج), each with the mug and lit violet corner crosses, joined by 4 dashed green match lines, green check above — matches caption (the corners light up and match across two frames): yes
rb-vision-s3-en-390-full.png — "live frame" / "from model memory", the same two mugs with lit corners and match lines — matches caption: yes
rb-vision-s4-ar-390-full.png — the dashed green detection box around the mug's edge cells, "كوب · 0.94" chip, "درجة الثقة 0.94" with the green confidence bar — matches caption (a box with a name and a score): yes
rb-vision-s4-en-390-full.png — "mug · 0.94" chip, "confidence 0.94" + the 94% bar, "a box with a name and a score" — matches caption: yes
rb-vision-s5-ar-390-full.png — the see → يقرر → يفعل chain stacked with dashed connectors, "أمسك" verdict with a check — matches caption (grab above the score, keep searching below): yes
rb-vision-s5-en-390-full.png — see / decide / act chain, "grab" verdict with a check — matches caption: yes

L9 gate: rb-vision-vt.json — totals clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 · bidi 0 (exit 0).

## Round 2 — ORDERS 12:24 (s4 "?" removal) — re-shot 10+10, all 10 opened again

rb-vision-s1-ar-390-full.png — unchanged step, same brightness grid + كائن واحد — matches caption: yes
rb-vision-s1-en-390-full.png — same, one object / raw numbers — matches caption: yes
rb-vision-s2-ar-390-full.png — same edge grid + كاشف الحواف — matches caption: yes
rb-vision-s2-en-390-full.png — same edge grid + edge detector — matches caption: yes
rb-vision-s3-ar-390-full.png — two frames + match lines (s3 design unchanged) — matches caption: yes
rb-vision-s3-en-390-full.png — live frame / from model memory + dashed match lines — matches caption: yes
rb-vision-s4-ar-390-full.png — the stray "؟" is GONE: the ghost box stays a bare dashed box, كوب · 0.94 + bar below — matches caption (a box with a name and a score), no placeholder: yes
rb-vision-s4-en-390-full.png — the stray "?" is GONE: mug · 0.94 + confidence bar, keep-searching note only — matches caption, no placeholder: yes
rb-vision-s5-ar-390-full.png — see/يقرر/يفعل chain unchanged — matches caption: yes
rb-vision-s5-en-390-full.png — see/decide/act chain unchanged — matches caption: yes

L9 gate: rb-vision-vt.json re-run with ALL checks (clip,overlap,occlusion,chrome,textsize,bidi) over --vp 390,360,1440 --lang ar,en --steps 1,2,3,4,5 → checked 30. clip 0 · overlap 0 · occlusion 0 · chrome 0 · bidi 0; textsize 382 findings = the pre-existing sub-12 rendered class at 390/360 (the grid's printed pixel/sobel numerals + caption lines — the D18 pass-A debt class; the shared DWG plate included). No placeholder "?" in any pack (L14 law added to rb-vision.test.mjs).

Refresh on the rebased dev (077f4d1: the lead's FAB leak fix 3c3cb3f + w3 ports in frame) — all 10 re-shot and re-opened: unchanged scenes, the EN FAB badge now reads "BETA" (no بيتا), AR keeps بيتا. rb-vision-vt.json regenerated: checked 30 + concepts field, totals unchanged (clip 0 · overlap 0 · occlusion 0 · chrome 0 · bidi 0 · textsize 382 = the pre-existing class).
