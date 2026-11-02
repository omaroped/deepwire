# FL17 VIEWED — the §5 spec half (line 17), w8b

One concept per turn, worst first (ORDERS 06:37 + Director IM 07:38). Every
frame below was opened and is described from its own pixels (PLAYBOOK §4).

## rb-ik — walked 2026-11-02 ~06:20Z, tip f94dc25, dev 127.0.0.1:3100

Worst first because DIRECTOR.md §5 heads the concept with "highest priority,
it is visibly broken". 10 frames: 5 steps × {ar,en} at 390×844 DPR2,
deep-linked `?step=N` (the fl27-rb pinned-step flow), terms seeded; driver
`scripts/fl17-spec-rb-ik-shots.mjs`, MD5SUMS.txt beside the PNGs.

### §5 item 1 — problem (s1-ar-390 / s1-en-390)
Stage: arm at rest, grey dashed reach circle, target chip «الهدف» /
"the target" with amber halo and the «اسحبني» handle; caption «اسحب الهدف
إلى أي نقطة / الذراع تحسب الزوايا التي توصل القابض إليه» (EN mirror:
"drag the target to any point…"). Narration card 1/5 «اسأل بالعكس: ما
الزوايا؟». RED (minor): at rest NO readout is on the pixels — the
d/θ1/θ2 metres readout appears only while dragging (rb-ik-scene.tsx:85-88
"the θ readouts re-solve while you drag"), so §5 "Display the target in
metres" is not met by the static frame at 390.

### §5 item 2 — geometry (s2-ar-390 / s2-en-390)
On the pixels: the base–elbow–target triangle with «l1 = ٠.٥٠ م» /
"l1 = 0.50 m" and «l2 = ٠.٤٠ م» / "l2 = 0.40 m" marked, green reachable
check on the target. RED (both locales): the stage card clips the lower
half at 390 — the **d mark** and the **three law-of-cosines lines** are
NOT visible (authored in rb-ik-scene-mobile.tsx:156-181 at svg y≈466..632
of the 680 viewBox; the card cuts at ≈y 480). §5 "mark d, l1 and l2" +
"law of cosines step by step, three lines that light up in sequence" are
served on desktop only. The NUMBERS are true, computed live from the real
solver (GEO, rb-ik-scene-parts.tsx:215-230, at the stage's own target
(0.36, 0.20) m): d ≈ 0.41 m, cos γ ≈ 0.60 → γ ≈ 53.1°, θ2 ≈ −126.9°.
The narration's drag example also checks out: √(0.38² + 0.28²) = 0.472 ≈
0.47 m; cos γ = (0.5² + 0.4² − 0.47²)/(2·0.5·0.4) = 0.468 ≈ 0.47 → γ ≈ 62°.
Reach 0.5 + 0.4 = 0.90 m ✓; inner hole |0.5 − 0.4| = 0.10 m ✓.

### §5 item 3 — two solutions (s3-ar-390 / s3-en-390)
On the pixels: violet elbow-up SOLID + pale elbow-down GHOST, both tips on
the same brown target dot, green check; caption «هدف واحد وحلّان / مرفق
لأعلى أو مرفق لأسفل / انقر لتبديل الفرع النشط»; narration names the
solver rule «حدود المفاصل، أو تصادم، أو أقصر حركة» = §5's "joint limits,
a collision or the shortest move" verbatim. SERVED. Note: the two
clickable branch cards (mobile svg y=458/524) sit below the 390 fold.

### §5 item 4 — unreachable (s4-ar-390 / s4-en-390)
On the pixels: RED dashed boundary circle, target dragged OUTSIDE it
(brown dot + amber halo + red ⊗), arm stretched STRAIGHT toward it
(base–elbow–tip collinear), «اسحبني» handle; caption «اسحب الهدف خارج
الدائرة الكبرى أو داخل الثقب الصغير / لا زوايا تصل»; the labels file
carries «لا حلّ — خارج المدى» / "no solution — out of reach" and the
inner-hole variant «لا حلّ — داخل ثقب المدى» / "no solution — inside the
hole" (rb-ik-scene-labels.ts:69,78,104,113); 0.90 م / 0.10 م on the
narration pixels. SERVED (the ⊗ state is on the drag; the static frame
shows the stretch + caption).

### §5 item 5 — IK in motion (s5-ar-390 / s5-en-390)
On the pixels: teal dashed «مسار حرف الباء» / "the ب path" stroke, the
target chip mid-path, the arm tracking it; caption «الهدف يركض على حرف
الباء والذراع تلاحقه / الحلّال الحقيقي في كل إطار»; TRACK = a 48-sample ب
path in world metres re-solved per frame (TRACKED, rb-ik-scene-parts.tsx:
247-265). RED (both locales): the **three live mini-plots (θ1, θ2, d)**
are NOT on the 390 pixels — the plot strip is clipped with the lower
stage half, while the narration card right below says "watch the three
live plots: θ1, θ2 and d". §5 "Show the joint angles as three live
mini-plots" is served on desktop only.

### Units & digits on the panels
fmtM prints metres with 2 decimals (never cm), deg prints degrees with a
true U+2212 minus, and both localize to Arabic-Indic on AR (arDigits,
rb-ik-scene-parts.tsx:195-210) — m/° correct on every visible readout.
The AR *narration prose* still carries Western digits (0.38 م …) — that
is the FL27-rb lane (w0b), disclosed in ORDERS 05:40, NOT touched here.

### Verdict for rb-ik (line 17, spec half)
Content numbers TRUE (five independent cross-checks pass), geometry
SERVED on desktop; at 390 TWO born-RED rows: (a) s2 law panel + d mark
clipped, (b) s5 live-plots strip clipped; one minor row: s1 rest-state
metres readout appears only on drag. Owed next: fix the 390 clip in
rb-ik-scene-mobile.tsx, re-shoot the two rows, then the next-worst
concept. The ambient loop lane is not re-walked (FL23 8d0bf7c stands).
