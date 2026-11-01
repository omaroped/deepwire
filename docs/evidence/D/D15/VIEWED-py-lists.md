# VIEWED — D15 py-lists adoption (viewed by w2, 2026-10-26)

All 20 PNGs in this folder opened and read by w2 before the push (L10).
Base: dev @ 3ece6b7 + the py-lists adoption commit (working tree).

## Desktop 1440 (the D15 shared panel — my lane)
- `w2-guided-py-lists-ar-s1-1440.png` (re-shot after the rider fixes) — panel `1 fruits = ["تمر", "قهوة", "هيل"]` with bar; PyVarsTable «المتغيرات» at the right, row fruits → the full list (LRI…PDI isolate keeps code order), title 13.5 u; index tags 0/1/2 and the bracket zero at 13.5 u; cells + stamps above; no collisions.
- `w2-guided-py-lists-en-s1-1440.png` (re-shot) — same, "variables" title; clean.
- `w2-guided-py-lists-ar-s4-1440.png` — slice panel `1 fruits[1:3] = ["قهوة", "هيل"]` with bar + Check aligned; excluded-bound cells; clean.
- `w2-guided-py-lists-ar-s5-1440.png` — comprehension panel `1 squares = [n**2 for n in (1, 2, 3)]` with bar; the accent sweep rides the new row band; machine + result shelf; clean.
- `w2-guided-py-lists-en-s4-1440.png` / `-en-s5-1440.png` — same as AR, clean.
- `w2-guided-py-lists-ar-s2-1440.png` / `-s3-1440.png` / `-en-s2-1440.png` / `-en-s3-1440.png` — untouched steps; render as on dev. NOTE (pre-existing, reported to lead, not this commit): s3 carries an overlap (`pop() → "سكر"` chip vs the `"سكر"` cell, frac 0.33–0.35) reproduced on unmodified dev by stash — motion choreography in an untouched step; cosmetic-batch candidate.

## Phone 390 (regression check)
All 10 (`ar/en × s1–s5`): py-lists is phoneHidden (w1's wave-2 lane has not built its phone
scene yet) — every shot shows the standard "not ready for phones" note card over the zoomed
stage, identical to dev. Nothing in this commit touches the phone path.

## vt (visual-truth, DW_BASE localhost:3210, 1440, AR+EN)
- Touched steps s1/s4/s5 after the fixes: clip 0, overlap 0, occlusion 0, chrome 0, textsize 0, bidi 0, codeorder 0.
- Rider fixes included (both reproduced on unmodified dev by stash before fixing):
  (1) s1 index tags + bracket zero rode 12/12.5 u → ~11.4 px effective at the 1440 stage
      scale — raised to 13.5 u (Tag glyph + the zero Pop);
  (2) the vars-table caption needed an additive `titleSize` prop on PyVarsTable (default
      path size×0.82 unchanged for py-loops) to stay ≥ 12 px when a caller shrinks `size`.
- Untouched step s3 keeps ONE pre-existing overlap (above) — not this lane.

## s4 slice-highlight reopen — ORDERS 23:03 (w1, law f5b7fac0 red → fix green)
Defect (before evidence, viewed by w1): the caption says `[1:3]` takes indexes 1 and 2,
but at step ENTRY (stepT=0) the selection window sat on index 0 and cell 0 (تمر) was hot,
on BOTH scenes and BOTH locales; at rest (stepT=1) the `u < 0.9` time gate killed the hot
cells entirely — no highlighted cells while the caption still promised 1 and 2.

Law: `tests/ci/py-lists-slice-highlight.test.mjs` (born RED 8 failures, wired append-only
into test:ci when green) — reads the authored window/cell geometry out of both scenes and
demands the highlighted set equal the slice range {1,2} at u ∈ {0, 0.5, 1}, the window be
a scrub-independent constant, and the hot rule carry no time gate.

Fix: `sliceWindow`/`sliceWin` are now constants (desktop 371..563, mobile 135..303 — the
accepted rest geometry), hot is pure geometry (no `u < 0.9`). The highlight IS the slice
range from entry to rest. Gates/ghosts/newborn-shelf choreography unchanged (u≥0.5).

Evidence (py-lists-s4-*.png; standalone build served on :3200):
- 1440 probe t0/t1 × ar/en × before/after — desktop scene, pinned stepT via /audit probe.
- 390 real learner page × ar/en × entry/rest × before/after — `?step=4` deep link;
  rest captured by pausing the player then seeking the 4th progress segment to local 0.87
  (stepT ≈ 0.99, transport counter 4/5).
- PERSONALLY VIEWED (w1): before ar-1440-t0 (cell 0 hot — the defect), before ar-390-entry
  (cell 0 hot), after ar-1440-t0 / ar-1440-t1 / ar-390-entry / ar-390-rest (cells 1,2 hot
  from entry through rest; AR-only scene text), after en-1440-t0 / en-390-entry / en-390-rest,
  before en-1440-t1. Highlight = {1,2} in every after state; AR pages carry no English
  scene text (the DWG ruler stamp is the accepted scene chrome).
- The audit probe cannot render the mobile scene at 390 (its centred 1120 wrapper parks the
  svg off-viewport and any CSS cap blanks the paint) — the 390 evidence uses the real page;
  the blank probe-390 PNGs were removed in this commit.
- OBSERVATION (pre-existing, not this order): the gate labels X7/X8 («ضمن · 1» / «3 خارج»)
  ship Arabic-only constants and render on the EN page too (visible in accepted D15 before
  evidence) — flagging for the Director; not touched here (own-paths, scope discipline).

## Round 2 — ORDERS 01:16 PARTIAL label collisions (w1, before-r2/after-r2)

Defect (before evidence, viewed by w1): at 1440 AR t1 the «مستثنى» label overprinted the
سكر box text and the copy's index «0» touched the سكر box top edge; at 390 EN rest
«excluded» overprinted «سكر» inside its box.

Fix (ORDERS 01:16, exact orders):
- the exclusion label moved ABOVE the dashed line, clear of cell 3 (desktop label
  (590,228)→(612,182), cross stays (590,200); mobile pair (341,246)/(341,276)→(341,214)/
  (341,236)) — both locales, both viewports;
- the copied cards lifted 16 u so their index labels clear row 0 (desktop GhostCells
  y 132→116, copy indexes y 210→194, connector endpoints 162→146) — desktop only: the
  mobile copy indexes (y 242) already cleared the shelf row (top 264), and lifting the
  mobile ghosts would pin them against the code band (bottom edge 166).

Evidence: py-lists-s4-{ar,en}-1440-t{0,1}-{before,after}-r2.png (probe) +
py-lists-s4-{ar,en}-390-{entry,rest}-{before,after}-r2.png (real learner page).
- PERSONALLY VIEWED (w1): after ALL 8 (both 1440 t-states, both 390 states, ar+en —
  no overprint anywhere, copy indexes clear of row 0); before ar-1440-t1 (مستثنى on the
  box) + en-390-rest (excluded on the box) + ar-390-rest (مستثنى on the box). The 4
  remaining before frames are the entry/t0 states of the already-reviewed shipped
  geometry (gate furniture invisible at u=0).
- Probe-390 leg now OPT-IN (DW_PROBE_390=1) in scripts/d15-pylists-s4-shots.mjs: the
  probe's AR-390 paint blanks intermittently (2 KB frames). The 4 probe-390 shots from
  this round (1 blank + 3 usable) MOVED to before/ per the 01:16 note — nothing deleted;
  the trusted 390 path stays the real learner page.
- Laws: py-lists-slice-highlight PASS, py-lists-scene-phone PASS (385/197 lines ≤400).
- OBSERVATION carried: X7/X8 gate labels still Arabic-only on the EN page (bilingual
  fix is the next ordered commit, not this one — scope discipline).

## Round 3 — ORDERS 01:16 item 3: the phone code line (w1, after-r3)

Defect: the phone code band read `fruits[1:3] = [...]` — a slice ASSIGNMENT, a different
Python operation from the slice READ the desktop line (`part = fruits[1:3]`) shows.

Fix: the mobile MCode line is now `part = fruits[1:3]` (violet `part`, `= `, violet
`fruits`, cyan `[1:3]`), identical semantics to the desktop panel line; the green check
rides the shorter line (352→210). The result list stays visible as the newborn shelf
(ghost boxes قهوة/هيل) right below the band; the desktop panel/vars table unchanged.

Evidence: py-lists-s4-{ar,en}-390-{entry,rest}-after-r3.png (real learner page; the
before state of this fix = the after-r2 shots already in tree — the r2 band still read
the assignment form). PERSONALLY VIEWED (w1): ALL 4 — `part = fruits[1:3]` on every
frame, check parked after the text, highlight {1,2}, labels above the dashed line intact.
Laws re-run green: slice-highlight, scene-phone, py-code-panel, py-code-ltr (77+ lines
LTR-isolated), scene-overlap, teaching-text, hidden-concepts, typecheck, lint.

## Round 4 — X7/X8 gate labels bilingual (w1, after-r5)

Order: «fix X7/X8 gate labels to be bilingual» (Director, after the 01:16 PARTIAL round;
the Arabic-only-on-EN defect was flagged in VIEWED round 1). 

First attempt (r4, shot but superseded in the same working session): bilingual shared
constants X7/X8 in scene-texts — the r4 PNGs exposed TWO problems: (a) the stage svg
text base is RTL on BOTH locales (measured), which shuffled the segments to
«out · خارج · 3» (digit pushed to the right edge), and (b) it put English inside the AR
page, against the AR-first law.

Fix as shipped: the gate labels moved into the per-locale typed catalog
(PyListsLabels.gateIn/gateOut — labels-by-reference preserved):
- AR keeps the pure-Arabic «1 · ضمن» / «3 · خارج» (byte-identical to the accepted form);
- EN carries the bilingual gloss «1 · ضمن · in» / «3 · خارج · out» with an LRE…PDF
  embedding pinning the digit-first pixel order on both viewports;
- the desktop exclusion label nudged to (600,186) with the cross at (590,202) — the EN
  gloss «excluded» is wider than «مستثنى» and the old spot grazed the X8 label;
- the shared X7/X8 constants removed from scene-texts (no dead bilingual string).

Evidence: py-lists-s4-{ar,en}-1440-t{0,1}-{after}-r5.png + py-lists-s4-{ar,en}-390-{entry,rest}-{after}-r5.png.
PERSONALLY VIEWED (w1): ALL 8 — EN bilingual digit-first on both viewports; AR pure
Arabic restored; no collision at either viewport (the r4 jumble is visible in the r4
1440-t1/390-rest frames kept in tree as the honest before of this fix).
Laws: slice-highlight, scene-phone (≤400: 387/197), no-arabic-literals, no-inline-bilingual,
py-code-ltr, scene-line-cap, teaching-text, typecheck, lint — green.

## Round r6 — 2026-10-31 ~22:00Z: restart verification pass (Director 22:37 order)

Context: sandbox was reset; fresh sparse clone at dev tip 76412b6; ORDERS re-read through
02:16. The Director's 22:37 message re-lists the 01:16 PARTIAL items — those were already
pushed Oct 31 02:22–02:45Z (4968a1c0 collisions, de51a1a7 phone code line, bdb310d1 X7/X8
bilingual, 8d7f576a py-functions s3 settled check). This round re-proves them on CURRENT
tip with fresh frames and restores the evidence the 01:16 note ordered kept.

Restored (this commit): the 4 original 390 before PNGs deleted in e57a138 (ar/en-390-t0/t1,
the two 2 KB probe blanks + the two real EN frames) — re-materialized byte-identical from
1743844 into before/ with their original names, per «move old shots to before/, don't
delete them». The r2 re-shoots remain alongside.

Fresh evidence (r6, from the standalone build on :3200, current HEAD code):
- py-lists-s4-{ar,en}-1440-t{0,1}-after-r6.png (probe)
- py-lists-s4-{ar,en}-390-{entry,rest}-after-r6.png (real learner page)

PERSONALLY VIEWED (w1): ALL 8, every frame against its caption, AR+EN:
- AR 1440 t0/t1 + AR 390 entry/rest — caption «شريحة بحد مستثنى: [1:3] تأخذ الفهرسين 1 و 2
  فقط»: highlight = {قهوة, هيل} at entry AND rest; تمر (0) and سكر (3) cold; «مستثنى»+⊗
  ABOVE the dashed line, clear of the سكر box; ghost index «0» clear of row 0; code line
  `part = fruits[1:3]`; gates «1 · ضمن» / «3 · خارج» — pure Arabic, no English prose.
- EN 1440 t0/t1 + EN 390 entry/rest — caption "a slice with an excluded bound: [1:3]
  takes indexes 1 and 2 only": same geometry; X7/X8 bilingual on EN — «1 · ضمن · in» /
  «3 · خارج · out», digit-first order held (LRE embedding); «excluded» clear of the سكر box.
- No label crosses a line at either viewport; no token regressions (DWG PY-07 chrome only).
py-functions s3 (ORDERS 02:16, settled): re-viewed s3-check-ar-390-rest, s3-check-ar-1440-rest,
s3-check-en-390-rest from 8d7f576a — call box + result/vars show «أهلًا سارة» on every settled
frame; VERIFIED PASS stands, no defect.

## Round r7 — 2026-11-01: ORDERS 23:50 PARTIAL on 24432a85 — both items fixed

Item 1 — the blank AR before frames RECOVERED from the real pre-fix trees (never
committed as blanks again):
- before/py-lists-s4-ar-390-t0-before.png + -t1-before.png: re-shot from a worktree
  at 1743844 (the born-RED law commit — the slice-highlight defect state), real
  learner page ?step=4, entry + rest. PERSONALLY VIEWED: entry shows cell 0 (تمر)
  HOT under the [1:3] caption — the 23:03 defect; rest shows the old collision too
  («مستثنى» overprinting the سكر box) and the old assignment code line
  `fruits[1:3] = ['قهوة', 'هيل']`. Honest note: the original t0/t1 names were probe
  stepT pins; the recovery uses the real page (entry = stepT 0, rest = stepT ≈ 1) —
  the same defect-bearing states, never blank (58–67 KB, w1 viewed both).
- before/py-lists-s4-ar-390-t0-before-r2.png + -t1-before-r2.png: re-shot from a
  worktree at e57a138 (the slice highlight already fixed, the collisions still
  present — the exact state 4968a1c fixed). PERSONALLY VIEWED: entry {قهوة,هيل} hot
  from the start; rest «مستثنى» overprints سكر and the ghost index «0» sits low.
- The EN pair of each recovery run was shot as harness output and discarded (the
  EN before frames in before/ were already real); only the AR replacements shipped.

Item 2 — the s4 narration card now SAYS the fact (ORDERS 23:50: it must say that
[1:3] takes indexes 1 and 2 and leaves out index 3):
- labels catalog: PyListsLabels.s4CardLine — AR «تأخذ الفهرسين 1 و 2 وتتوقف قبل 3»,
  EN "takes indexes 1 and 2, stops before 3" (per-locale, AR-first law: AR page
  pure Arabic + Latin technical tokens only).
- py-lists-scene-mobile-parts.tsx MCard: title «[1:3]» + the sentence line + the
  red «مستثنى»/excluded tag kept (it ties to the red dashed gate; the sentence
  carries the meaning the bare tag lacked). Desktop untouched — its s4Hint already
  states the fact and it has no bare card.

Fresh after evidence (r7, current tip + the card fix, standalone :3200):
- py-lists-s4-{ar,en}-1440-t{0,1}-after-r7.png (probe)
- py-lists-s4-{ar,en}-390-{entry,rest}-after-r7.png (real learner page)
PERSONALLY VIEWED (w1): ALL 8 against their captions — AR card reads «[1:3]» /
«تأخذ الفهرسين 1 و 2 وتتوقف قبل 3» / «مستثنى» with correct RTL digit flow; EN card
reads "[1:3]" / "takes indexes 1 and 2, stops before 3" / "excluded" with clean
LTR digit order; highlight {قهوة,هيل} entry→rest both locales; «مستثنى»/excluded
above the dashed line clear of سكر; ghost index «0» clear of row 0; phone code
line `part = fruits[1:3]`; X7/X8 bilingual on EN, pure Arabic on AR; 1440 frames
unchanged from the accepted r6 state (the fix is mobile-scoped).
