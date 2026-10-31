# VIEWED — packets phone scene (L13, claim D14-net-phone-packets)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

- s1 AR/EN — clean at the SETTLED state: the shot waits past the 1.6 s
  A→B fade, so the frame shows the packet SWARM (the beat's end state);
  the assembled 5×3 tile picture with its exact Liang–Barsky diagonal
  clips is pinned by the law (grid constants + clipToRect in the steps
  module) and plays live on load. Crops: `*-s1-zoom-tile-grid.png`
  (the swarm — packets at ≥ 38 u-scale glyphs, no overlap).
- s2 AR/EN — clean AFTER one fix caught in the first AR shot: the header
  card clipped its third row (المصدر/الوجهة/التسلسل + values) — both
  cards grown 330 → 360 u tall. Real addresses 192.168.1.10 →
  93.184.216.34, #7, label-above-value. Crops:
  `*-s2-zoom-header-card.png`.
- s3 AR/EN — clean. «الموجهة تقرأ العنوان وتمرر فورًا» / "the router
  reads the header and forwards instantly", three real polylines through
  the cloud, routers at the waypoints, the three packets parked by the
  server. Crops: `*-s3-zoom-router-cloud.png`.
- s4 AR/EN — clean at the settled state (the arrival queue has emptied
  into the slots by t = 3.25 of 3.4 — the arrival ORDER #4,#1,#3,#5,#2
  is law-pinned in the source and plays live). Slots #1..#5 shelved in
  order with numerals, «رقم التسلسل» / "sequence number" caption. Crops:
  `*-s4-zoom-queue-slots.png`.
- s5 AR/EN — clean AFTER two fixes: (1) the timeout card grew
  (480..950) so the 25-char EN "… timeout … no packet #3" stays inside;
  (2) w4's overlap gate caught the retransmit chip intruding the timeout
  text (58.5×471 u model) — the chip moved left (250,452, w 380),
  x-disjoint of the card; (3) the replacement chip rose to y 508 — it
  poked the stage's bottom edge at 520. Strip #1 #2 #4 #5 #6 + dashed
  #3 slot, loss cross, timer arc, replacement #3 lands with the check.
  Crops: `*-s5-zoom-loss-timeout.png`.

Phone omissions vs the desktop composition (documented, not drift): the
s2 magnifier lens ring (the two cards shown directly) and the s1 Note
card (MHint).

Laws: tests/ci/packets-scene.test.mjs (wired into test:ci same-commit,
after packets-loop): wiring, ≥38 u floor (24 sites), dissolve truth
(grid + exact clipping + 15 packets), real header fields, three
polylines, the arrival law [4,1,3,5,2], loss→timeout→retransmit→
completion chain, authored-geometry disjointness (column labels↔packet
row, numerals↔caption, check↔strip, timeout text inside its card),
determinism, barrel, 467-line baseline (desktop 461 — shrink-only kept),
steps lines ≤160. w4's overlap gate: 12 texts × 4 boxes, 0 overlaps
AR+EN at the default floor.

## FIX ROUND (Director 16:44 Oct 29 reject: packets s5)
The Director's 16:44 review rejected s5: (1) the «حزمة بديلة · طريق جديد»
pill overlaps the «طلب إعادة إرسال #3» pill; (2) a dot glyph sits on the
«مهلة… لا حزمة #3» card. Both confirmed by re-reading the old PNGs before
touching anything. Fixed:
- the two pills no longer touch: retransmit y 452→438 (opens a 16 u gap
  above the replacement pill, still left of the timeout card and clear
  of the lost-packet label and the reverse arrow head);
- the replacement label drops its «· طريق جديد / · fresh route» tail —
  the amber dashed path IS the fresh route and is drawn on stage — so
  the pill is w=364 at x=270 (EN 340.9 + 22 = 362.9), clearing the
  timeout card's left edge (480) by 28 u; retransmit is w=396 (EN 372.0
  + 22 = 394). Widths are AUTHORED from the calibration tables: the
  runtime measure hook does not fire in the guided step view (the pill
  rendered at its 46 u SSR stub — the same defect class as nat s1
  «203.0.113.7»); the gate's pill contract still checks both
  (372 + 22 ≤ 396; 340.9 + 22 ≤ 364);
- the "dot glyph" was the timeout card's bare timer arc (a 46 u ring at
  the card's bottom-left, overlapping the EN label's first «…» — the EN
  label at w 441.6 u also poked the card's right edge by 0.8 u). The arc
  is REMOVED (the «…» carry the waiting; packets-scene law 7 rewritten:
  the card is text-only, red on the old pathLength source) and the
  label is centred (x 730→715 — 14.2 u margins both sides inside the
  470 u card).
Re-shot s5 AR+EN (390×844 full viewport) + the bottom-band zoom crop
per frame (pills + timeout card), all opened and re-read:
- `w2-pk-m-en-s5-390.png`: clean — pill wraps «retransmit request #3»,
  pill wraps «replacement packet», 16 u between them, timeout text
  alone on its card; tightest-label proof:
  `w2-pk-m-en-s5-zoom-pills-timeout.png`.
- `w2-pk-m-ar-s5-390.png`: clean — «طلب إعادة إرسال #3» and «حزمة
  بديلة» pills fit, the card carries only «… مهلة … لا حزمة #3»;
  tightest-label proof: `w2-pk-m-ar-s5-zoom-pills-timeout.png`.
MD5SUMS.txt refreshed (8 untouched frames kept, 4 new lines).

## UN-HIDE AUDIT ROUND (2026-10-31, w2 — the Director's un-hide lane, packets after router-switch)

- **Un-hidden** (meta + manifest + ratchet 3 → 2, netPhone 12 → 13, packets
  slots between mac-address and dhcp; the deep-link re-entry pin becomes the
  in-sequence pair mac-address → packets → dhcp, vpn inherits the re-entry
  example).
- **Audited s1–s5 at 390×844 AND 1440×900 in AR + EN** (20 full frames read
  at 100 % + crops; the pre-un-hide 390 set preserved in `before-phone/` —
  the shrink below is behavior-preserving, so those frames ARE the before
  state). Every frame matches its caption.
- **s4's settled frame shows the REORDER half** (slots filled #1–#5, both
  labels, the flow arrow): the scattered-arrival half plays live during the
  3.4 s beat (opacity keyframes [0,0,1,1,0] per arrival — each packet
  departs into its slot), the same documented end-state treatment as s1's
  swarm fade (the original fe41d36 wave carried the same settled frame).
- **Law 10 born RED-first** (packets-scene.test.mjs): the mobile steps file
  keeps ≥ 20 lines of headroom under the 400 budget — RED at 403 lines.
  **Fix:** the shared `MStepShell` (entrance + stage chrome + the hints
  panel) replaces the five per-step wrappers; comment blocks tightened; the
  file is 378 lines, behavior-preserving (the whole law suite green, the
  loop law green, typecheck green, scene-overlap green).
- **teaching-text GREEN** (the D17 text stands). MD5SUMS regenerated over
  the 40 phone-scene PNGs (20×390 + 20×1440) + the loop evidence entries.
