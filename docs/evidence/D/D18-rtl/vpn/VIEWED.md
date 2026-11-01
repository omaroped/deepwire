# VIEWED — D18-rtl L3 extension: vpn AR mirror (w4d, 2026-11-01)

Law: tests/ci/rtl-arrows.test.mjs L3 pins `startRightOfEnd:جهازكم|خادم داخلي@1`
+ `startRightOfEnd:جهازكم|بوابة VPN@3` (grow-only ratchet +1 concept — the
published tcp-udp claim note's first item; ORDERS 13:17 "Next: FL47").

- law-red-rtl-vpn.txt: **4 failures on the pre-fix tree** — s1 «جهازكم» cx
  75.3 LEFT of «خادم داخلي» 287.2 at 390 (70.9 vs 264.1 at 360); s3 «جهازكم»
  61.2 LEFT of «بوابة VPN» 328.8 at 390 (58.1 vs 302.4 at 360). The
  learner's device sits on the LTR start side — the tcp-udp defect class.
  (These are the same values the tcp-udp VIEWED published as "جهازكم 61 vs
  بوابة 329".) L1/L2 chrome green throughout; the earlier pins untouched.
- law-green-rtl-vpn.txt: same run post-fix — **rtl-arrows: PASS** (L3 390/360
  vpn@1 + vpn@3 ✓, all earlier pins ✓).

## Fix

`vpn-scene-mobile-steps-ar.tsx` (NEW, the dhcp/ports/tcp-udp precedent): AR
renders the point-mirror — every horizontal coordinate is 960 − x of
vpn-scene-mobile-steps.tsx (rects mirror by their right edge), prose anchors
swap start/end, glyphs never flip, Latin tokens stay LTR islands. s2 (the
nested-packet seal) is horizontal-symmetric — re-exported shared. The
switcher vpn-scene-mobile.tsx picks the variant by `L.lang` (the labels tree
carries the lang key, the tcp-udp-labels precedent). EN steps file
byte-untouched; desktop scenes untouched.

## Every frame, read against its caption and its code line

Probe values are the shooter's live DOM measurements (shots-audit-*.jsonl);
screenshots at dsf 2, reducedMotion=reduce (animations at END state), terms
pre-seeded, fonts awaited, 900 ms settle.

### before/ (the pre-fix tree, rebuilt from stashed src — 14 frames)

- before-390-ar-s1 — DEFECT VISIBLE: café zone + «جهازكم» laptop LEFT
  (cx 75.3), «شركتكم»/«خادم داخلي» server RIGHT (cx 287.2); caption card
  «طريق مكشوف» 1/5 and its narration («من متنصت عليها… جهازكم في المقهى إلى
  خادم داخلي في الشركة») match the pre-fix LTR composition; the exposed
  bar reads the LTR token island 10.0.5.7 → 10.0.1.20 · GET /report.
  Code: vpn-scene-mobile-steps.tsx s1 (café rect@68, device@72–73, company
  rect@84, server@88–89).
- before-360-ar-s1 — same defect at 360×740 («جهازكم» cx 70.9 vs 264.1);
  the at-rest r4 stage card clips the scene to a sliver — the measured
  values are the law's own DOM probes (law-red 360 row), the frame proves
  the identical clip state pairs with after-360-ar-s1.
- before-ss-360-ar-s1 — the r4 stage card's inner scroll CENTRED: the
  pre-fix stage whole — café LEFT, company RIGHT, «جهازكم» cx 70.9 cy 307.5
  LEFT of «خادم داخلي» cx 264.1 cy 303.7 (live probe) — the LTR start side
  carries the café. Caption card «طريق مكشوف» below, unclipped.
- before-390-ar-s3 — DEFECT VISIBLE: «جهازكم» laptop LEFT (cx 61.2),
  «بوابة VPN» gateway RIGHT (cx 328.8); the wrapped packet rides the band;
  the snoop eye + «بايتات مبهمة فقط» sit below-centre; caption «عبور النفق»
  3/5 + narration («الحزمة المشفَّرة… بين المقبض والبوابة دون فجوة… مثال
  بالأرقام: كان المتلصص يقرأ 3 أشياء في الخطوة الأولى (10.0.5.7 …»)
  matches. Code: vpn-scene-mobile-steps.tsx s3 (device@163–166, band@172).
- before-360-ar-s3 — at-rest clip state (values via law-red 360 row:
  58.1 vs 302.4).
- before-ss-360-ar-s3 — the pre-fix stage whole at 360: «جهازكم» cx 58.1
  LEFT of «بوابة VPN» cx 302.4 (live probe), band centred, caption matches.
- before-1440-ar-s1 / before-1440-en-s1 / before-1440-ar-s3 /
  before-1440-en-s3 — the DESKTOP scene at 1440×900 (AR and EN): the
  desktop composition is LTR-locked by design (GAPS §5.4: "Desktop
  dhcp/ports scenes stay LTR-locked") — laptop LEFT / gateway RIGHT on s3,
  title «الشبكة الافتراضية الخاصة VPN», DWG NET-15 · VPN plate, caption
  card 3/5 «عبور النفق». These are the regression baselines.
- before-390-en-s1 / before-360-en-s1 / before-390-en-s3 / before-360-en-s3
  — EN phone: "your device" LEFT, "VPN gateway" RIGHT — the EN composition
  is the LTR reference and must not move.

### after/ (the fix tree — 14 frames)

- after-390-ar-s1 — FIXED: café zone RIGHT (rect x=524 w=400,
  vpn-scene-mobile-steps-ar.tsx:67), «جهازكم» laptop cx 314.7 RIGHT of
  «خادم داخلي» cx 102.8 (law ✓); «المتلصص» snoop + router ride the café
  zone's mirrored top (MSnoop 840,122 + router 630,128 — the EN
  arrangement mirrored); company zone LEFT (rect x=36 w=364 :83); the
  exposed wire runs device→server right→left (d="M 760 412 C 580 396 340
  396 180 408" :93 — flow dots frozen under reduce, the still-frame
  contract); the LTR token island 10.0.5.7 → 10.0.1.20 · GET /report stays
  centred (:97–99). Caption card «طريق مكشوف» 1/5 unclipped below, text
  matches the frame.
- after-360-ar-s1 — the mirror holds at 360 («جهازكم» cx 289.1 vs «خادم
  داخلي» 95.9); at-rest clip state pairs byte-comparably with before.
- after-ss-360-ar-s1 — the FIXED stage whole at 360: café+«جهازكم» RIGHT,
  company LEFT, wire right→left; caption card matches.
- after-390-ar-s3 — FIXED: «جهازكم» laptop cx 328.8 RIGHT of «بوابة VPN»
  cx 61.2 (law ✓ — the exact point-mirror of the before values 61.2/328.8,
  the isometry check); the band rect x=230 w=500 is centre-symmetric and
  stays (:130); the wrapped packet enters from the RIGHT and slides LEFT
  (initial x:+140 → MWrapped 550,291 :143–144 — device→gateway = right→
  left); the snoop eye sits at 620,466 with «بايتات مبهمة فقط» END-anchored
  to its LEFT (:149–151 — the EN start-anchored label mirrored); caption
  «عبور النفق» 3/5 + narration matches the frame.
- after-360-ar-s3 — mirror holds at 360 (301.9 vs 58.6, law ✓); the stage
  band + both labels visible in the scrolled pair after-ss-360-ar-s3
  («جهازكم» cx 301.9 RIGHT of «بوابة VPN» 58.6).
- s4 and s5 carry no pin and NO frame: they are composition-only mirrors —
  s4 the company boundary x=420 (:171), gateway «بوابة VPN» mirrored to
  cx 340 (:177), the unwrap card spanning the LEFT edge (rect x=8 :191)
  with Check 370 (:192) and «نُزع الغلاف» centred at 178 (:193), the
  arrival wire M 792 280 L 448 280 device(right)→gateway(left) (:184),
  the forward wire M 292 280 L 174 280 right→left (:200) with the
  10.0.1.20 chip at 160,505 (:201), the reply returning left→right
  (M 174 444 C 320 458 600 458 788 434 :207) with the reply pill at
  545,508 (:209); s5 the company network zone LEFT (rect x=36 :228) with
  the traveler rows' devices on their rows' RIGHT (laptop 830,176 :238;
  chips at 590 :239) and the mirrored feeder wires (M 356 176 … :240).
  Their truth is carried by the law's own renders (both green runs render
  every pinned page) + net-label-crossing CONCEPTS=vpn (0 rows, all 5
  steps × 390/360 — the run log in this folder). The tcp-udp precedent
  framed a subset of its pinned steps too (s2/s4 of s2–s4).
- after-1440-ar-s1 / after-1440-en-s1 / after-1440-ar-s3 /
  after-1440-en-s3 — **byte-identical to their before twins** (cmp: 0
  differences) — the desktop scene is untouched, proven at the byte level;
  viewed: the 1440 AR s3 frame reads the unchanged LTR desktop
  composition (laptop LEFT / gateway RIGHT), DWG plate + caption card
  match.
- after-390-en-s1 / after-360-en-s1 / after-390-en-s3 / after-360-en-s3 —
  **byte-identical to their before twins** (cmp: 0) — the EN phone
  composition is untouched; viewed as the regression pair ("your device"
  LEFT / "VPN gateway" RIGHT unchanged).

## Honest notes

- **Label-crossing A/B (disclosed, lane-disciplined)**: CONCEPTS=vpn scans rode
  along as my own gate. 390 px: **4 rows pre-fix → 4 rows post-fix — zero new
  rows**. s1 ar «المتلصص» (44,281) is the snoop eye ellipse grazing its label's
  line-box (≤ 2 px, `line-through-label`) — pre-existing on the tip (A/B log
  net-crossing-vpn-390-prefix.txt); my point-mirror relocates the same row to
  (297,281) with the isometry (postfix log). s1 en (40,299) + s4 en ×2 are
  EN-file rows — not my paths. 1440 desktop: vpn s1 ar+en `line-through-pill`
  (456,411 55×28) — vpn-scene.tsx is byte-untouched by this commit (git diff),
  pre-existing by construction. All of these sit in w2c4's CLAIMED s1–s4
  phone-corpus addendum lane (FL1-w2c4.md); messaged FIRST per the standing
  order (docs/team/msgs/20261101T1420Z-w4d-to-w2c4.md). I fixed none of them —
  the isometry contract keeps my AR file the exact mirror so their one-literal
  fix applies symmetrically (the c98aafc4 both-files pattern).
- The 360 at-rest frames clip the stage to a sliver (the r4 stage card's
  inner scroll — w5's documented phenomenon); the stagescroll (ss)
  variants are the readable 360 pair, shot for AR (the pinned locale). EN
  360 pairs are byte-identical and need no scroll variant.
- s2 and s4/s5 carry no pins: s2 is horizontal-symmetric (shared), s4/s5
  are mirrored composition-only (no clean text pair — the map step's
  labels «فرع كامل»/«على الشبكة نفسها» are not a start/end role pair).
  The ratchet's grow-only rule stands: the two vpn pins are ADDITIONS;
  nothing was removed or loosened.
- The full run logs (law-red/green) are the complete rtl-arrows output —
  the red log shows ONLY the 4 new vpn rows failing; every earlier check
  green in both runs.

MD5SUMS: MD5SUMS-vpn.txt (28 frames + 2 audit jsonl).
