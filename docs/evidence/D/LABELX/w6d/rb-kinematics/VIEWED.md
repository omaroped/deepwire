# VIEWED — rb-kinematics labelx rows (w6d, ORDERS 07:40 lane) — literal frame reads

Final build MYVOFU-9v_GgGjeDDkYmH (the fixed tree; an intermediate build
nuqbJqvs_QoKKLgCgBVv9 carried a 52/77/102 hint pitch that put the 3rd line
outside the wired s4/s6 hint-air laws' 40..100 authored band — the born-RED
discipline caught it BEFORE push, the pitch landed at 52/76/100, and the
affected frames were re-shot + re-read on the final build). Shooter
scripts/w6d-labelx-kin-shots.mjs, 36 AFTER frames at deviceScaleFactor 2,
AR+EN × 1440/390/360 × s1..s6, full viewport. MD5SUMS.txt: 36 rows,
`md5sum -c frames/MD5SUMS.txt` OK.

Literal reads: ALL 16 frames whose rendered DOM changed between the two
builds (the 3-line hints: s1/s2/s4/s6 × ar/en × 390/360) opened on the
FINAL build; the class-defining frames (s3 leader ar@390, s1 l1+callout
en@1440, s4 Triad en/ar@1440+390+360, s5 R dimension en/ar@1440, s6
silhouette ar/en@1440) opened on the final build too — 20 final-build
reads. The remaining 16 frames (s3/s5 phone, the rest of desktop) were
opened on the prior build; the only source delta between the builds is
the Hint ys array (rb-kinematics-scene-mobile.tsx), which renders nothing
on the desktop branch and 2-line hints on s3/s5 — their subtrees are
unchanged, the prior reads remain literal for them.

## The born-RED bank (pre-fix)

- census-red/: the w5c runner re-probe on tip 52a2a6e6 — 36 geometry rows
  (34 label-crosses-line + 2 label-crosses-label), 17 birth shots opened;
  the 2 goto-failed pages (en@1440 s5/s6) refilled clean (refill-s5/refill-s6,
  selftest 4/4 each) — closed, cited.
- law-green.txt: the new law tests/ci/rb-kinematics-label-crossing.test.mjs
  GREEN 0 rows exit 0 on the FINAL build (full corpus 36 pages, node driver).
- census-green/: the w5c runner on the final build — 0 finding rows; the run's
  4 hung-op skips (en@1440 s6, ar@390 s2, en@390 s5, ar@360 s1) refilled clean
  (refill-*/ runs, selftest 4/4 each, 0 rows) — every one of the 36 pages
  measured GREEN.

## The fixes (six, layout-only, no shrink, no hide)

1. desktop s1 l1 label: normal offset 20 → 32 (the em box grazed its own DimLine
   run + the db end tick + (en) the joint-1 badge digit box).
2. desktop s1 «link» callout: targets LINK 2's midpoint now (the lane line used to
   pass through the joint-2 badge digit box).
3. desktop s3 angles-in leader: tip (448,300) → (430,290) — the old tip sat on the
   joint-1 badge digit's em-box corner; the arrowhead moved with it.
4. phone s3 angles-in leader: tip (169.29,230.21) → (158,216.5) — the FL17-r2 tip
   cleared the disc rim but not the rendered digit em box (35.7 px worst-case from
   the section-N derived badge centre, >= 16 kept; rb-kinematics.test.mjs N GREEN).
5. kit Triad axis letters (s4, BOTH canvases): x +10 → +20 (off the pedestal's
   top-right corner), y −9 → −16 (off the y arm's own top).
6. phone s5 R label: y base.y+32 → base.y+80 — at +32 the box crossed the glyph's
   ground line + 2 hatch strokes (the corridor between hatching and dim run is
   narrower than the em box); the label now rides below the dimension run.

## AFTER frames — literal reads (36/36)

- s1 @1440 ar+en: «l1 = ٠.٤٢ م»/«l1 = 0.42 m» clear up-left of the link, the dim
  run + db tick + badge «١/1» all clear of the label box; the «link/الوصلة» callout
  lane passes ABOVE badge «٢/2» and targets link 2 — no touch. Gripper/joint/base
  callouts unchanged, clean.
- s2 @1440 ar+en: DOF chip + counter + arcs + deg labels — clean (no census rows;
  unchanged).
- s3 @1440 ar+en: the «angles go in/الزوايا تدخل» leader stops ~20 px short of the
  badge digit — clear air; θ panel, trajectory, tool-position card clean.
- s4 @1440 ar+en: Triad «y» above its arm with air, «x» right of the pedestal
  corner — clear; the base triad, chain arcs, ledger, tool frame clean.
- s5 @1440 ar+en: the dome, sway arm, workspace chip, inside/beyond lines, and the
  R dimension (line + ticks + label above it) all clear — the R dimension VISIBLE
  on desktop.
- s6 @1440 ar+en: the 6-DOF silhouette, pair chips, DOF counter — clean.
- s1..s6 @390 ar+en: badges ١٢٣/1 2 3 clear; the s3 leader stops short of badge ١/1;
  s4 «y»/«x» clear of the arm + pedestal; the 3-line hints (s1/s2/s4/s6) show
  visible air at the final 52/76/100 pitch (the AR 360 self-overlap row retired;
  the hint-air laws' 40..100 band kept).
- s1..s6 @360 ar+en: same classes clean; the AR s4 3-line hint rows have clear air
  (the 162×2 px self-overlap gone).

## DISCLOSED (the cross-lane finding this round surfaces)

- The phone pages render the 390×680 mobile svg inside the chrome's 240-tall
  `.dw-stage-frame` (camera-stage.tsx, overflow-hidden): 353 px of the svg's lower
  half is CLIPPED — on the phone the MStep* Panel layer (fk metre card, DOF panel,
  chain ledger, reach legend) and the s5 R dimension (ground line, hatching, dim
  run, label) sit inside the clipped zone and are NOT learner-visible. The pre-fix
  census rows for s5 phone were crossings of that clipped ink (the probe measures
  layout rects, occlusion/clip truth apart). The fixes above are real at the layout
  level (they hold when the band is restored), the detector is GREEN, but the
  phone s5 R dimension remains invisible until the composition is re-authored to
  the compact band. Fleet check on this tip: rb-kinematics AND rb-safety are the
  two 390×680 holdouts (clipPx 353 each); rb-ros is re-authored at 390×228; the
  other rb concepts render 960×540 svgs that fit (svgOver −49). The band-fit law's
  corpus (fl65-stage-band) covers networking + rb-slam only — rb-kinematics/rb-safety
  were never in it. ROUTED TO THE DIRECTOR: the compact-band re-author for
  rb-kinematics + rb-safety (the w0b rb-ros pattern) belongs to a dedicated order;
  camera-stage.tsx itself is the chrome owner's file.
