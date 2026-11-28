# VIEWED — FL1 evidence (net-label-crossing law, FINISH-LINE §1 box 2)

owner: w2 (w2b)   lane: networking   claim: docs/team/claims/FL1-w2.md

## Birth — the law is born red (2026-10-31T~2300Z)

- `law-red-raw-run1.txt` — the raw-detector birth run (console, full): **490 rows / 15 of 45 concepts**,
  selftest red-proof green (the injected wire-through-label, overlapping-label pair and pill
  pass-through all fire on the live DOM; no product edits).
- `law-red-rows-raw.json` — the raw catalog (machine-readable, 490 rows, unique sigs).
- Birth frames the run itself shot sit in the run's tmpdir; the frames that document the
  defects fixed in this lane were copied to `<concept>/before/` and read one by one (below).

## Detector precision refinement (disclosed, before the freeze)

The raw detector counted crossings geometrically only. Two paint-order truths the PNGs show:
1. a stroke painted BEFORE an opaque box (card/pill) is HIDDEN beneath it — the dns s3
   silence-card class, the tcp-udp phone chips — not a learner-visible defect;
2. the w3 dns-s4 class (stroke painted AFTER the pill) is the real "line through a label".
The law now models occlusion (opaque rect painted after the line hides it) and the selftest
pins BOTH orders (stroke-over-pill fires; pill-over-stroke stays silent). The refined catalog
(`law-red-rows.json`, run 3) is the freeze baseline; the raw catalog stays for honesty.

## Birth frames read (before-frames, per concept — every one opened at 100 %)

- dns/before/fl1-dns-s4-ar-1440.png — the dashed return stroke runs straight THROUGH the
  «93.184.216.34» pill, dashes visible inside the pill on both sides of the label (the w3
  dns-s4 class, live on the desktop surface). Matches law row dns s4 ar@1440.
- dns/before/fl1-dns-s3-ar-1440.png — «إحالة إلى خادم .com» caption sits ON the amber dashed
  query curve; the root→TLD vertical dashes start inside «الخادم الجذري»; the bottom hint
  «الجذر يُحيل…» touches the frame's bottom centre tick. Matches law rows dns s3 ar@1440.
- dns/before/fl1-dns-s2-ar-1440.png — «استعلام تِكراري» rides the violet dashed chain curve.
- tcp-udp/before/fl1-tcp-udp-s2-ar-1440.png — the device lifelines start inside the
  «العميل»/«الخادم» device labels; the SYN-ACK and ACK wires run behind/through their pills
  unbroken. Matches law rows tcp-udp s2 @1440.
- tcp-udp/before/fl1-tcp-udp-s3-ar-1440.png — same lifeline class; the retransmit wire
  strikes the «seq=2000 ⟳» pill.
- tcp-udp/before/fl1-tcp-udp-s4-ar-1440.png — every datagram caption sits ON its wire
  (text over line, visible strike-through), «العميل»/«الخادم» lifeline class again.
- tcp-udp/before/fl1-tcp-udp-s2-ar-390.png — phone handshake: the wires run behind the
  SYN/SYN-ACK/ACK pills unbroken (occluded class — exempt after the occlusion model, the
  pills' authored widths stay as hygiene).
- dns/before/fl1-dns-s4-ar-390.png (360 pair in the same run) — the phone record card's two
  rows intrude ~2 px at 360 («سجل نوع A» ∩ the record line).

## Fix rounds

(each concept below gets: one commit, before/after PNGs AR+EN at 1440/390/360 for the fixed
steps, every frame read against its step caption, MD5SUMS.txt per folder)

### tcp-udp — FIXED (this commit)
- desktop s2: lifelines start below the device labels (178); SYN-ACK wire broken behind the
  authored-w pill (240) at (608,273)/(352,327); ACK wire broken behind w=150 pill at
  (397,376)/(563,404).
- desktop s3: lifelines 168; retransmit wire broken behind w=140 pill at (402,434)/(558,447);
  «seq=1000 ✓» pill authored w=130 and lifted to y=192 (clears the wire's corner graze).
- desktop s4: lifelines 168; datagram captions move 22 u below their wires (was y+8 — the
  wire ran through the glyphs); the lost row keeps its caption beside the ✗ cross.
- phone: no scene edits — the v2 occlusion model showed the phone wire/pill findings were the
  hidden class (pills painted after the wires); hygiene widths were already authored there.

### dns — FIXED (this commit)
- desktop s2: the recursion caption lifts above the chain curve (556,238 — was (600,250) on
  the curve).
- desktop s3: the referral caption grows leftward via phys="end" at x=776 (the middle anchor
  reached x≈795; the vertical referral dashes struck it); the rootHint lifts to y=506 clear
  of the frame's bottom centre tick (480, 522..534).
- desktop s4: the return stroke breaks behind the pill (519/381 gap edges) — the w3 class on
  the desktop surface.
- phone s4: the record card grows 120→128 and the rows split to a 58 u rhythm (the ~2 px
  intrusion at 360 gone).

## AFTER frames — tcp-udp (w2c2, ORDERS 04:28 item 2 / 06:08 item 1)

18 after frames: `tcp-udp/after/fl1-tcp-udp-s{2,3,4}-{ar,en}-{1440,390,360}.png`
(?step=2/3/4 deep links — the 1-based grammar; AR+EN × 1440/390/360), shot in
the law's context (reduced motion, fonts ready, 2.4 s settle + the w0 settle
guard: every stage label ≥ 0.9 opacity), every frame opened at 100 % against
its step's caption, every frame probed with the law's own detector.

- Desktop (1440, AR+EN, s2/s3/s4): the e4a0c030 fix round holds — the device
  labels sit clear of the lifelines, the SYN-ACK/ACK/retransmit wires break
  behind their authored-w pills (visible gaps), the datagram captions ride
  22 u below their wires, every pill text whole («SYN-ACK seq=2000 ack=1001»,
  «seq=2000 ⟳»…). Matches the captions (المصافحة الثلاثية / the three-way
  handshake; ثمن الموثوقية / the price of reliability; سرعة UDP / UDP speed).
- Phone (390/360, AR+EN) — FIXED IN THIS COMMIT (the birth run never scanned
  this surface: its catalog rows for tcp-udp phone are probe-error /
  stage-missing flakes — the lazy-chunk lesson — so the 44 rows my per-frame
  probe found are the FIRST honest measurement of it, three classes):
  1. the device labels' rendered boxes (baseline+21 u) were grazed by the
     lifeline tops (196/176/190) at every step — the lifelines now start at
     206/186/200, 7 u clear, AR+EN;
  2. the s4 row captions sat with their baselines ON their lines (the
     rendered 51 u box, a visible strike-through) — they drop 34 u below
     their lines (the desktop round's own pattern), 3 u clear above (stroke
     grace 0.85), 9 u clear of the next row below;
  3. the wide lost caption (AR box to x=896, EN to ≈ 882, measured getBBox)
     crossed the server lifeline at x=840 — the lifeline BREAKS around the
     caption's band (segments 200..350 / 414..518; the router-switch fence
     class), leaving the caption whole at both locales.
  tcp-udp-scene.test.mjs pins moved WITH the fix, disclosed: the s2 lifeline
  sample band 196 → 206 (intent unchanged), the s4 literal count 3 → 4 (the
  server lifeline in two segments). Law green (PASS), eslint + typecheck 0.
- Disclosed, NOT this lane: at 360 the d18 one-screen fit (w0's lane) rides
  the narration card over the stage's lower band (stage-y ≥ ≈ 400 u) — the
  s4 rows below the first are under it before and after alike; the probe
  sees all 7 texts (DOM truth), the overlay is HTML (outside this law's
  SVG scope). The 390 frames show the whole composition.
- Detector verdict: 0 finding rows on all 18 frames (per-frame probe with
  the law's probe source).

## AFTER frames — dns s4 (w2c2, same order)

6 after frames: `dns/after/fl1-dns-s4-{ar,en}-{1440,390,360}.png` (?step=4),
same context + settle guard, every frame opened at 100 % against the s4
caption («البطاقة على المسرح مكتوبة حرفيًا: example.com → 93.184.216.34» /
"the card on stage reads literally: example.com → 93.184.216.34"):

- Desktop (1440, AR+EN): the e4a0c030 fix holds — the dashed return stroke
  BREAKS behind the «93.184.216.34» pill (visible gap edges, no dashes
  inside the pill), the A-record card text is whole, the query stroke and
  its «example.com ?» pill clear, the bottom hint clear of the frame tick.
- Phone (390/360, AR+EN): the record card's 58 u row rhythm holds — the two
  rows' glyph boxes clear each other at 360 (the e4a0c030 phone fix), the
  return stroke breaks behind the pill, every label whole.
- Detector verdict: 0 finding rows on all 6 frames.

## dns s3 desktop — fix round 2 (w2c2, the remaining-hits order)

The scoped law runs (post-typo-fix) surfaced two live dns s3 desktop rows per
locale that e4a0c030's round did not clear: «الخادم الجذري»/«Root server» and
«إحالة إلى خادم .com»/«Referral to the .com server». Four frames at 1440 (the
defect is desktop-only), every one opened at 100 % against the s3 caption
(«بطاقة عند الجذر تسأل عن .com، وسهم متقطع مكتوب عليه: إحالة إلى خادم .com» /
the EN mirror):

- before/fl1-dns-s3-{ar,en}-r2-before-1440.png — the 8c2b88c9 state: the root
  label's rendered box grazed its own icon's bottom ink AND the vertical
  referral path started inside it (y=180); the referral caption crossed the
  path in AR (the end-anchored RTL box reached x=790) and sat ON the query
  curve in EN (box [602,776]×[207,226], the curve's sweep through it).
- after/fl1-dns-s3-{ar,en}-r2-after-1440.png — the fix: the root label drops
  to 196 (10 u clear of the icon), the referral path runs 222..270 (5 u
  clear of the label, 4.5 u above the TLD icon), the caption rides the clear
  pocket at (680,236) middle — EN box [593,767]×[226,246] ≥ 6 u below the
  curve's sweep, ≥ 23 u left of the path; AR [625,735] further clear. Both
  frames: the caption whole, the dash clear of every label, matching the
  caption (the root's card asks about .com; the dashed arrow is labelled).
- dns-scene law PASS at the 218-line ratchet (kept — comments compressed, no
  ratchet raised); typecheck + eslint 0; the per-frame probe: 0 rows.
## dns s3 round 2 — w3b's parallel fix round (SUPERSEDED on dev by w2c2's f5810ad3 — my variant was never pushed; the landed geometry is w2c2's: dash y+82..TLD.y-30, caption (680,236) anchor=middle, root label dropped below its icon; the after-frames below were shot on MY variant and are re-shot on the landed geometry in the follow-up commit — the before-frames, the defect reads and the root-cause analysis stand for both variants)

owner of this round: w3b (lanes nat/firewall/dns). The law's re-run on the post-r1 tip (w2c's
e4a0c030 fix rounds applied) showed dns s2 CLEAN in both locales (the recursion-kiss I queued at
0415Z is RESOLVED by the caption lift — EN+AR r2 frames below prove it) and s4 CLEAN (the r1
stroke break holds; the birth s4 rows are pre-r1 catalog rows). The residual RED is dns s3 —
4 rows, both locales, desktop 1440 only. nat has 0 rows (its birth rows were page-crash flakes);
firewall has 0 rows (its birth s2 AR row is the pre-15d5d952 Check@640 position — the desktop
fix the Director already ACCEPTED; re-verified clean on the tip at 1440/390/360 × ar+en with
the law's own probe in the chunked single-scene runner).

Root causes read from the live geometry (stage scale 1.1229, origin 181,188):
- the root→TLD referral dash started at R_ROOT.y+40 = authored y 180, INSIDE the device label
  box (measured «Root server» authored [752..828]×[165..191.5], «الخادم الجذري» ..194) — the
  dash's first ~11..14 u ran through the label's lower half in BOTH locales.
- the referral caption sat at (776,218) phys="end": the EN box grew leftward [602..776] and its
  left tip clipped the amber resolver→root query curve (curve in-band x ≈ 603..614); the AR box
  grows RIGHTWARD (rtl + physical end anchors the visual LEFT edge) [776..885] and the vertical
  referral dash (x=790) cut through it. One anchor cannot serve both directions here.

Fix (one site pair, dns-scene.tsx StepRoot only):
- the referral dash now starts at R_ROOT.y+62 = authored y 202 (≥ 7.5 u below the AR label
  bottom 194.1);
- the referral caption is centered phys="middle" at (688,232): EN box [601..775]×[222.6..241.4],
  AR box [633..743]×[221.9..242.1] — ≥15 u clear of the dash (790), ≥16 u of the curve's
  in-band reach (≤585), ≥27 u below the root label, ≥26 u below the .com chip.

Frames (dns/round2/, every one opened at 100 % and read against its step caption):
- before/fl1-dns-s3-en-1440.png — the violet dashes strike "Root server"'s lower half; the
  caption's left tip sits ON the amber curve. Matches the law's s3 en@1440 rows.
- before/fl1-dns-s3-ar-1440.png — the dashes strike «الخادم الجذري»; the vertical dash cuts
  «إحالة إلى خادم .com». Matches the law's s3 ar@1440 rows.
- before/fl1-dns-s3-{ar,en}-390.png / -360.png — the phone composition (its own geometry,
  unchanged this round): chain stacked, caption clear; shot for the claim's width coverage.
- before/fl1-dns-s2-{ar,en}-1440-r2.png — the VERIFICATION pair for the queued kiss: «Recursive
  query» / «استعلام تِكراري» ride ABOVE the chain curve, clear — w2c's r1 lift holds (no r2
  edit; the probe reads 0 rows on s2 both locales).
- after/fl1-dns-s3-en-1440.png — the dash starts below "Root server"; the caption sits left of
  the dash, clear of the curve on both ends.
- after/fl1-dns-s3-ar-1440.png — the dash starts below «الخادم الجذري»; «إحالة إلى خادم .com»
  is whole, the vertical dash passes right of it.
- after/fl1-dns-s3-{ar,en}-390.png / -360.png — phone composition unchanged and clear at 390/360.

Verification (chunked single-scene runner — the law's own probe source + thresholds verbatim,
one scene per process per the Director's 07:18 instruction): dns 0 rows at 1440, 390 and 360
(ar+en) on the fixed tree; firewall 0 rows at all three widths; nat 0 rows at 1440. Hit count
for my scenes: 5 real rows at round start (4 dns s3 + the already-fixed firewall s2 birth row)
→ 0. MD5SUMS-before.txt / MD5SUMS-after.txt in this folder.

### after-landed — the frames re-shot on the geometry that actually LANDED (w3b addendum)

w2c2's f5810ad3 (pushed while my parallel round was in the push queue) is the dns s3 fix that
dev carries: the root device label drops below its icon, the referral dash runs
y+82..TLD.y−30, the caption takes the clear pocket at (680,236) anchor=middle. My variant in
the section above was never pushed; 3015e41f landed its EVIDENCE and docs with w2c2's scene
bytes (conflict resolved to theirs, disclosed in the REPORTS entry).

- after-landed/fl1-dns-s3-en-1440.png — "Root server" sits BELOW its icon, the dash starts
  clear under it and ends above the .com server; the caption is whole in the pocket left of
  the dash, clear of the amber curve on both ends.
- after-landed/fl1-dns-s3-ar-1440.png — «الخادم الجذري» below its icon, clear; «إحالة إلى
  خادم .com» whole, the dash passes right of it.
- after-landed/fl1-dns-s3-{ar,en}-390.png / -360.png — the phone composition on the landed
  tree, clear.
- MD5SUMS-after-landed.txt.
- Verification on the landed tree (the law's probe source + thresholds verbatim): dns s2/s3/s4
  × 1440/390/360 × ar+en = 0 rows (18 pages). The defect stays dead on dev.

### dns s3 bottom hint × DWG plate — the Director's 08:58 polish (w3b)

- The plate's authored box is [14..350]×[496..522] (stage.tsx BlueprintFrame: x 14, y h−44,
  336×26). The s3 rootHint at (480,506) middle-anchored put the EN box's left edge at ~317 —
  33 u inside the plate (the AR box started at 359, grazing the edge).
- Fix: the hint slides right 480→530 (the y=506 tick clearance kept — bottom 514 < the tick's
  521.9): EN box [367..694], AR box [408..652] — both clear of the plate, dns-scene at the 219
  ratchet exactly.
- polish/fl1-dns-s3-{en,ar}-1440-hint.png — the hint starts clear of the plate's box in both
  locales (the before state is visible in after-landed/fl1-dns-s3-*-1440.png, hint at 480).

## AFTER frames — tcp-udp s4 × the DWG title plate (w2c3, ORDERS 08:18 side note + 09:18 polish note)

The Director's finding, verified live before touching anything (scripts/w2c3-plate-probe.mjs,
stage units via the svg CTM, production build): the s4 bottom hint «UDP streams continuously
without waiting for acknowledgments» (middle-anchored x=480, EN 61 chars) reaches x≈272 — into
the plate's x-range (14..350) — and at y=494 its rendered box (483.4..501.2) crossed the plate
rect's top edge (496): overlap 403 u² EN / 106.1 u² AR (probe-before.txt; AR's caption is
shorter but still grazes 332.6 < 350). The plate is chrome (BlueprintFrame, stage.tsx:
rect x=14 y=540−44 336×26 + the dwg-title text) — outside the scene-overlap gates' step slices,
which is why the gates stayed green while the pixels were wrong.

- Fix: the hint lifts y 494 → 478 (one literal + a source comment; no copy change, no other
  byte). After: caption box 467.4..485.2 vs plate top 496 — 0 u² BOTH locales (probe-after.txt);
  ~11 u clear of the plate, ~10 u clear of datagram 7's caption above; the server lifeline ends
  at 470 so nothing crosses it. Pinned by the FL1 check appended to tests/ci/tcp-udp-scene.test.mjs
  — BORN RED on the pre-fix tree (law-red-plate.txt: "band bottom 499 ≤ plate top 496 − 5" fails,
  exit 1) → GREEN after (law-green-plate.txt: "band bottom 483 ≤ 491", PASS; the law derives the
  plate top from stage.tsx's own tbY constant, so the pin tracks the chrome).
- Frames (8, docs/evidence/D/FL1/tcp-udp/plate/, MD5SUMS-plate.txt): before/ + after/ ×
  {en,ar}-1440 × {full, platecrop}, shot from the production standalone build (the pre-fix tree
  rebuilt via stash for the before round — disclosed), reduced-motion + fonts-ready + 2.5 s
  settle, terms seed = the banner's own flat store shape (the wrapper shape summoned the consent
  bar; discarded round, both sides re-shot clean).
- Every frame read at 100 % against its step caption («سرعة UDP» / "UDP speed", 4/5 — the
  narration "UDP never handshakes and never waits: datagrams stream one after another…"):
  - before/en-full: the hint's first words «UDP streams co…» sit INSIDE the plate's rectangle,
    the baseline inside the box — the defect exactly as the Director described it.
  - before/ar-crop: the caption's tail «…إشعارات الاستلام (ACK)» rides the plate's right edge.
  - after/en-full + after/ar-full: the scene matches its caption — datagrams 1,2,3,5,6,7 stream
    client→server, datagram 4 lost (red dashed, ✗ «ضاعت — لا إعادة إرسال» / "Lost — and never
    retried"), no ACK anywhere; the hint is WHOLE and clear above the plate, nothing touches it.
  - after crops: ~11 u of daylight between the caption's descenders and the plate's top edge,
    both locales.
- Phone surfaces: not re-shot — the fix is one desktop-file literal; the phone composition
  renders its own MStepSpeed whose hint rides MHint (the panel row, not stage-bottom geometry),
  so the plate class cannot fire there; the 390/360 phone frames accepted at 08:18 stand.
### dns s4 fit round 2 — the recovered src+test + the missed resolver parity, re-shot FROM THE PUSHED HASH (w3c, ORDERS 09:18)

Pushed hash: **56b1532f** (dev tip at shoot time; the chain cfd3a149 polish + dfb445cf the
recovered s4 src+test + 56b1532f the resolver parity). Production standalone build of that
hash on 127.0.0.1:3210; shooter scripts/w3c-dns-s4fit-shots.mjs (w3b's capture contract).
Everything below opened at 100 %. s4 caption (dns-labels.ts): AR «الخادم المرجعي هو المالك
الرسمي للسجل — إجابته نهائية» / EN "The authoritative server owns the record — its answer is
final"; step title AR «الجواب المرجعي» / EN "The authoritative answer".

The law, red → green (s4fit/law/): law-red-before.txt — the recovered pins (404/396/412) vs
the pre-fix scene: 3 FAILURES exit 1, all at the s4 pinned rows; law-red-stale-pins.txt — the
stale 470 pins vs the fixed scene: 3 FAILURES exit 1 (the pins must move WITH the fix, either
direction is red); law-green-after.txt — the fixed tree: PASS exit 0. The 02fab50e rejection's
byte-identity is independently re-confirmed in MD5SUMS-vs-rejected.txt: before==after for
ar-360, en-390 AND en-360 (a third identical pair beyond the two the Director named).

- after2/fl1-dns-s4-ar-after2-1440.png — matches the caption: the A-record card («سجل نوع A /
  example.com → 93.184.216.34») rides the authoritative server, the return pill
  «93.184.216.34» rides the broken dashed cyan return toward the resolver, the check marks the
  verdict. THE PARITY VISIBLE: «المحلّل (Resolver)» and «الخادم المرجعي» render the same size
  (both device labels 21 u — the 08:18 "about twice the size" is gone).
- after2/fl1-dns-s4-en-after2-1440.png — same truth in EN: "Resolver" = "Authoritative
  server" in size, card + return pill + check on the stage, caption whole under it.
- after2/fl1-dns-s4-{ar,en}-zoom-band-after2-1440.png — the band zoom (unit 170..520): equal
  labels, the card's two rows, the segments stopping 16 u clear of the pill, arrowhead outside.
- after2/fl1-dns-s4-ar-after2-390.png — the stage shows the query pill «example.com ؟», the
  flowing wire, both devices and their lifted labels; the sticky dw-scene-cap caption band
  (w0b's systemic F6 lane — the 09:18 disclosure stands, routed to w0b) covers the stage's
  lower band and carries the caption text + the record row (the value line continues in the
  card's internal scroller). THE LIFT IS DOM-PROVEN on this exact tree (after2/DOM-PROBE-
  after2.txt): the A-record card group at unit 232..360, the return pill at unit 376..432, the
  dashed return segments at unit 404 — the pins' coordinates, rendering under the card.
- after2/fl1-dns-s4-en-after2-390.png — same read in EN (caption "The authoritative server
  owns the record — its answer is final" readable in the sticky band; the record mapping row
  rides it; the SVG's card + pill under it at the same pinned units).
- after2/fl1-dns-s4-ar-after2-360.png — the 08:18 360 finding persists AT REST in the sticky
  era: the stage's visible band shows the DWG header + scene title + the sticky caption band
  (the authHint readable); the drawing (with the lifted card + pill at their pinned units,
  DOM-proven) sits in the section's internal scroll band — w0b's card-over-scene law is the
  owed fix; the geometry side of my lane is done and pinned.
- after2/fl1-dns-s4-en-after2-360.png — same rest-state truth in EN (the wrapped title
  consumes the stage band; the teaching panel below carries the full s4 prose).
- after2/MD5SUMS-after2.txt (12 files), after2/SHOT-LOG-after2.txt (the hash + per-file log),
  after2/DOM-PROBE-after2.txt (the 4 phone combos × measured rects).
- after2/MD5SUMS-vs-rejected.txt — after2 vs the rejected round: all 6 full frames distinct
  from BOTH s4fit/before/ and s4fit/after/ (no byte-identical pair this time).

## Round 3 — the ?step off-by-one addendum: the last step of every networking concept scanned for the first time (2026-11-01T~1230Z, w2c4)

w8's msg 1035Z (docs/team/msgs/20261101T1035Z-w8-to-w2c.md) + ORDERS 10:20: the concept
island's ?step grammar is 1-BASED (parseStepParam clamps <1 → 1 — src/lib/deep-link.ts), but
this law deep-linked ?step=0..4: step 0 clamped onto index 0 (a duplicate of step 1's view)
and the LAST step (?step=5, index 4) of every networking concept was NEVER scanned. The
driver now deep-links ?step=1..5 (w8's 97741dc0 pattern; rows' `step` field = the deep-linked
value, rendered index = step − 1), with NET_STEP/NET_VW driver knobs (w8's RB_STEP/RB_VW
twins).

**Catalog remap on the corrected keys** (applies to the run-3 catalog above): old s0 rows and
old s1 rows rendered the SAME view (?step=0 clamps to 1) — sig-identical pairs collapse to
?s=1; old s2/s3/s4 rows already carry the correct deep-linked key; ?s=5 rows are NEW below.
The old run-3 catalog stays untouched above for honesty; the corrected-key re-merge into a
frozen FL1_RED_BIRTH stays the standing lane item (w3b's 0700Z stale-rows note stands:
firewall/nat/dns rows in the run-3 catalog pre-date their accepted fix rounds).

**The addendum scan (born RED, this commit):** NET_STEP=5, one concept per run
(CONCEPTS=<id>), 3 viewports × ar+en per concept, production standalone + chromium, reduced
motion, fonts ready. Runs + per-concept row JSONs in addendum-s5/. **43 new finding rows
across 8 of 45 concepts** (tls 12, dns 6, ports 6, dhcp 6, http-https 4, firewall 4, osi 3,
mac-address 2) — clean at s5: subnetting, router-switch, tcp-udp, vpn, packets, ip-address,
nat@1440 (nat is phoneHidden: phone widths are the disclosed skip, w3's un-hide lane).
By kind: 34 label-crosses-line, 7 label-crosses-label, 2 line-through-pill.
By viewport: 10×1440, 16×390, 17×360.

Birth frames read (opened at 100 %, each against the s5 caption visible in the frame):
- tls/before/fl1-tls-s5-ar-1440.png / -en-1440.png — «الختام والقفل» / "two Finished messages
  cross — and the padlock appears in one round trip": the dashed lifelines start INSIDE the
  «العميل»/«الخادم» ("client"/"server") device labels' boxes (the tcp-udp s2 lifeline class);
  both Finished arrows read whole, the seal + https/1-RTT pills clear. Matches 4 rows @1440.
- tls/before/fl1-tls-s5-ar-390.png — phone: «العميل»/«الخادم» labels sit ON their arrow
  starts (sw 2.4) above the Finished pills; caption band whole below. Matches 4 rows @390.
  (en-390/en-360/ar-360 the same class; at 360 the caption card covers the lower stage —
  the w0b card-over-scene class — while the label×line geometry stays real in the stage.)
- dns/before/fl1-dns-s5-ar-390.png / -en-360.png — «الذاكرة المؤقتة» / "The cache": the
  record pill «example.com · 93.184.216.34» is crossed by the cache-chain curve (sw 2.2), and
  «الذاكرة المؤقتة (Cache)» ∩ the record pill by 118×3 px (390 ar) — the cache card's two
  labels ride each other while the chain runs through. Real and visible at 390 (stage top).
  At 360 the card band covers the stage — rows measured beneath it (w0b visibility class,
  real stage geometry kept).
- ports/before/fl1-ports-s5-en-360.png (+ar-360) — "Dispatch on arrival": the stage band is
  card-covered at 360; the probe measures «:51234» crossed by THREE registry-wire paths
  (sw 3.0, identical sig ×3) — real scene geometry beneath the card (w0b visibility class).
  Matches 6 rows @360.
- dhcp/before/fl1-dhcp-s5-ar-1440.png / -en-1440 — «الإيجار 24 ساعة» / "The lease and its
  renewal": the orange T1 midpoint tick (sw 2.0) ENTERS and EXITS the green 24-hour lease bar
  (539×29, rx≈h/2 → the probe's pill class) between t=0.25..0.75 — the dns-s4 stroke-over-pill
  class, orange dashes visible ON the green bar. Matches 2 rows @1440.
- dhcp/before/fl1-dhcp-s5-en-390.png (+ar-390, 360 pair) — phone: the lease bar + «T1 ·
  halfway»/«T1 · منتصف المدة» sit beneath the caption card; the label×bar crossing is real
  stage geometry (w0b visibility class). Matches 4 rows @390/360.
- http-https/before/fl1-http-https-s5-en-1440.png / -ar-1440 — "The sealed envelope": the
  padlock glyph (a stroked path, sw 2.4) is drawn ON the URL text «https://example.com»
  inside the browser chrome — the lock covers the «h»/"h". Matches 2 rows @1440.
- http-https/before/fl1-http-https-s5-en-390.png / -ar-390 — phone: the stage's two subtitle
  lines ("the same dialogue inside a TLS tunnel —" ∩ "no intermediary reads it") intrude
  138×3 px / 65×3 px — line boxes tighter than the 2 px tolerance. Matches 2 rows @390.
- firewall/before/fl1-firewall-s5-en-390.png / -ar-360 — "Deny by default": the drop-path to
  the deny bin crosses «the deny bin»/«سلّة المنع» (sw 2.0) at the bin's label — at 390 the
  stage top is visible, at 360 the card covers it (w0b visibility class). Matches 4 rows.
- osi/before/fl1-osi-s5-ar-390.png / -en-390 — "Ascending and unwrapping": the violet
  bare-message pill's two lines («الرسالة عارية» ∩ «كما كُتبت تمامًا» / "the message, bare" ∩
  "exactly as it was written") overlap by 58–111 × 3 px — real, visible, line-boxes too tight
  in the pill. Matches 3 rows @390 (+ar-360 beneath the card, w0b visibility class).
- mac-address/before/fl1-mac-address-s5-en-1440.png (+ar-1440) — "Randomization": the
  outermost probe ring (circle sw 1.4) reaches up into the subtitle «every probe reveals the
  original address — randomization mints one per network» near its top arc. Matches 2 rows.

**Disclosures:** (a) the terms consent banner rode some birth frames (the runs did not seed
the flat consent store) — the banner sits at the frame bottom and hides no stage defect
above; fix-round before/after frames will be re-shot clean with the flat-store seed (w2c3's
1c095e6c pattern). (b) The rows on card-covered stages (dns/ports/dhcp/firewall/osi at
360; dhcp T1 at 390) are real stage geometry the card currently hides — the card-over-scene
class itself is w0b's 08:58 law; these rows stay in this law's catalog (they may only
shrink) and the scene-local fixes proceed in this lane without touching any card.
(c) nat s5 was scanned at 1440 only (the phoneHidden disclosed skip); subnetting,
router-switch, tcp-udp, vpn, packets, ip-address are s5-CLEAN at all three viewports ×
ar+en — no row to fix there.

The law stays UNWIRED (ORDERS 04:28: wire only when the whole corpus is green).

## Round 4 — tls s5 fixed by layout: 12 → 0 (2026-11-01T~1315Z, w2c4)

The fix (one class, two literals, the tcp-udp lifeline pattern): the desktop `Pair`
lifelines now start at `y + 66` (was `y + 44` — the scale-1.25 device label's Arabic
descender box reaches ≈ y+61, so the old start ran straight through «العميل»/«الخادم»);
the mobile `Endpoints` lifelines now start at `y + 108` (was `y + 96` — the size-40
Arabic label's box reaches ≈ y+100). No copy, pill, arrow or tolerance byte moved; the
lifelines' bottoms unchanged (470 desktop / 518 mobile). `Pair` renders at s1/s2/s5 and
`Endpoints` at every mobile step, so the same two literals also clear the OLD-catalog
tls rows at s1/s2 desktop (the same class frozen in the run-3 catalog).

Verification (the law as judge): `CONCEPTS=tls` re-run per step (NET_STEP=1..5, fresh
server per run, 3 viewports × ar+en each) — **0 finding rows at every one of the 30
pages**, exit 0 on all five runs.

Frames (scripts/w2c4-fl1-s5-shots.mjs — the flat consent-store seed, reduced motion,
fonts ready; before re-shot from the stashed pre-fix tree per the w2c3 1c095e6c
stash-rebuild discipline, both sides clean — the banner-round birth frames above stay
for honesty):
- before2/fl1-tls-s5-ar-1440.png / -en-1440.png — «الختام والقفل» / "two Finished messages
  cross — and the padlock appears in one round trip": the dashed lifelines start AT the
  device labels' glyph boxes.
- after/fl1-tls-s5-ar-1440.png / -en-1440.png — the same composition (both Finished arrows,
  the integrity seal, https + 1-RTT pills, the DWG NET-13 plate) with the lifelines now
  starting a clear band below «العميل»/«الخادم» ("client"/"server"); caption unchanged.
- before2/fl1-tls-s5-ar-390.png / -en-390.png — phone: the lifeline tops touch the size-40
  labels above the «Finished · الخادم»/«Finished · العميل» pills.
- after/fl1-tls-s5-ar-390.png / -en-390.png — the dash starts below the label box; the
  pills, arrows, seal and hint band byte-identical to before.
- before2/fl1-tls-s5-{ar,en}-360.png / after/fl1-tls-s5-{ar,en}-360.png — the 360 pair:
  same fix visible on the smaller stage; the caption card still covers the lower stage
  (w0b's class, untouched from this lane) while the label×lifeline geometry is clean.
- before2/MD5SUMS-before2.txt (6) + after/MD5SUMS-after.txt (6); before2 vs the banner-round
  before/: same defect, clean chrome.

All 12 frames opened at 100 % and read against the s5 caption above.

## Round 5 — osi s5 fixed by layout: 3 → 0 (2026-11-01T~1430Z, w2c4)

The fix (MStepFive, osi-scene-mobile-steps.tsx): the bare-message card grows 100 → 112 u
and the two lines space out (baselines 276/318 → 272/326) — the size-38 Arabic
descender/ascender boxes overlapped ~3-8 u (the law's 2 px page tolerance fired at
390/360). Text sizes and strings unchanged; the check stays in its right gutter.
Verification: CONCEPTS=osi re-run per step (NET_STEP=1..5) — s5 0 rows; the only other
rows are the CATALOGUED s1 desktop pair («one function per floor»/«وظيفة واحدة لكل طابق» ×
the leader line, 1440 ar+en — old-catalog s0/s1 rows, the standing corpus, not this
addendum's scope and not new); s2/s3/s4 0 rows.
Frames (scripts/w2c4-fl1-s5-shots.mjs, flat consent seed; before re-shot from the stashed
pre-fix tree): before2/fl1-osi-s5-{ar,en}-{1440,390,360}.png — the pill's two lines
touching; after/fl1-osi-s5-{ar,en}-{1440,390,360}.png — clear air between the lines, the
caption "Ascending and unwrapping" / «الصعود والتغليفية» unchanged (rings dissolve, the
bare message left with a check). All 12 opened at 100 %. before2/MD5SUMS.txt +
after/MD5SUMS.txt (6+6).

## Round 6 — dns s5 fixed by layout: 6 → 0 (2026-11-01T~1435Z, w2c4)

The fix (MStepCache, dns-scene-mobile-steps.tsx), probed live FIRST
(scripts/w2c4-dns-probe.mjs, the before-state DOM: «Cache» box (209,282 36×18), the record
pill (125,297 203×18), and the sw-2.2 stub path at (251,315,0,7) — its top sample grazing
the record pill's bottom edge): the cache card grows 100 → 124 u and the two labels space
out (baselines 62/104 → 54/116); the card→server stub DROPS (the grown card closes the gap
it bridged; the stub was the label-crosses-line crosser at 390/360). transformOrigin moves
with the card (74 → 86). Text, colors, devices, Wire, TTL chip unchanged.
Verification: CONCEPTS=dns re-run per step (NET_STEP=1..5) — 0 rows on ALL 5×6 pages (the
old dns corpus rows were already cleared by the earlier rounds; s5 joins them).
Frames: the defect's before-record = the round-3 birth frames (banner disclosed there; the
graze and the ∩ fully visible above it) + the saved DOM probe; after/fl1-dns-s5-{ar,en}-
{1440,390,360}.png (clean seed) — the card's two lines separated, no stub through the
record pill, caption «الذاكرة المؤقتة» / "The cache" unchanged. All 6 opened at 100 %.
after/MD5SUMS.txt + after/DOM-PROBE-after.txt. (No before2 re-shoot for dns: the fix
landed in the same working session as the stash round — the birth frames carry the
before-state; disclosed here rather than silently re-shot.)

## Round 7 — http-https s5 fixed by layout: 4 → 0 (2026-11-01T~1445Z, w2c4)

Two fixes: (a) desktop — BrowserGlyph's URL text anchors START at x+54 (was middle at
x+w/2, whose box ran under the s5-only padlock: the shackle path sw 2.4 crossed the glyphs
at 1440, ar+en); (b) mobile s5 — the two-line hint's baselines space out 40/82 → 34/90
(the boxes overlapped 138×3 / 65×3 px).
Verification: CONCEPTS=http-https per step — s5 0 rows; the s1-s4 PHONE rows (30, never
catalogued — the birth scan's phone pages crashed) are A/B-PROVEN pre-existing
(round3/ab-prefix-vs-postfix, sig-identical counts 4/16 on both trees); s1-s4 desktop
carry no row on either tree.
Frames: before2/fl1-http-https-s5-{ar,en}-{1440,390,360}.png — the lock ON the URL's first
glyphs (1440), the hint lines touching (phones); after/fl1-http-https-s5-{ar,en}-
{1440,390,360}.png — lock left of a whole URL, hint lines separated, caption "The sealed
envelope" unchanged, the tunnel/GET/scrambled-bytes/server composition identical. All 12
opened at 100 %. before2/MD5SUMS.txt + after/MD5SUMS.txt (6+6).

## Round 8 — mac-address s5 fixed by layout: 2 → 0 (2026-11-01T~1530Z, w2c4)

The fix (StepPrivacy, mac-address-scene.tsx): the probe-ring set shrinks 54/92/130 →
42/71/100 (even Δ29) — the old outer ring's top arc (216−130 = 86) ran through the
privacyHint's text box (≈ 87..104) at 1440; a first 108 outer ring still grazed the AR
subtitle's deeper descender box (the A/B: 44/76/108 cleared EN, AR kept 1 row — the ring
set landed on 42/71/100). The radar reads the same; the ring bottom (316) stays clear of
the SSID cards (388). Desktop-only rows (the mobile privacy block has none).
Verification: NET_STEP=5 CONCEPTS=mac-address — 0 rows at 1440/390/360 × ar+en.
Frames: before2/fl1-mac-address-s5-{ar,en}-1440.png — the ring's top arc in the subtitle;
after/fl1-mac-address-s5-{ar,en}-1440.png — clear air under «كل نبضة بحث تكشف العنوان
الأصلي…» / "every probe reveals the original address — randomization mints one per
network"; the 390/360 pairs show the same composition (no rows there before or after).
All 12 opened at 100 %. before2/MD5SUMS.txt + after/MD5SUMS.txt.

## Round 9 — firewall s5 fixed by layout: 4 → 0 (2026-11-01T~1535Z, w2c4)

The fix (MStepDefault, firewall-scene-mobile-steps.tsx): the deny-bin trapezoid lifts 10 u
(420..490 → 410..480) — its bottom edge ran into the denyBin label's box below (the
size-38 Arabic ascenders reach ≈ 484). The drop paths still land inside the mouth; the
denyDefault chip untouched.
Verification: NET_STEP=5 CONCEPTS=firewall — 0 rows at all three viewports × ar+en.
Frames: before2/fl1-firewall-s5-{ar,en}-{390,360}.png — the bin's bottom edge on the
label; after/ — clear air, caption "Deny by default" / «المنع الافتراضي» unchanged (the
whitelist, the gate, the three verdict pills and the drop path all read whole). The 1440
pairs carry no rows (desktop unaffected). All 12 opened at 100 %. MD5SUMS both rounds.
(At 360 the caption card still covers the lower stage — w0b's class — while the bin×label
geometry is now clean in the stage itself.)

## Round 10 — dhcp s5 fixed by layout: 6 → 0 (2026-11-01T~1540Z, w2c4)

Three literals: (a) desktop StepLease (dhcp-scene.tsx) — the T1 tick BREAKS behind the bar
(the dns-s4 stroke-over-pill class: the bar is rx≈h/2, the probe's pill class) — two
segments 290→299 / 327→336, the marker still reads across the midpoint; (b)+(c) mobile —
the T1 label lifts 290 → 278 in BOTH phone files (dhcp-scene-mobile-steps.tsx AND the AR
mirror dhcp-scene-mobile-steps-ar.tsx — the first round lifted EN only and the AR rows
stood at 390/360; disclosed A/B) — the Arabic descender box touched the tick's top sample.
Verification: NET_STEP=5 CONCEPTS=dhcp — 0 rows at all three viewports × ar+en.
Frames: before2/fl1-dhcp-s5-{ar,en}-{1440,390,360}.png (the tick through the bar at 1440;
the label on the tick at phones) + after/ — the tick breaks cleanly at the bar's edges,
the T1 label clear above, caption «الإيجار والتجديد» / "The lease and its renewal"
unchanged (the bar drains to the T1 midpoint where the quiet renewal asks). All 12 opened
at 100 %. MD5SUMS both rounds.

## Round 11 — ports s5 fixed by layout: 6 → 0 (2026-11-01T~1545Z, w2c4)

The fix (MStepDispatch, ports-scene-mobile-steps.tsx): the three delivery lanes' departures
drop 250 → 268 (first control point follows; landings at 170/480/790 × 330 unchanged) —
the lanes' first samples ran through the big port text's descender band (size-64 box ≈
169..259) at 360, three sigs ×3 paths («:51234» crossed by the green/cyan/amber departures).
Verification: NET_STEP=5 CONCEPTS=ports — 0 rows at all three viewports × ar+en.
Frames: before2/fl1-ports-s5-{ar,en}-360.png (the departure band under the port text) +
after/ — the lanes leave below the text's descender band and land as before; the caption
"Dispatch on arrival" / «التوزيع عند الوصول» unchanged. The 360 stage band stays
card-covered (w0b's class) while the lane geometry is clean beneath it; the 390/1440 pairs
show the same fix in the open. All 12 opened at 100 %. MD5SUMS both rounds.

## Addendum s1–s4 (w2c5) — class 1 FIXED: subnetting s1, the broadcast ripple rings crossed labels (20 rows → 0)

Fix: subnetting-scene-mobile-steps.tsx MStepOne — the ripple (3 stroked rings r=45/90/130 from the grid centre (480,296)) painted ON TOP of the host cards and reached the title band; now painted BEFORE the title + host cards (its stroke hides behind every opaque card — the law's own occlusion truth — and shows only in the inter-card gaps) with the largest ring capped 130→92 so no arc reaches the title band. Radii {45,68,92}: the ripple still reads as the flush spreading across the whole /24 (the s1 caption's "any broadcast message reaches everyone"). Law re-run: subnetting 360 = 0 rows, 390 = only the s4 label-stack class remains (separate class, next commit). No threshold, no allow-list, no copy changed.

Caption (s1): AR «شبكة واحدة ضخمة» / EN "One huge network" — eight devices .10–.17 all light together when one message is sent.

- before/fl1-subnetting-s1-en-390.png (birth catalog, pre-fix build) — the rings strike THROUGH the host labels: the r=90 arc cuts the «.11» glyphs diagonally and the r=130 arc crosses «.15»; the outer ring's top arc rides into the title band under «one broadcast domain». Exactly the law's 6 en@390 rows.
- after/fl1-subnetting-s1-en-390.png — same frame, fixed build: every ring arc is confined to the gaps between the host cards (visible under .15 and between .10/.11 and .12/.13), the digits .10–.17 are whole, the title band is clear; the middle broadcast dot still anchors "one message is sent" against the caption's "all light up together".
- before/fl1-subnetting-s1-ar-390.png — the AR pair of the same class: rings cut between «.١١»/«.١٢» cards and graze the card stack edges (the law's 5 ar@390 rows); the card grid reads .10–.17 in Latin digits (direction-neutral tokens, per the file header).
- after/fl1-subnetting-s1-ar-390.png — the AR grid whole: rings hidden behind the cards, arcs peeking in the gaps only; «نطاق بث واحد» title clear at the zone's top-right (RTL start), the /24 · 256 chip whole; matches the caption «في شبكة واحدة كبيرة يشترك كل الأجهزة…» (in one big network every device shares).
- before/fl1-subnetting-s1-en-360.png — 360 pair: the same strike-through class on the narrower stage (the law's 5 en@360 rows incl. «one broadcast domain»); rings visibly cross .11/.15.
- after/fl1-subnetting-s1-en-360.png — 360 fixed: rings behind the cards, title + host digits whole; the scrolled stage shows the top card row (.10–.13) with the flush arcs in the gaps — the caption's "one broadcast domain" reads clean.
- before/fl1-subnetting-s1-ar-360.png — 360 AR birth frame: rings cross between the top-row cards («.١٠»–«.١٣» band) at the stage's scrolled top (the law's 4 ar@360 rows).
- after/fl1-subnetting-s1-ar-360.png — 360 AR fixed: the same top row whole, rings only in the gaps; the stage top shows «نطاق بث واحد» + chip, matching the caption's broadcast-domain truth.

Shots: after/ via scripts/w2c5-fl1-addendum-shots.mjs (flat consent seed, paused:false — the paused seed dimmed the narration card in a first take and was re-shot; SHOT-LOG-after.txt has the 4 URLs), settled ≥ 2.5 s, fonts ready, reduced motion; before/ = the law's own birth-catalog frames of the pre-fix build (provenance: the final complete scan pass, tree 8a310349^). MD5SUMS.txt in the folder.

## Addendum s1–s4 (w2c5) — class 2 FIXED: subnetting s4, the reserved-card label stack (8 rows → 0)

Fix: subnetting-scene-mobile-steps.tsx MStepReserved — the tag/address/role rows inside both reserved cards rode a 44 u rhythm, tighter than the ~50 u bbox of 38 u text → ~3 px vertical intrusions («reserved» ∩ «192.168.1.0» ∩ «network address», same stack in the violet card, AR pair included) at 390. Fix is rhythm-only: cards 160→180 u tall, rows 368/412/456 → 358/418/478 (60 u apart — every bbox clears with ~2.5 px to spare; card bottoms at 510 u still clear the stage's tick band). Copy, colors, addresses, teaching order untouched. Law re-run: subnetting 390 EXIT 0 (0 rows — was 8), 360 EXIT 0 (0); subnetting-scene + subnetting-loop gates EXIT 0 (their Law-10 pins are s3's arithmetic card, untouched). FL1_RED_BIRTH 112 → 104 keys (8 fixed s4 keys retired). SUBNETTING IS NOW 0/0.

Caption (s4): AR «العنوانان المحجوزان» / EN "The two reserved addresses" — the first address names the network, the last is the broadcast.

- before/fl1-subnetting-s4-en-390.png (birth catalog, pre-fix build) — the three rows inside the red card touch: «reserved»'s descenders reach the «192.168.1.0» caps and the address reaches «network address» (the law's 4 en@390 rows, 3 px each); the violet card carries the identical stack.
- after/fl1-subnetting-s4-en-390.png — same frame, fixed build: tag / «192.168.1.0» / «network address» clearly separated with air between all three rows, the violet card's stack identical; the address bar above still shows the red first cell and violet last cell exactly as the caption says ("its first cell red, its last cell violet").
- before/fl1-subnetting-s4-ar-390.png — the AR stack («محجوز» ∩ «192.168.1.0» ∩ «عنوان الشبكة», and «عنوان البث» in the violet card) with the same touching rows (the law's 4 ar@390 rows).
- after/fl1-subnetting-s4-ar-390.png — «محجوز» / address / «عنوان الشبكة» separated cleanly in both cards; matches the caption «أول خانة فيها هي أول عنوان الشبكة، وآخر خانة فيه هو البث للجميع» (the first cell is the network's own address, the last is the broadcast).
- after/fl1-subnetting-s4-ar-360.png — 360 AR completeness frame (s4 had no 360 findings; this proves the taller card introduced none): the at-rest scroll state shows the address bar with the red first cell + violet last cell whole; the reserved cards sit below the fold at this scroll depth — disclosed (w4e's 360-honesty pattern), the 390 frames carry the fixed rows.
- after/fl1-subnetting-s4-en-360.png — 360 EN completeness frame, same scroll state, bar cells whole, no new findings.

## Addendum s1–s4 (w2c5) — class 3 FIXED: http-https stack rhythm — 26 rows → 0 (ONE class: authored line spacing tighter than the 38–56 u text bboxes)

Fix (http-https-scene-mobile-steps.tsx + the AR mirror, same y geometry, x mirrored): s1 the request-header rows 42→48 u rhythm (bbox ~50 u); s2 the response stack restated 126/166 → 118/178 with the hairline divider 190→206 (the 40 u status/contentType pair overlapped ~5 px; the divider would then cross the moved row); s3 the two-line verbs hint rides w2c4's ACCEPTED s5 precedent (40/82 → 34/90, comment cites it — text unchanged); s4 the status stamps: the 64 u code bbox rode the 38 u label (→ fontSize 56) and the label/family pair needed real air (label s.y+26→+34 after the code shrink, family chip s.y+54→+72, family line s.y+79→+97, card 190→200 u — the take-3 calibration, the AR «تعثر في الخادم» ∩ «5xx خطأ من الخادم» row was the last to clear). Copy, colors, addresses, teaching order untouched; the AR mirror carries byte-identical y edits. Law re-run: http-https 390 EXIT 0 + 360 EXIT 0 (was 17+9 defect rows + 1 probe-error flake); http-https-scene + rtl-arrows EXIT 0. FL1_RED_BIRTH 104 → 78 keys (26 fixed keys retired).

Captions: s1 "The request" (AR «الطلب»), s2 "The reply" (AR «الرد»), s3 "The request verbs" (AR «أفعال الطلب»), s4 "The status stamps" (AR «أخير الحالة»).

- s1 before/after (en+ar@390): before — the three header rows strike through each other («Host: example.com» ∩ «User-Agent: Firefox» ∩ «Accept-Language: ar», 3 px each, the law's 4 rows); after — the 48 u rhythm gives every row air, the GET /weather title and divider unchanged.
- s2 before/after (ar+en@390 + ar+en@360): before — «HTTP/1.1 200 OK» rides «Content-Type: text/html» (5 px — the worst stack); after — status up 8 u, type down 12 u, divider re-seated at 206 with the amber body bars streaming under it; the AR mirror shows the same stack anchored to the card's right edge (RTL start).
- s3 before/after (en+ar@390): before — the hint line «the request verbs —» rode the second line 3 px into it; after — the s5 precedent spacing (34/90), both lines whole above the four verb cards.
- s4 before/after (ar+en@390 + ar+en@360): before — the code numeral's bbox rode its word («200» ∩ «success», «301» ∩ «permanent redirect», 4 rows per page at 390+360 = 16 rows); after — the 56 u code, the label at +34, the family chip re-seated at +72/+97 inside the taller 200 u card; the AR 500 card («تعثر في الخادم» / «5xx خطأ من الخادم» — the take-3 row) reads with clear air; the 360 pairs confirm no new findings at the smaller stage.

Frames: before/ = the law's birth-catalog shots (12, pre-fix build); after/ = the clean consent-seeded shooter (16, every step × ar+en × 390+360); each read at 100 % against its caption; MD5SUMS.txt per step folder; SHOT-LOG-after.txt per step.

## Addendum s1–s4 (w2c5) — classes 4+5 FIXED: dhcp s3 bundle-stack rhythm (18 rows → 0) + s4 lifeline through «DHCP» (4 rows → 0)

- **Class 4 (dhcp s3, ONE class = stack pitch)**: the 5 bundle rows rode a 40 u pitch tighter than the ~45 u bbox of 38 u text. Pitch-only fix: card 258→246 / h 266→290, title 288→272, rows re-pitched to 48 u (strips 42 u, bullets + labels ride 320+i·48); AR mirror identical. before/fl1-dhcp-s3-{ar,en}-{390,360}.png (birth, pre-fix): «Address: 192.168.1.50» ∩ «Mask: 255.255.255.0» ∩ … 2 px strikes through the bundle lines. after/: every bundle line whole with air; the OFFER chip, the dashed offer arrow and the caption "Offer: the room proposal / the OFFER card writes itself line by line" unchanged.
- **Class 5 (dhcp s4, the tcp-udp desktop lifeline class)**: the server lifeline started at y=200 INSIDE the «DHCP» label (bbox ≈188..244) — the exact class w2b fixed on the desktop scene. Lifeline start 200→252 (below the label), client side untouched; the AR mirror's server is the x=130 site (x flips, geometry doesn't). before/fl1-dhcp-s4-{ar,en}-{390,360}.png: the dashed lifeline strikes the «DHCP» glyphs near their top. after/: the lifeline descends from below the label; REQUEST/ACK chips and the lease stamp ride the same timeline; caption "Request ثم ACK — الخادم يحجز خطاطيف ينجما من: ACK تم بأخطر مكتوب عليه «الإيجار رسمي»" unchanged.
- Law re-run: dhcp 390 EXIT 0 + 360 EXIT 0 (22 birth rows gone); dhcp-scene + dhcp-loop + typecheck EXIT 0. FL1_RED_BIRTH 78 → 60 (s3, commit 7db271e7) → 56 keys (s4).

## Addendum s1–s4 (w2c5) — class 6 FIXED: tcp-udp AR mirror without w2b's EN fixes — 22 rows → 0, ONE class (the EN file's FL1 geometry never mirrored to AR)

Fix (tcp-udp-scene-mobile-steps-ar.tsx only — the EN file already carried w2b's documented fixes): s2 lifelines 196→206, s3 176→186, s4 190→200 (below the client/server labels' rendered boxes — the EN comments are the spec: "baseline 178 → box bottom ≈ 199 — 206 leaves 7 u"); s4 captions drop BELOW their wires (y → y+34: the rendered 51 u box sat baseline-ON the line, a strike-through) and the server lifeline breaks around the lost caption's band (segments 200..354 + 422..518 — the band 362..414 spans x 30..430 across the sx=120 lifeline in the AR mirror). Copy untouched.

Captions: s2 "The three-way handshake" (AR «المصافحة الثلاثية»), s3 "Reliability" (AR «الموثوقية»), s4 "UDP speed" (AR «سرعة UDP»).

- s2 before/after (ar@390+360): before — both lifelines poke 3 u into «العميل»/«الخادم»; after — the lifelines descend from below the labels; the SYN/SYN-ACK/ACK wires and chips unchanged.
- s3 before/after (ar@390+360): same class at the reliability step; after — lifelines clear, the seq/ack pills ride their wires as designed.
- s4 before/after (ar@390+360): before — «العميل» lifeline poke + «ضاعت — ولا إعادة إرسال» struck through by the server lifeline + «datagram 1/2/4/5» captions riding their wires (strike-through); after — captions sit below their wires (the ✗ stays ON the dashed lost wire, the caption under it), the lifeline visibly breaks around the lost band, matching the caption "UDP لا يصادق ولا ينظّم… التأكّد قد لا يصلك أبدًا".
- Law re-run: tcp-udp 390 EXIT 0 + 360 EXIT 0; tcp-udp-scene/tcp-udp-loop/typecheck EXIT 0. FL1_RED_BIRTH 56 → 34 keys (22 retired).
## Addendum s1–s4 (w2c5) — class 7 FIXED: mac-address s4 device labels crossed by the wire corridor — 6 rows → 0 (ONE class: the member row's 51 u line-boxes ate the corridor w3's graze fix routes under the table card)

Fix (mac-address-scene-mobile-steps.tsx, MStepLocal only): the member row (dots + «الهاتف/phone» + «الحاسوب/laptop») drops 310 → 326 — a 38 u label's box tops at baseline−30, so at 310 the boxes (280..331) intersected the corridor (278..292) that w3's ORDERS-04:45 fix routes under the table card; at 326 the boxes (296..347) clear it by 4 u and keep 11 u to the LAN-frame chip. «المبدِّل/switch» moves x 120 → 104 — its right edge sat 1 u from the blue tail (172,206); 17 u clear now. The wires' corridor is byte-identical (w3's accepted geometry); only each wire's first M point grows a vertical drop (470/770: 282→319, 280→319) so it still meets its dot after the row moved. Copy untouched.

Captions: s4 "It never leaves the neighborhood" (AR «لا يغادر الحي»), hint «داخل الحي يقرأ المبدِّل عنوان MAC…» / "inside the local network the switch reads the MAC…".

- ar@390 before/after: before — the corridor's right run slices the top of the «الهاتف» box (law: crossed near (232,329)) and «MAC الحاسوب ← منفذ 5» clips «MAC الهاتف ← منفذ 2» (class B, still red here by design); after — the wires drop vertically into the member dots and the labels sit whole below the corridor; the switch-table stack is UNCHANGED (class B is the next commit, disclosed here so the pixels are not misread as a missed fix).
- en@390 before/after: before — the green wire strikes through the top of "phone" and the blue tail grazes "switch"'s right edge; after — corridor clear above "phone"/"laptop", both wires land on their dots, "switch" whole; the table rows keep their class-B overlap (next commit).
- ar@360 before/after: before — «الهاتف» box top grazed by the corridor (law row, sw=3.4 band); after — clear, drops visible, «المبدِّل» whole.
- en@360 before/after: before — "phone" struck through by the green run + "switch" tail graze; after — both clear; table rows unchanged (no 360 class-B rows — the stack only crosses at 390).
- Law re-run: mac-address 390 = 2 rows (BOTH class-B frozen keys — the table stack, next commit) + 360 EXIT 0; FL1 ratchet "no new sites / only shrank" ✓. FL1_RED_BIRTH 34 → 28 keys (6 retired).
## Addendum s1–s4 (w2c5) — class 8 FIXED: mac-address s4 MAC-row stack — 2 rows → 0 (ONE class: rows 42 u apart under 51 u rendered boxes); MAC-ADDRESS COMPLETE 8/8

Fix (MStepLocal table block + the lanBox label, one file): the two rows sat 42 u apart while a 38 u label's rendered box is ~51 u (baseline−30..+21, measured on the live stage) — they crossed by 9 u ≈ 3 px at 390 (law: 116×3 / 121×3). Re-pack under every mac-address-scene pin, no test edited: the lanBox label lifts 94 → 84 (its 7b disjointness rides the authored constant), the card grows upward 124..270 → 108..271 (bottom ≤ 271 keeps 7d's +6 u inflated box under the wires' 278 corridor; x/w stay 250/670 so 7d's regex pins are untouched), and the title/rows re-space to 139/192/245 — rendered-box gaps 2 u / 2 u, 12 u down to the wires. Copy untouched.

Captions: s4 "It never leaves the neighborhood" (AR «لا يغادر الحي»); the stage truth: the switch table with REAL ports (phone → 2, laptop → 5).

- ar@390 before/after: before (the class-7 "after" frames are this class's honest before — the table rows were untouched by class A) — «MAC الحاسوب ← منفذ 5» clips «MAC الهاتف ← منفذ 2» by ~3 px inside the card (law: 116×3); after — «الشبكة المحلية» above the card, «جدول المبدِّل» title, then each MAC row whole on its own line, ports «منفذ 2»/«منفذ 5» readable, card taller with clean margins, wire drops and label clearances from class 7 unchanged.
- en@390 before/after: before — "laptop MAC → port 5" clips "phone MAC → port 2" (law: 121×3); after — "local network" above the card, "switch table" title, both rows separated, the green laptop row whole.
- 360 completeness pair (ar+en after only): the stack never crossed at 360 (no frozen keys) — frames document the re-spaced card renders whole at 360 too; class A's wire drops hold in all four after-b frames.
- Law re-run: mac-address 390 EXIT 0 (0 rows) + 360 EXIT 0 (0 rows); mac-address-scene PASS (all 7b/7c/7d pins green on the re-packed constants — 0 law edits) + mac-address-loop PASS; typecheck EXIT 0. FL1_RED_BIRTH 28 → 26 keys (ip-address 8, vpn 7, ports 6, packets 4, router-switch 1 remain).
## Addendum s1–s4 (w2c5) — class 9 FIXED: ip-address s3 weight labels rode the «10» chip's bottom edge — 8 rows → 0 (ONE class: the row-0 weights' 51 u boxes grazed the chip band by 6 u)

Fix (MStepBinary only, ip-address-scene-mobile-steps.tsx — the single shared file for BOTH langs): the «10» chip sat at y=58 (rect bottom y=87) while the row-0 weight labels (128/64/32/16, 40 u, dominant-baseline middle at y−18 → rendered box top y=81, measured live on the 4311 stage) grazed its bottom edge by 6 u ≈ 2 px at 390 (law: «64» 11×2, «32» 11×2 — only the two middle weights' x-ranges intersect the chip band; «128»/«16» sit clear of it). Chip 58 → 48 (bottom 77 — 4 u of air at both corpus widths), the connector re-anchored 92 → 82 (keeps the drop from the chip's new bottom to the same arrowhead 102..114); the arrowhead, bit cells, weights, sum line and copy untouched. No law file edited.

Captions: s3 "The binary reality" (AR «النظام الثنائي»); the stage truth: the octet 10 written 00001010, the two lit cells wearing weights 8 and 2.

- ar@390 before/after: before — the «10» pill's bottom edge rides the tops of «64» and «32» in the weight row (law: 11×2 px); after — the chip sits higher with clear air above the weight row, the ↓ connector still drops from the chip toward the cells, the amber 8 and 2 cells and "8 + 2 = 10" unchanged, caption «النظام الثنائي — الفكرة: داخل كلُّ أُكتِت 8 بتات؛ المثال: الرقم 10 كُتِب 00001010…» whole.
- en@390 before/after: before — the same graze under "The binary reality" (the chip touching «64»/«32» tops); after — air under the chip, both weights whole, lit cells and sum panel unchanged.
- 360 pair (ar+en): the same 6 u graze at the smaller scale (law rows pill@158,265 / @170,266) — before shows the chip band touching «64»/«32», after shows the same 4 u air; nothing else moved on the stage.
- Law re-run: ip-address 390 EXIT 0 (0 rows) + 360 EXIT 0 (0 rows); FL1 ratchet "no new sites / only shrank" ✓ on both runs; ip-address-scene PASS + ip-address-loop PASS + typecheck EXIT 0. FL1_RED_BIRTH 26 → 18 keys still red (vpn 7, ports 6, packets 4, router-switch 1 remain).
## Addendum s1–s4 (w2c5) — classes 10+11 FIXED: vpn s1 the snoop eye grazed its label (4 rows → 0, BOTH files) + vpn s4 EN the company boundary ran through two label bands (3 rows → 0); VPN COMPLETE 7/7

Class 10 (s1, ar+en × 390+360 — ONE class: the eye's lower arc vs its own label's top band): the MSnoop eye (translate y=122, scale 1.9 → bbox bottom y=148.6 u) dipped ~6 u into «المتلصص»/"the snoop"'s rendered box (top y=142 at label y=172; 2–3 px at both widths — law: sw=2.0 path samples inside the label box). Fix in BOTH files (the geometry is mirrored, bothlangs share it): eye 122 → 114, label 172 → 174 — 3.4 u of air; the lifted eye stays x-disjoint from the café label (25.8 u clear in AR, 8.6 u in EN — measured live before sizing, so NO new «المقهى»/"the café" crossing; the ratchet's "no new sites" check confirms on both runs).

Class 11 (s4 EN only — ONE class: the x=540 company boundary vs two label bands): the single dashed line (y 72..512) ran through the EN «VPN gateway» box (svg y 329..381) and through the reply chip's label box (top 477 — the EN label pokes 5 u above the opaque pill 482; that unoccluded sliver is where the stroke samples fired; inside the pill the occluder hides the stroke). Fix (EN file only — AR labels are narrower, no AR s4 rows): the line breaks around BOTH bands (the tcp-udp lifeline-break class): segments 72..326 + 384..473 — 3.5 u above the gateway band, 4 u above the chip's label sliver; the boundary still reads as one dashed rule from the zone top to the reply chip.

Captions: s1 "The exposed road" (AR «طريق مكشوف»), s4 "Unwrapping at the gateway" (AR «فتح الغلاف عند البوابة»); the stage truth: the café snooper sees the plain GET /report line, then the tunnel ends at the gateway.

- ar@390 s1 before/after: before — the red eye's lower arc sits ON «المتلصص»'s tops (law: sw=2.0 path 29×19 riding the label); after — air between the eye and the word, «المقهى» and «جهازكم» untouched, the GET /report · 10.0.1.20 ← 10.0.5.7 band unchanged.
- en@390 s1 before/after: before — the eye's arc touches "the snoop" tops; after — clear, "the café"/"your device" unchanged.
- en@390 s4 before/after: before — the dashed boundary runs through "VPN gateway" (a dash between "VPN" and "gateway") and into the reply chip's label sliver; after — the line stops above the label, resumes below it, and ends above the chip; gateway/server/wires/wrapper-removed card unchanged.
- 360 pairs (ar+en s1, en s4 + ar s4 completeness): same classes at the smaller scale; ar s4 has no rows — frames document the boundary renders whole there (disclosed so the pixels are not misread).
- Law re-run: vpn 390 EXIT 0 (0 rows) + 360 EXIT 0 (0 rows), twice (post-fix and post-ledger); ratchet "no new sites / only shrank" ✓ on all runs; vpn-scene PASS; typecheck EXIT 0; lint 0 errors. FL1_RED_BIRTH 18 → 11 keys still red (ports 6, packets 4, router-switch 1 remain).
## Addendum s1–s4 (w2c5) — class 12 FIXED: ports s1 the pc art's stand lines + base ended exactly on the device label's box top — 6 rows → 0 (ONE class, BOTH files); PORTS COMPLETE 6/6

Fix (MStepWhy only, BOTH files — the same vertical geometry mirrored): the pc Device (scale 2.2) puts its stand lines (local y 17..24) and base (local y=24) at svg y=222.8 — exactly on «جهازكم»/"your device"'s rendered box top (222 at label y=252): a < 1 px graze the law caught as 3 line samples per lang (the two 0×5 stand legs + the 25×0 base). pc 170 → 163 — 6.2 u ≈ 2 px of air; the wires end 61 u short of the art and the cloud is x-disjoint, so nothing else moves; the label could NOT move down (its box bottom 273 sits 5 u above the IP chip's top 278 — a down-move would mint a new label∩pill row, so the art moved instead).

Captions: s1 "One device, many services" (AR «جهاز واحد، خدمات كثيرة»); the stage truth: one computer at 192.168.1.10, three coloured packets heading to it.

- en@390 before/after: before — the stand's base line kisses the top of "your device" (law: 25×0 base + two 0×5 legs); after — the pc rides higher with clear air above the label; cloud, three dashed wires, the 192.168.1.10 chip, the one-IP caption and the three colour dots unchanged.
- ar@390 before/after: before — the same graze on «جهازكم»'s tops; after — the pc rides higher with clear air above the label; the (unlabeled) cloud, the three wires, the 192.168.1.10 chip, «العنوان IP واحد للجميع» and the three colour dots unchanged.
- 360 pair (ar+en after): the graze never fired at 360 (empty birth catalog) — frames document the lifted pc renders whole there too; no regression (law 360 EXIT 0).
- Law re-run: ports 390 EXIT 0 (0 rows) + 360 EXIT 0 (0 rows), twice (post-fix and post-ledger); ratchet "no new sites / only shrank" ✓ every run; ports-scene PASS + ports-loop PASS; typecheck EXIT 0; lint 0 errors. FL1_RED_BIRTH 11 → 5 keys still red (packets 4, router-switch 1 remain).
## Addendum s1–s4 (w2c5) — class 13 FIXED: packets s2 header fields rode a 46 u pitch under ~51 u rendered boxes — 4 rows → 0 (ONE class: the label/value stack rhythm, BOTH langs from the shared file); PACKETS COMPLETE 4/4

Fix (MStepAnatomy only, packets-scene-mobile-steps.tsx — the single shared file, AR labels keyed): each field's label sat 46 u above its value while a 38 u label's rendered box is ~51 u (baseline−30..+21, the mac class-8 measurement) — «192.168.1.10» ∩ «الوجهة/Destination» and «93.184.216.34» ∩ «الترتيب/Sequence» by 3 px at 390. Re-pitch: within-pair 46 → 54 u (label offset f.y−14 → f.y−30, value f.y+32 → f.y+24) AND pair pitch 90 → 110 u (f.y 268/358/448 → 250/360/470) — 3 u air per pair, pair3 value bottom 515 keeps 3 u to the card's 518; BOTH moves together are what fits the card. The label could not simply move down (the value would hit the next label).

Scene-law amendment (disclosed, TIGHTER — the w7c precedent): packets-scene.test.mjs's Law 4 pinned the COLLIDING constants themselves (`y={f.y - 14}` + `y={f.y + 32}` — the 46 u pitch is intrinsic to them), so the fixed tree was RED on that pin by construction. The pin now holds the re-pitched constants (f.y−30 / f.y+24 AND the 250/360/470 rhythm) — a stricter contract over geometry the FL1 law re-proves 0/0; the FL1 scanner untouched.

Captions: s2 "Anatomy of a packet" (AR «تشريح الحزمة»); the stage truth: the real header fields 192.168.1.10 → 93.184.216.34 → #7 label-above-value, the payload's three amber bands.

- en@390 before/after: before — "Source" sits on "192.168.1.10", "Destination" on "93.184.216.34" (law: 66×3 px); after — clear air between every label and its value, the three-field stack re-centred in the card, payload bands and caption unchanged.
- ar@390 before/after: before — the same ride on «الوجهة»/«الترتيب» (33×3 px); after — air, AR labels whole.
- 360 pair (ar+en after): the rows never fired at 360 (empty birth catalog) — frames document the re-pitched stack renders whole there; law 360 EXIT 0.
- Law re-run: packets 390 EXIT 0 (0 rows, twice — post-fix and post-ledger on the 1-key freeze) + 360 EXIT 0 (0 rows); ratchet "no new sites / only shrank" ✓ every run; packets-scene PASS (amended pin) + packets-loop PASS; typecheck EXIT 0; lint 0 errors. FL1_RED_BIRTH 5 → 1 key still red (router-switch 1 remains).
## Addendum s1–s4 (w2c5) — class 14 FIXED: router-switch s3 the fence's last dash ended 0.9 px from the fence chip's label — 1 row → 0 (ONE class, EN only); ROUTER-SWITCH COMPLETE 1/1 — THE S1–S4 ADDENDUM CORPUS IS 0/0

Fix (MStepFlood only, EN file — the only language with a row): the fence's upper dashed segment ran 130..364 and the fence chip's EN label box tops at ≈369 (the EN label pokes 1 u above the pill top 368, the vpn s4 sliver geometry) — the last dash's ink (≤ 366.5) sat 0.9 px from the box, inside the law's 0.75 px grace + rounding (law row: sw=3.0 near (223,313)). Upper end 364 → 360 (ink ≤ 362.5, 6.5 u of air); the full 130..470 extent and the pill parting are unchanged; lower segment 426..470 untouched; AR label is shorter (no AR row) — AR file untouched.

Scene-law amendment (disclosed, TIGHTER — the w7c precedent, third use): router-switch-scene Law 5 pinned the exact string `y2={364}`; the pin now holds `y2={360}` with the 130..470 extent still asserted — a stricter contract over geometry the FL1 law re-proves 0/0.

Captions: s3 stage copy — chip «رسالة بث/"a broadcast message"», fence tag «سياج نطاق البث/"broadcast-domain fence"», hint «البث يخرج من كل المنافذ في آن واحد — ولا يتوقف إلا عند الموجِّه / broadcast leaves every port at once — and stops only at the router»; the stage truth: the switch floods all five ports, only the router's fence stops the broadcast.

- en@390 before/after: before — the dashed amber fence's last dash touches the top edge of the «broadcast-domain fence» pill; after — visible air between the dashes and the pill; the switch star, the five dashed flood arrows, the ✗ and «broadcasts don't cross» caption chip unchanged.
- en@360 before/after + ar@390/ar@360 (after + before): no rows at these cells (EN-only birth row) — frames document the shortened segment renders whole at 360 and the AR mirror is untouched; law re-runs 0/0 at both widths, both langs.
- Law re-run: router-switch 390 EXIT 0 (0 rows) + 360 EXIT 0 (0 rows); ratchet "no new sites / only shrank" ✓; router-switch-scene PASS (amended pin); typecheck EXIT 0. **FL1_RED_BIRTH 1 → 0 keys — the s1-s4 phone-corpus addendum corpus is 0/0; the corrected-key full re-run + test:ci wiring follow.**
## Addendum s1–s4 (w2c5) — packets s2 REVISION 2 (the Director's 08:30 REJECT): the anatomy re-fits the 360 stage — all three fields + «بيانات الصورة…» in frame, the fit pinned by a new law assert

The 08:30 review ACCEPTED the 390 fix and REJECTED the 360 claim: VIEWED r1 said the 360 pair "documents the re-pitched stack renders whole there" — the pixels cut the header card after the second field («الترتيب / #7» and the payload caption not visible, both langs). Root cause, measured twice: the d18 one-screen narration card's top is NOT stable at 360 — 386 px on one load, 367 px on the rejected shot (hint wrap race) = stage-y 425 u WORST case; the r1 rhythm (fields 250/360/470) put «الترتيب/#7» (box bottom 515 u) and the caption (461 u) under even the benign line.

Re-fit (MStepAnatomy only, the shared file): the cards grow UP and title from INSIDE — cards y 30..410 (was 158..518), «الترويسة (Header)»/«الحمولة (Payload)» at baseline 60 painted AFTER their card rects (paint-order lesson: the first inside-cut had the titles painted BEFORE the rects — the opaque cards covered them; caught by reading the frame, reordered), field pairs at 145/252/359 (within-pair 54 u kept, inter-pair 107 u), payload bands 130+58k, caption baseline 360. Every s2 text box bottom ≤ 404 u — 21 u under the WORST measured cut. At 390 the composition reads identically (the cards just start higher).

New law assert (the Director's order, packets-scene Law 4, TIGHTER): `PK_VISIBLE_360 = 425` — the worst measured cut — and EVERY s2 text's box bottom (field value = f.y+24+21; caption +21) must be ≤ it, PLUS the pinned constants (fields 145/252/359, bands 130+58k, caption 360, cards 30/380). The FL1 scanner untouched.

Captions: s2 "Anatomy of a packet" (AR «تشريح الحزمة»); the stage truth: the real header fields 192.168.1.10 → 93.184.216.34 → #7 label-above-value, the payload's three amber bands over «بيانات الصورة…».

- ar@360 before-r2/after-r2: before — the card cut after «الوجهة / 93.184.216.34», «الترتيب»'s top sliver the last visible ink; after — the whole anatomy in frame: «الرأس (Header)» titling the card, «المصدر/192.168.1.10», «الوجهة/93.184.216.34», «الترتيب/#7», the payload card with «الحمولة (Payload)», three bands and «بيانات الصورة…» — nothing under the cut.
- en@360 before-r2/after-r2: before — the same cut after "93.184.216.34"; after — "Header" inside the card, "Source/192.168.1.10", "Destination/93.184.216.34", "Sequence/#7", "Payload" + bands + "picture data…" all in frame.
- 390 pair (ar+en after-r2): the same composition at the corpus's primary width — the air between every label and its value (the ACCEPTED r1 fix) unchanged, the cards higher, everything whole.
- Law re-run: packets 390 EXIT 0 + 360 EXIT 0 (FL1 scanner, ratchet clean — no new sites); packets-scene PASS with the new fit assert; packets-loop PASS; typecheck EXIT 0; lint 0 errors. Honest interim disclosure: one intermediate layout (pairs 92/199/306, titles above the cards) minted ONE new FL1 row («الرأس (Header)» ∩ «المصدر» — the header label's box grazed pair1's) and the paint-order cut hid the titles — BOTH caught before commit by running the laws and reading the frames, re-fitted, never shipped.
- FL1_RED_BIRTH unchanged at 0 keys — this revision is a 360-FIT fix under the Director's review, not a birth-row retirement.
