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

## Round 3 — the vt textsize → 0 round (STOPS 15:43 + lead msgs 14:25Z: vision 362 → 0) — 10 after PNGs re-shot and all 10 opened one by one

Capture flow (also a fix): the shot script now pins the deep-linked ?step=N and never clicks play — the player auto-advances while playing, so the old captures landed on a later step's mid-tour frame (the file name lied about its content — the exact L23 class). Every file below is the pinned step's settled composition (entry animations done, ~6.5 s), full 390×844 viewport capture with the scene scrolled clear of the fixed header.

rb-vision-s1-ar-390-after.png — s1 pinned: title + 2-line hint, "كائن واحد" chip, the 10×7 brightness grid with LARGE printed numerals (5/6/4 now ~14 px rendered in their cells), "أرقام خام", the 2-line note, DWG plate — matches caption (a grid of numbers): yes
rb-vision-s1-en-390-after.png — "the camera sees no cup / only a grid of numbers / each point's brightness" hint at 16 u, "one object" chip, grid, "raw numbers", note — matches caption: yes
rb-vision-s2-ar-390-after.png — "كاشف الحواف" chip, the Sobel edge grid, داكن/مضيء legend at 16 u, the note — matches caption (edges catch the sharp change): yes
rb-vision-s2-en-390-after.png — "edge detector" chip, edge grid, dark/light legend, note — matches caption: yes
rb-vision-s3-ar-390-after.png — TWO frames (الإطار الحالي / من ذاكرة النموذج) with the mug + lit corners + 4 dashed match lines, green check, note — matches caption: yes
rb-vision-s3-en-390-after.png — "live frame" / "from model memory" labels at 16 u under the frames, match lines — matches caption: yes
rb-vision-s4-ar-390-after.png — the dashed detection box, "كوب · 0.94" chip (16 u), "درجة الثقة" + 0.94 with the bar (the bar moved 4 u down — no descender graze), note — matches caption, no placeholder: yes
rb-vision-s4-en-390-after.png — "mug · 0.94" chip, "confidence" + 0.94 + bar, note — matches caption: yes
rb-vision-s5-ar-390-after.png — the يرى → يقرر → يفعل chain at 16 u in the boxes, "أمسك" verdict chip + check, the 3-line note — matches caption: yes
rb-vision-s5-en-390-after.png — see / decide / act chain, "grab" verdict, note — matches caption: yes

L9 gate: rb-vision-vt.json REGENERATED after the size raise — ALL checks (clip,overlap,occlusion,chrome,textsize,bidi) over --vp 390,360,1440 --lang ar,en --steps 1-5 → checked 30, totals ALL 0: clip 0 · overlap 0 · occlusion 0 · chrome 0 · textsize 0 (was 362) · bidi 0. The 360-and-390 law: nothing authored under 16 u (16 u renders ≈12.7 px @360 / ≈13.9 px @390); 1440 stays 0. rb-vision.test.mjs section D tightened 12 → 16 u and passes.
