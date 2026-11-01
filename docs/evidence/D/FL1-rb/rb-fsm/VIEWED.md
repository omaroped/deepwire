# VIEWED — RB3-w5: the rb-label-crossing rb-fsm rows (Director IM 09:58)

36 frames — the three scanned strip steps (law s2/s3/s4 = ?step 2/3/4: mission ·
event · react) × {1440×900, 390×844, 360×740} × {ar, en}, before/after. The
BEFORE set was shot on the pre-fix tree (HEAD b3366953's rb-fsm scene file,
rebuilt standalone, the exact pages the red law run scanned); the AFTER set on
the fixed tree. Capture: the law's own recipe — standalone production server,
reduced motion, in-page fonts race 6 s, settle 2400 ms, viewport shot.

**Why the frames exist at all:** w8's birth catalog (e25ca51c) recorded rb-fsm
"clean at birth", but the fine print says otherwise — the en@390 s4 row is a
probe-error and the WHOLE en@360+ar@360 slice died with
`net::ERR_CONNECTION_REFUSED` (10 skipped rows, logged in law-red-run-rb-fsm.txt).
rb-fsm was never truly scanned at 360. The Director ordered the gap closed
(FINISH-LINE §1 box 2, line 17 — robotics accuracy is the RB3-w5 lane). The
real scan (CONCEPTS=rb-fsm RB_VW=360) fired **3 rows, all ar@360, s2/s3/s4:
«تفادي» (166,308) ∩ «استئناف» (160,325) by 30×2 px** — label-crosses-label —
plus 0 at 390 and 0 at 1440 (the ratchet's NEW keys: rb-fsm@360:ar:s2/s3/s4).
Evidence: law-red-rows-rb-fsm-before.json + the law's own birth frames
(fl1rb-rb-fsm-s{2,3,4}-ar-360.png, pixel-identical to the before/ trio in the
stage band — cross-checked).

**The fix (layout only, my files only):** the AR pill glyphs ride 29.7 u high
and 23.3 deep at font 40 (measured), but «تفادي»'s final yeh descends 29.5 u —
the 52 u strip rhythm grazed every pair by ~0.3 px and crossed the 4↔5 pair by
2.4 px at 360's 0.3208 scale. STRIP_YS [36,88,140,192,244] → [34,86,138,190,248]
(gaps 52×3 + 58), STRIP_H_PILL 46 → 44, the five RideChip band rides
301.4 → 303.4 (chip text stays 4.4 u clear of pill 5's descenders; the chip
bottom 327.4 stays under the detour-8 line 327.8; bandTop 278 ≤ 279.4). The
font stays 40 u — at 360's scale 37.4 u is the 12 px effective floor, so
shrinking was not on the table. Result: every pair ≤ 0.4 px at 360 (was 2.4),
pair(4,5) −0.8 u true air, pairs 1–3 unchanged at their 0.3 px law-tolerated
graze, frame-line air 2.8 u, and the wired rb-fsm law (chip-clear band + chip-fit
stage edge) re-verified green digit-for-digit. AR text untouched — one glyph.

## Per-frame checks (each frame against its own caption)

### before/ (pre-fix tree)
- rb-fsm-lb-s2-ar-390 / -s2-en-390 — s2 2/5 «انتقال بدء المهمة وانطلاق الدورية» /
  "Mission start and patrol rollout". Caption: «يصل الأمر فيحدث أول انتقال: من
  «خامل» إلى «دورية» على المسار» / "a command arrives and the first transition
  fires: idle to patrol, onto the route". Frame shows the five-pill stack
  (rows 1–4 visible; row 5 under the F6 card) at the OLD 52 u rhythm — the DOM
  graze the law's model judges is invisible here (0.3 px) — matches the law's
  0 rows at 390.
- rb-fsm-lb-s3-ar-390 / -s3-en-390 — s3 3/5 «الحدث الحساس يوقف الحركة فورًا» /
  "Sensor event stops motion instantly". Caption: «الحساس يرى حاجزًا — الحالة
  تنقلب فورًا إلى «حاجز مرصود»» / "the sensor sees an obstacle — the state flips
  instantly to obstacle-detected" + the freeze chip «يتجمّد: يستجيب لما الآن
  فقط» / "frozen: it answers only now". Old rhythm.
- rb-fsm-lb-s4-ar-390 / -s4-en-390 — s4 4/5 «مناورة التفادي ثم استئناف المسار» /
  "Avoidance detour then route resumption". Caption: «أمر التفادي ثم «الطريق صار
  حرًا» — فيلتقط مساره من جديد» / "the avoid command, then path-clear — it picks
  its route back up" + the detour chip «ينحرف حتى يصفو الطريق ثم يلتقط مساره» /
  "it swerves until the path clears, then rejoins its route". Old rhythm.
- rb-fsm-lb-s2/s3/s4-{ar,en}-360 — the same steps at 360×740: the caption card
  (w0b's systemic F6 overlay, ORDERS 08:58 lane) fills the stage — the pill
  zone renders under it; the fired pair is DOM-visible to the law, not to the
  eye. These are the fired rows' pages; recorded honestly, no visual claim made
  from them beyond the caption identity (2/5, 3/5, 4/5 badges match the steps).
- rb-fsm-lb-s2/s3/s4-{ar,en}-1440 — the desktop machine at all three steps:
  pentagon pills, the rover on the patrol route (s2), the freeze + radar +
  amber arrow (s3), the violet detour + cyan re-acquisition (s4). No crossings
  — 1440 was clean at birth and stays clean (the before/after desktop pairs are
  byte-identical, see MD5SUMS).

### after/ (fixed tree — same pages, same recipe)
- rb-fsm-lb-s2-ar-390 / -s3-ar-390 / -s4-ar-390 — the AR stack at the NEW
  rhythm: gaps 52/52/52/58 — «تفادي» and «استئناف» rows carry 6 u more air; the
  law now measures every AR pair ≤ 0.4 px at 360 and 0 rows at 390. Captions
  read exactly as their before/ counterparts (2/5, 3/5, 4/5).
- rb-fsm-lb-s2/s3/s4-{ar,en}-360 — same pages post-fix: the card still masks
  the stage (w0b's lane, unchanged by this round BY DESIGN — the card is not
  rb-fsm geometry); the LAW on these pages: 0 finding rows, ratchet green.
- rb-fsm-lb-s2/s3/s4-{ar,en}-1440 — byte-identical to before/ (md5 equal): the
  fix is mobile-scoped and the desktop composition is untouched — the scoping
  proof the Director's 1440 column asks for.

## The law's own numbers (the acceptance instrument)

- BEFORE: CONCEPTS=rb-fsm — 1440: 0 rows · 390: 0 rows · 360: 3 finding rows
  (label-crosses-label ×3, ar s2/s3/s4 «تفادي»∩«استئناف» 30×2 px) — exit ✗.
- AFTER (rebuild, same slices): 1440/390/360 all "0 finding row(s) across 0
  concepts" — exit ✓, ratchet green on both checks.
- Wired rb-fsm law after the fix: 154 ✓ / 0 ✗ (the chip-clear band
  [278, 327.8] = 49.8 u fits the 48 u chip; the s4 trio pairwise-disjoint both
  locales; the chip-fit stage edge law takes max(xs) — xs untouched).
- rb-d13 file budget: worst 400 lines (rb-fsm-scene-mobile-steps.tsx — the
  round spent ZERO lines); typecheck 0; lint 0 errors.

## Disclosures

- The EN 390/360 frames carry the cookie banner ("By continuing you accept…",
  the OK button — my accept-regex matches accept/موافق/قبول, not OK); app
  chrome, stage + captions fully readable, disclosed rather than re-shot.
- At 360 ar the before/after viewports are pixel-identical in the stage band:
  the moved rows sit 0.64–1.28 px apart at 0.3208 scale and UNDER w0b's F6
  card — the law judges DOM geometry (its occlusion model is SVG paint-order;
  the HTML card is the systemic defect routed to w0b in ORDERS 08:58, whose law
  will surface the card). The before-trio cross-checks pixel-identical against
  the red law run's own birth frames — the shots are the fired pages.
- The before set was rebuilt from HEAD b3366953's scene file (the shared tree
  carried my uncommitted fix — the file was swapped out, built, shot, swapped
  back, rebuilt; the swap disclosed here; no other agent's file touched).
- The scene-overlap (phone) gate reports 2 failures on the shared tip — both
  are ITS OWN tcp-udp unroll selftest fixtures (the D17 lane's in-flight work,
  untracked docs/evidence/D/D17/tcp-udp/ in the shared tree), not rb-fsm; the
  live-scene gate itself reports 0 un-allow-listed overlaps.
- The 232cbe2c phone-PNG debt the Director allowed to ride this commit was
  already discharged in 2170b582 (12 frames, 390+360 × s2/s3/s4 × ar/en +
  VIEWED-after2 + MD5SUMS-after2) — nothing owed, nothing re-shot.
evAvoidCmd/evClear/evResume) are INVISIBLE in every still frame — their
opacity envelope is keyframed [0,1,1,0] and ends at 0 (code 156–166); they
are ride-transients by design, and under reduce they resolve to that end
state. The step highlights the still frames carry are the settled auras,
arrows, detour and rover poses — each checked above. w0b's F6b rows
measured the docked card's geometry, not chip visibility. (b) The auras
are radial-gradient halos (marks.tsx Aura), subtle at 360's 0.375 scale —
read from the 2× PNGs. (c) The caption-variant frames inherit the
stage-scrolled state (documented sequencing, not a defect). (d) The audit
json (redock-audit.json) carries per-frame badge/title/caption/card texts,
rects and scroll bounds — every caption string matches
src/content/robotics/rb-fsm.ts and the labels file digit-for-digit.

MD5SUMS: after-360-redock/MD5SUMS.txt (18 PNGs). Dev only, never main.

## ADDENDUM — Director 14:00 (ORDERS 0445839e): s2 REOPENED AR+EN, re-shot on the settle gate

The verdict reopened s2: the caption says the first transition has fired
(idle→patrol), and the frames had to prove it. Re-shot s2 AR+EN at 360×740
dsf 2 on the tip (0445839e) with the REAL animation clock (no reduce this
time) and a per-frame settle gate: a frame is only taken after the computed
opacity of the motion.g that wraps the patrol halo
(radialGradient#dw-aura-480-86-48) reads ≥ 0.999 — that gradient's fade is
`delay: 2.1, duration: 0.5` (rb-fsm-scene-mobile-steps.tsx:253–255), so the
gate fires at 2.6 s after the step mounts, plus a 400 ms dwell → every frame
is shot ≥ ~3.0 s of step time, past the ordered ≥ 2.7 s. Terms bar absent in
all 10 (asserted per frame); fonts loaded; no banner anywhere.

**The glowing pill, named: «دورية» / Patrol.** The halo is the ACC
radial-gradient Aura (r 48 u) painted behind the pill row. Its visible
signature at 360 is the warm sliver in the gaps directly above and below the
دورية/Patrol pill — and the evidence that those pixels ARE the patrol halo
is the toggle pair (`rb-fsm-lb-s2-{ar,en}-360-pills-zoom-pair.png`): the same
pill band shot twice, the patrol halo LIT (left) vs SUPPRESSED by inline
opacity 0 (right), nothing else touched. Suppressing it changes exactly
484 px per locale (max ΔRGB 63, mean 28.6), all inside the sliver band
around دورية/Patrol — every changed pixel belongs to the patrol aura, which
is therefore lit in the published frames. «خامل»/Idle is lit too (the scene
keeps the idle halo unconditional at this step, code line 252); «حاجز
مرصود»/«تفادي»/«استئناف» stay unlit. Read against the caption — AR «ينقل
حدث «بدء المهمة» الروبوت من وضع السكون إلى حالة الدورية النشطة…», EN «The
«mission start» event transitions the robot from resting idle into active
patrol…» — and against the code line 253–255: the settled state (idle +
patrol halos, route dashed, rover in the strip) is what the frames now carry,
with the audit holding the DOM proof per frame (`state.settle`).

Variants (10 PNGs replacing the 6 s2 frames + 4 zoom/pair adds):
- `rb-fsm-lb-s2-{ar,en}-360.png` — rest, pills 1–4 in the stage window.
- `rb-fsm-lb-s2-{ar,en}-360-pills-zoom.png` — 2× clip of the pill stack at
  rest: the idle sliver above خامل/Idle and the patrol slivers around
  دورية/Patrol, both visible.
- `rb-fsm-lb-s2-{ar,en}-360-stagescroll.png` — inner scroll at its end
  (ar 110/110, en 103/103), pills 3–5 + rover: suite continuity with the
  accepted s3/s4 pattern (the lit pills 1–2 sit above that window).
- `rb-fsm-lb-s2-{ar,en}-360-caption.png` — the stage inner scroll RETURNED
  TO 0 for s2 (a change from the s3/s4 caption frames, disclosed: at s2 the
  end-scroll hides the lit pills) and the caption card docked below the
  stage, t 324–524 in-viewport, unclipped (F6b).
- `rb-fsm-lb-s2-{ar,en}-360-pills-zoom-pair.png` — the lit/suppressed pair.

**Pixel-truth disclosure:** the rest/stagescroll full frames are
pixel-identical to the b7a7dddd set (≤ 1 differing px, max ΔRGB 7, checked)
— the 12:44 shoot's skipAnimations had already resolved the delayed fade to
its end state, so the pixels could not change; what that set lacked is what
this one adds: the per-frame DOM settle proof, the readable zoom, and the
toggle pair that names the glowing pill. The rover pose is the paused
player's stepT (deterministic, unchanged between sets — disclosed).

Audit: redock-audit.json (22 rows — 12 s3/s4 kept byte-for-byte, 10 s2 rows
rebuilt with `state.settle`). MD5SUMS: MD5SUMS.txt, 22 PNGs. Dev only, never main.

## ADDENDUM 2 — Director 14:45 (3261e982): the ACTIVE pill now reads — the ring landed, s2–s4 re-shot

The verdict accepted the settle gate and the toggle pair but ruled the
frames "don't teach the caption": the glow alone (max dRGB 63) is not a
student-visible state change. The fix is in the scene, as ordered
(rb-fsm-scene-mobile-steps.tsx — `ActiveRing`, wire-ins at the three strip
steps): **the active state's pill now carries a ~2 px accent border at 360**
(a 5.5 u ring at the strip scale, 5 u outside the pill body) in the step's
own accent — patrol `ACC` at s2, amber at s3, violet at s4. `--mod-robotics`
#8c6d46 holds **4.8:1 on card white** (the 3:1 non-text rule) — the order's
contrast floor is met with margin. **The halo stays painted as the extra**
(the ring fades in inside the same motion.g wrapper as its halo, so the
treatment appears exactly when the transition settles). File budget held:
the file was AT the rb-d13 400-line cap, so the +12 lines were paid for with
comment compression — **399 lines**, rb-d13 EXIT 0, rb-fsm 154 ✓ EXIT 0,
scene-overlap live gate 0 un-allow-listed overlaps, scene-overlap-desktop ✓,
dock-clearance + r4 PASS, typecheck 0, lint 0 errors.

**The «تفادي» mid-glyph clip, fixed by "show it whole":** measured live, the
stage window's cut sits at 197 u at scrollTop 0 (mid-pill-4) and can only
move DOWN, so the s2 rest + caption states scroll the inner card by ~7 px to
land the cut at **219 u — the pill 4/5 body gap**: pills 1–4 whole (تفادي
whole), pill 5 clipped cleanly above its body, nothing cut mid-glyph. The
caption card docks at the stage card's bottom edge + 8 px (no overlap).

Re-shot on the tip (b7ac952a + this fix), 360×740 dsf 2, real clock, per-step
settle gates (s2 patrol fade ≥ ~3.0 s step time; s3 amber + its ride window;
s4 violet AND cyan fades): 22 frames — 18 suite (s2/s3/s4 × rest/stagescroll/
caption × AR/EN) + the s2 pills-zoom (2×) + the s2 toggle-pair ×2 locales.
The pair now moves **3441 px (max ΔRGB 371)** when the patrol treatment is
suppressed — the ring IS the visible state change. Each frame read against
its caption + code: s2 the ring on «دورية»/Patrol (caption «من وضع السكون
إلى حالة الدورية النشطة» / "from resting idle into active patrol", code
253–255 + the ring wire-in); s3 the ring on «حاجز مرصود» (amber elbow +
frozen rover); s4 the ring on «تفادي» (violet detour + cyan re-acquisition).
s3/s4 re-checked after the style change — their accepted highlights are
unchanged and now carry their own rings.

Audit: redock-audit.json rebuilt (22 rows, `state.settle` per frame, carried
badge/title/caption). MD5SUMS: 22 PNGs. Dev only, never main.
