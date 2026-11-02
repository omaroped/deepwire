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

---

## r2 — the 390 clip FIXED (Director 09:18 order), walked 2026-11-02 ~07:3xZ, tip c10437c + this slice

Director 09:18 accepted r1 and ordered: fix the s2 law-panel/d-mark clip and
the s5 plots clip "so it fits inside the stage card", re-shoot AR+EN 390,
and use arDigits for the AR body (0.38/0.47 were Latin). Done:

**Root cause (measured, not guessed):** the d18 stage frame bounds the stage
card (`.dw-stage-frame` scroller, 240 css ≈ 275 svg u at 390 — probed live)
and the d18 CSS discloses the pattern: portrait 390×680 compositions SCROLL
inside the frame — "a scene redraw at a shorter aspect is the scene owners'
debt (the d18-fit law discloses it per concept)". The s2/s5 panels were
authored at svg y 446..636, wholly inside the scroll region. The Director's
order pays that debt for rb-ik's two RED rows.

**rb-ik-scene-mobile.tsx recompose (s2 + s5 only; s1/s3/s4 untouched — their
§5-critical content already sits above the fold):**
- s2: the triangle view now fits y 62..180; the d dimension line + «d = ٠.٤١ م»
  mark sit under the base; the three law lines render as ONE 16-u row each at
  y 198/216/234 — INSIDE the first view, no scroll. l1/l2/θ1 labels moved to
  fixed clear anchors (the fitted triangle is skinny; the old midpoint-normal
  anchors crossed the links — caught on the r2 first shot, fixed before this set).
- s5: ring + ب path LEFT (sc 95, oy 178), the three live plots RIGHT as a
  column (x 222..374, y 82..218) with the unit in the title lane per D4j2 —
  all three boxes fully inside the first view.
- both steps' 3-line hints → 1-line short forms (new labels s2HintShort /
  s5HintShort, AR+EN, rb-ik-scene-labels.ts — rb-ik's own labels file).

**AR body digits (Director 09:18):** courses/robotics/concepts/rb-ik/content.yaml
AR step narrations converted 27 number runs → Arabic-Indic with ٫ decimals
(math tokens θ1/θ2/l1/l2/d keep Latin, per the stage convention); records
re-emitted (emit-robotics-records.ts) AND the served side regenerated
(gen:registry → src/generated/content/rb-ik.ts, 5 narration lines). EN keeps
Western digits — per-locale, per R6.

**The pixels (10 PNGs in spec-rb-ik-r2/, 390×844 DPR2, deep-linked ?step=N,
MD5SUMS.txt beside them):**
- rb-ik-s2-ar-390.png — the WHOLE §5 item-2 composition on the first view:
  triangle + elbow arc, «l1 = ٠.٥٠ م» left, «l2 = ٠.٤٠ م» right, «θ1 = ٨٠٫٣°»
  below-left, amber «d = ٠.٤١ م», then the three law lines
  «cos γ = (l1²+l2²−d²)/(2·l1·l2) = ٠٫٦٠» / «γ = acos(٠٫٦٠) = ٥٣٫١°» /
  «θ٢ = −(١٨٠° − γ) = −١٢٦٫٩°» (violet) — TRUE numbers (GEO lives at the
  stage's own target (0.36, 0.20) m). Narration card below: «اسحبوا الهدف إلى
  ٠٫٣٨ م يمينًا و٠٫٢٨ م لأعلى — فيصير d ≈ ٠٫٤٧ م» — Arabic-Indic on the pixels.
- rb-ik-s2-en-390.png — same composition, Western control ("l1 = 0.50 m",
  "d = 0.41 m", "cos γ = … = 0.60", "γ = acos(0.60) = 53.1°",
  "θ2 = −(180° − γ) = −126.9°").
- rb-ik-s5-ar-390.png — ring + «مسار حرف الباء» teal stroke + arm LEFT; the
  three live plots RIGHT with units in the title lanes «θ1 · درجة» /
  «θ2 · درجة» / «d · م», curves + moving dots visible. Narration: «١٣ ثانية»,
  «٣ منحنيات حية» — Arabic-Indic.
- rb-ik-s5-en-390.png — Western control: "θ1 · deg" / "θ2 · deg" / "d · m",
  "the ب path", "the solver re-runs on every frame".
- s1/s3/s4 (AR+EN) re-shot on the same build for a coherent set; their stage
  content is unchanged and their stacked panels remain in the disclosed scroll
  region (the d18 pattern; the Director ordered the two RED rows only).

**Both r1 RED rows → GREEN on the pixels.**

Gates on this slice: typecheck EXIT 0; rb-ik-plots / rb-ik-loop / rb-d13 /
rb-loop-shell EXIT 0; rb-label-crossing static ratchet EXIT 0 (browser phase
env-skipped, standing precedent). `bunx eslint` crashed in a node dep
(string.prototype.repeat) — environmental, disclosed; typecheck + the laws
cover the slice. The OOM reaper killed two full shooter runs mid-set (the
10 frames were completed in chunks — DW_LANGS/DW_STEPS); MD5SUMS + the index
json were regenerated over the full set for that reason.

---

## rb-frames — the NEXT-WORST (Director IM 15:22), walked 2026-11-02 ~14:2x–15:0xZ, tip 9b7adac+this slice

Why next-worst: rb-kinematics is w5c's line-17 lane and rb-localization's
remaining rows are w0b's FL27-rb class (both excluded); rb-frames is the
next §5 concept in DIRECTOR.md order inside my census scope, and its TWO
§5-critical steps were frozen in exactly the born-RED class the Director
just paid down for rb-ik: the §5 content lived in the Panel card at
y 446..636, below the d18 stage frame's first view at phone widths.

**Measured fold (frame probe, screen-space):** the `.dw-stage-frame` shows
a 240 css window; the 390×680 stage svg renders ≈0.872 css/u at 390 and
≈0.795 at 360 → the FIRST VIEW ends at ≈275 u (390) / ≈302 u (360). On the
born-RED build the probe returned vis=false at BOTH widths for:
- s1 (?step=1, MStepFrames) — the two live P readouts at y 492/540
  (footer 586): «P في إطار العالم» / «P في إطار الكاميرا» — §5 "a point P
  expressed in two frames, with both coordinates shown and updating as
  the robot moves" was NOT on the 390/360 pixels;
- s3 (?step=3, MStepTree) — the chaining equation y 466/486 + the three
  worked rows 508/540/572 + the note 602: §5 "Animate transform chaining
  (T_world_tool = T_world_base · T_base_tool)" was NOT on the pixels.

**Law row born RED (tests/ci/rb-frames.test.mjs group F, run at bun):**
`282 assertions, 3 FAILED` — F1 (s1 rows authored ≤ 255 u, no below-fold
Panel — got max y 586, Panel=true), F2 (s3 equation+rows — got max y 602,
Panel=true), F3 (one-line short hints in ar+en — keys absent). Raw log:
law-rb-frames-fold-red.txt.

**Fix (rb-ik r2 pattern; MVIEW/MStage/lane geometry untouched — law E's
390 bbox model stays true):** MStepFrames now renders the two live P rows
at y 84/112 + footer 138, ABOVE the room's top wall (≈152 u), one-line
hint; MStepTree renders the equation at 88/112 + the three worked rows at
140/168/196, one-line hint; the animated tree re-based to ys 244..436 with
its query pulse + note (the disclosed d18 scroll region — the tree's
world pill still tops into the first view). New labels s1HintShort/
s3HintShort (ar+en, rb-frames' own labels file). Law F tightened to pin
the short-hint references inside the step bodies, then:
`282 assertions green` (law-rb-frames-fold-green.txt). tsc EXIT 0;
rb-kit / rb-d13 / rb-loop-shell / rb-ik-plots / rb-ik-loop EXIT 0.

**The pixels (8 PNGs, spec-rb-frames/, 390×844 + 360×844 DPR2, deep-linked
?step=1|3, terms seeded, MD5SUMS.txt beside them — every frame opened):**
- rb-frames-s1-ar-390.png — «نقطة واحدة ثابتة وقراءتان حيّتان» one line,
  then BOTH live rows on the pixels: «● P في إطار العالم (٢٫٩٠، ١٫٣٥) م»
  (amber) / «● P في إطار الكاميرا (٢٫٠٢، −٠٫١٤) م» (violet, true minus,
  drawn under the page's RTL order — the same live pair the EN control
  shows, digits ٢٫٠٢ / −٠٫١٤ zoom-verified on the crop),
  footer «نقطة واحدة وثلاثة أجوبة — أرقام توضيحية», the room's top wall +
  P ball + sight line below on the same view. Arabic-Indic with ٫.
- rb-frames-s1-en-390.png — Western control: "P in world (2.90, 1.35) m" /
  "P in camera (2.02, −0.14) m" (the camera row recomputes live per
  stepT — the two captures legitimately differ), footer "one point,
  three answers (schematic)".
- rb-frames-s1-{ar,en}-360.png — the SAME live pairs (deterministic
  seeds; AR digits ٢٫٩٠/١٫٣٥ and ٢٫٠٢/−٠٫١٤ zoom-verified again); 360 folds lower
  (≈302 u) so the rover + mast + both sight lines join the first view.
- rb-frames-s3-ar-390.png — «الشجرة تجيب بمضاعفة التحويلات» one line, the
  equation «T_world_base · / T_base_camera · T_camera_ball = T_world_ball»,
  the three worked rows «T_world_base (٠٫٨٥، ٠٫٥٠) م / T_base_camera
  (٠٫١٨، ٠٫١٠) م / T_world_ball (٢٫٩٠، ١٫٣٥) م» (cyan), the «العالم» pill
  + «R · t» chip peeking at the cut.
- rb-frames-s3-en-390.png — Western control: T_world_base (2.45, 0.85) m
  (the drive tween mid-flight at capture = PATH_B — live, TRUE),
  T_base_camera (0.18, 0.10) m (= T_BASE_CAMERA), T_world_ball (2.90,
  1.35) m (= P_WORLD, cyan); "world" pill + R·t chip below.
- rb-frames-s3-{ar,en}-360.png — equation + rows + the FULL world pill +
  R·t chip on the first view (the tree's head visible, its body in the
  disclosed scroll region).

**Numbers cross-checked TRUE:** T_world_ball = P_WORLD (2.90, 1.35) ✓;
T_base_camera = the poses module's (0.18, 0.10) ✓; T_world_base rides the
authored drive A(0.85, 0.50)→B(2.45, 0.85) ✓ (both endpoints captured
across the set); P in camera is the live inverse transform each stepT
tick (law group A unit-tests its behaviour; hand-check ≈(2.0, −0.2..−1.4
with pan tween) consistent). Units: metres with 2 decimals, ° with true
U+2212, arDigits on AR — per-locale per R6.

**Verdict:** rb-frames' two born-RED §5 rows → GREEN on the pixels at
BOTH phone widths; the tree animation below the fold is the disclosed
d18 scroll pattern (same class the Director accepted for rb-ik r2's
non-critical steps). Next-worst after this: rb-slam / rb-planning / the
D13 six (D-queue OPEN), worst-first by the same probe.

---

## r4 — the equation's third factor (Director ORDERS 16:58), walked 2026-11-02 ~16:2x–17:0xZ, tip 19e11eb+this slice

rb-frames r3 (ed39119a) ACCEPTED; one follow-up ordered before rb-slam: the
s3 equation has THREE factors (T_world_base · T_base_camera · T_camera_ball)
but the worked rows showed two factors + the product — **T_camera_ball had no
row** — and the equation was broken at a middle dot, leaving «T_world_base ·»
alone on line 1. Ordered: add the row with its real value from the scene code,
break the equation AT «=», law row born RED (rows = factors + 1) → GREEN,
re-shoot s3 ×4, literal VIEWED, push.

**Law row born RED (group F4, tests/ci/rb-frames.test.mjs, run at bun):**
`283 assertions, 1 FAILED` — F4 asserts the tree step renders ONE worked row
per chain hop in tree order (factors + product = 3 + 1 = 4) AND that the
two-line equation breaks at «=» (the full factor chain + «=» on line 1, the
product alone on line 2). Got 3 rows [T_world_base, T_base_camera,
T_world_ball], eq break at «=»: false. Raw log: law-rb-frames-rows-red.txt.
F2's message text de-quantified ("the worked rows"); its assertion unchanged.

**Fix (mobile-only — the worked rows are MStepTree panel content; the desktop
StepTree renders the tree only and StepTransform's equation is one unbroken
line, nothing to break there):**
- rb-frames-mobile-panels.tsx MStepTree: the equation now splits
  `L.chainEq.split(" = ")` — line 1 «T_world_base · T_base_camera ·
  T_camera_ball =» (y 82), line 2 «T_world_ball» (y 104). The FOUR worked
  rows in tree order at y 128/154/180/206 (26 u lanes): T_world_base,
  T_base_camera, **T_camera_ball (VIOLET — the camera-frame read, the same
  colour the pInCam rows wear)**, T_world_ball (CYAN, the product). The new
  row's value is the LIVE chain prop: `camBall={chain.cameraBall}` passed
  from rb-frames-scene.tsx — chainFrom's cameraBall is expressIn of P_WORLD
  in the FULL-precision composed worldCam, published q2; its translation IS
  the pInCam read (the poses module's own words). Rows block bottom ≈210 u,
  clear of the tree's world pill (top 226 u); fold law F2 still measures
  maxY 206 ≤ 255. chainEq carries no Arabic, so Lbl's textDir keeps the
  line LTR in BOTH locales — the trailing «=» stays at the line's right
  edge on the AR pixels too (verified below).
- Comment blocks updated (the step header now says rows = factors + 1,
  ORDERS 16:58; the lane comment's bound 196 → 206 u).

**The real value, cross-checked TRUE from the scene code:** at the tree step
the chain is parked at B (2.45, 0.85) m, PAN_REST 12° → composed camera
(2.60, 0.99) m (the narration's own numbers), and T_camera_ball's
translation = expressIn(P_WORLD in worldCam) = **(0.42, 0.21) m** — exactly
the reading the s3 narration quotes ("the ball reads (0.42, 0.21) m in the
camera's own axes") and the same rest value the s1 violet row settles at.
Hand-composed closure re-verified: (2.45, 0.85, 12.33°)·(0.18, 0.10, 12°)·
(0.42, 0.21, −24.33°) → (2.90, 1.35) = P_WORLD ✓ (the chain closes ON the
ball; group A's fold law covers it in CI).

**The pixels (4 new PNGs overwriting the s3 set in spec-rb-frames/, 390×844
+ 360×844 DPR2, deep-linked ?step=3, terms seeded; every frame opened):**
- rb-frames-s3-en-390.png — equation «T_world_base · T_base_camera ·
  T_camera_ball =» / «T_world_ball» (two centered amber lines), then FOUR
  rows: "T_world_base (2.45, 0.85) m" (the drive parked at B), "T_base_camera
  (0.18, 0.10) m", "T_camera_ball (0.42, 0.21) m" (violet), "T_world_ball
  (2.90, 1.35) m" (cyan); the amber «world» pill tops into the cut below.
  Nothing clips at 390.
- rb-frames-s3-ar-390.png — same break at «=» (Latin tokens LTR, «=» at the
  line's right edge), rows with Arabic-Indic digits + ٫ and the م unit:
  «(٢٫٤٥، ٠٫٨٥) م» / «(٠٫١٨، ٠٫١٠) م» / «(٠٫٤٢، ٠٫٢١) م» violet /
  «(٢٫٩٠، ١٫٣٥) م» cyan, «العالم» pill below.
- rb-frames-s3-{en,ar}-360.png — the same equation + four rows, and the
  fold rising to ≈302 u puts the FULL world pill + the «R · t» chip on the
  first view (the tree's body in the disclosed scroll region).

**Gates on this slice:** tsc EXIT 0; rb-kit / rb-kit-only / rb-d13 /
rb-loop-shell / rb-ik-plots / rb-ik-loop EXIT 0; rb-frames `283 assertions
green` (law-rb-frames-rows-green.txt); rb-label-crossing (rebuild after the
src touch) + d18-phone + d18-fit: rb-label-crossing EXIT 0 (static ratchet; browser phase env-skipped,
standing precedent — the standalone was rebuilt over this slice) and
d18-fit EXIT 0. d18-phone CRASHED in its own browser plumbing: the
machine caches chromium_headless_shell-1200 while the playwright
driver wants 1234, the law logs «browser phase skipped, environment
not code», then its skip path dereferences the null browser (pre-
existing script bug, line 202) — environmental, NOT this slice (the
static + standalone-server phases passed; d18-phone was not in the
r2/r3 gate lists either; disclosed, not fixed — the law script is
not mine to edit in this lane).. bunx eslint NOT run — it
crashed in a node dep (string.prototype.repeat) on this machine in r2;
environmental, standing disclosure.

**Shoot disclosure (OOM precedent, as in r2/r3):** the four frames were
shot as FOUR single-frame shooter runs (DW_LANGS × DW_WIDTH chunks) — the
OOM reaper killed full runs in earlier rounds. The shooter rewrites
MD5SUMS.txt per run, so it was regenerated over the full 8-PNG set after
the chunking; the four s1 hashes are byte-identical to r3's (s1 untouched
by this slice), the four s3 hashes are new.

**Verdict:** the s3 equation now shows all THREE factors and breaks at
«=»; the worked rows = factors + 1 (4 rows) with T_camera_ball's real
scene value (0.42, 0.21) m live from chain.cameraBall; law F4 born RED →
GREEN; s3 re-shot ×4 at both phone widths. rb-frames stays GREEN on the
pixels. Next in my census scope: rb-slam (Director's named next), worst-
first by the same probe.

---

## rb-slam — the next-worst (Director ORDERS 18:22), walked 2026-11-02 ~18:2x–19:5xZ, tip d945c38+this slice

Why next-worst: the r3 probe re-run over rb-slam (20 served frames, 5 steps ×
{ar,en} × {390,360}, spec-rb-slam-probe/, MD5SUMS over the set — every
frame opened) measures the D18 stage frame at its FIXED 240 css window; the
rb-slam mobile step block inside it is the MSlamStage section (title header +
the 960×540 stage svg at ≈338 css (390) / ≈308 (360) → ≈190/173 css tall) +
the HTML MPanel stacked below (≈439 css total) — every step's panel lives
below the first view (the accepted D18 scroll region). The §5-critical
VISUALS of s1–s4 (unknown grid + rover, live scan fan, drifted-vs-true
trails, the pose graph + the drifted outline) are ON their stages. The
RESULT step (s5) is the WORST class: §5 requires BOTH "the clean map plus
the robot's pose" AND "Summarize localization vs mapping vs SLAM in a
3-column mini table", and the mini table existed ONLY inside the below-fold
MPanel — 0 % on the first view in ALL FOUR surfaces, while the narration
card directly below promises "Three problems, one table" / «ثلاث مشكلات في
جدول واحد». (Desktop draws the same table in-svg under the room,
rb-slam-scene-steps.tsx TABLE_Y 450; the phone map has no wall-free slot —
the FL1-w8 scans already moved the coverage chip off the map for exactly
that reason — and in-svg text at the phone scale renders under the 12 px
law.)

**Law born RED (tests/ci/rb-slam-fold.test.mjs, run at bun):** S5-F1 the s5
mini-table strip must be authored ABOVE the stage svg (first view, panel
below the map intact) — F2 all three §5 columns — F3 the table BODY (the
mobile table's own cells) — F4 phone-compact (text-[12px], py-1, no taller
cells) — F5 the MPanel still renders below the map (nothing deleted). Born
RED: `4 FAILED` (F1–F4; the strip did not exist), raw log
law-rb-slam-fold-red.txt. One law-text amendment with the fix commit: F3's
asserted body keys are the MOBILE table's accepted strings
(poseQ/mapQ/bothAtOnce), not the desktop's longer locLine/mapLine/slamLine
— the strip moves the mobile table verbatim; the RED run failed F3 on the
missing strip either way (disclosed).

**Fix (rb-frames r3 pattern, s5 only):** MStepEverywhere renders the compact
3-column strip (data-dw-s5-table, grid-cols-3, text-[12px], py-1, logical
border-e dividers — RTL flips verified on the AR pixels) ABOVE <MStage>:
«localization / the pose?» (cyan) · «mapping / the map?» (violet) · «SLAM /
both at once, step by step» (ACC bold) — AR «تحديد الموقع / الموضع؟» ·
«الرسم / الخريطة؟» · «SLAM / الاثنان معًا، خطوة بخطوة», columns flowing
right-to-left. The duplicate table REMOVED from the MPanel (moved verbatim,
not copied — the panel keeps hint + coverage + real-world pills + footer as
the disclosed scroll region). GREEN: `rb-slam-fold: green` (5/5,
law-rb-slam-fold-green.txt). Wired into test:ci as a PURE APPEND at the
chain tail (after py-dicts-cell-order — nothing reordered).

**The pixels (4 PNGs, spec-rb-slam/, 390×844 + 360×844 DPR2, deep-linked
?step=5, terms seeded, MD5SUMS beside them — every frame opened):**
- rb-slam-s5-en-390.png — title (2 lines) + the FULL strip (three columns,
  dividers) + the map's top band; the narration "Three problems, one table"
  now matches the pixels above it. Map's lower band = the disclosed scroll
  region (unchanged class).
- rb-slam-s5-ar-390.png — same strip RTL: «تحديد الموقع» rightmost → «SLAM»
  leftmost, dividers flip (border-e), one-line title, map top band below.
- rb-slam-s5-en-360.png — the strip fully on the first view UNDER the
  3-line title (the 240 css window: title ≈100 css + strip ≈55 css + the
  map's top ≈85 css); previously the table was ≈0 % here.
- rb-slam-s5-ar-360.png — 2-line title + the full RTL strip + the map top.

**Trade disclosed (the 240 css window is fixed):** the strip costs the map
its bottom band on the first view — the map shows its top ≈55 % (390) /
≈50 % (360 EN, whose 3-line title already cut the map pre-fix) and the full
sheet remains one scroll away (the D18 disclosed region; every other
rb-slam step's panel lives in the same region at 0 %). Net §5: the table
0 % → 100 % on all four surfaces; the map stays the scroll region's head
with the strip now leading the Result step.

**Gates:** tsc EXIT 0; rb-slam / rb-slam-pull / rb-d13 / rb-loop-shell /
rb-label-crossing (standalone rebuilt over this slice; browser phase
env-skipped, standing precedent) EXIT 0; rb-slam-fold green. d18-phone
stands disclosed-environmental from r4 (driver/binary mismatch + its own
skip-path null-deref — untouched, not this slice's law). bunx eslint
standing env-crash (r2 precedent).

**Shoot disclosure (OOM precedent):** the dev server was OOM-reaped twice
mid-shoot (the label-crossing standalone rebuild ran concurrently); the
four frames landed as four single-frame shooter runs across two server
sessions (390 pair, then the 360 pair after a restart + warm). MD5SUMS
regenerated over the 4-PNG set; the shooter's run json (known-defective
stage-texts probe) dropped from the evidence dir. The RED-wip push is
d945c38 (law + 20 probe frames + shooter), rebased once over the 18:58
watcher race.

**Verdict:** rb-slam's worst §5 class (the Result table below the fold at
390/360, AR+EN) → law S5 born RED → GREEN with the compact strip above the
map, wired at the test:ci tail; s5 re-shot ×4, every frame opened. Next in
my census scope: rb-planning / the D13 six (D-queue OPEN), worst-first by
the same probe.
