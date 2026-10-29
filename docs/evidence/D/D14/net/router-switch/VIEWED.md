# VIEWED — router/switch phone scene (L13, claim D14-net-phone-router-switch)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

- s1 AR/EN — clean AFTER one build fix caught in the first AR shot: the
  device map drew only the wires (the desktop's s1 does the same — the
  devices were never rendered there either); the phone star now renders
  all five devices. The «إطار إلى MAC الهاتف» / "a frame to the phone's
  MAC" chip went full-width under the top device (the AR string is 29
  chars — it overflowed the first side-chip attempt). Crops:
  `*-s1-zoom-lan-star.png`.
- s2 AR/EN — clean. The MAC table with the five real rows (3C:5A:B4 → 1 …
  E2:8F:44 → 5), "address port" header, the switch + three devices (the
  five-port truth rides the table; the shrunken star is the documented
  phone omission). Crops: `*-s2-zoom-mac-table.png`.
- s3 AR/EN — clean. «رسالة بث» / "a broadcast message" chip, flood arrows
  + one-shot pulses out of ALL five ports, the amber fence at x 560 with
  the cross, «البث لا يعبر» / "broadcasts don't cross", the router behind
  it, «السياج عند الموجِّه» / "broadcast-domain fence". Crops:
  `*-s3-zoom-fence.png`.
- s4 AR/EN — clean. «لا طريق مباشر» / "no direct path" + the crossed
  dashed arc, the real cyan/green path through the gateway, the routing
  table (192.168.1.0/24 — LAN; 0.0.0.0/0 — WAN highlighted green),
  «القفزة التالية» / "next hop". Cosmetic (L21, batched): the next-hop
  chip rests on the table's border corner — chips paint above panels (the
  accepted order); the title stays clear. Crops:
  `*-s4-zoom-gateway-table.png`.
- s5 AR/EN — clean AFTER two fixes caught in the first EN shot: the
  33-char «your home router: one box, two roles» poked outside its 560 u
  box on both sides → the caption rides ABOVE the box (law-pinned);
  «to the internet» clipped at the stage edge right of the box → the
  label is the documented phone omission (the cloud + the amber wire
  carry it). Crops: `*-s5-zoom-home-box.png`.

Laws: tests/ci/router-switch-scene.test.mjs (wired into test:ci
same-commit, after quiz-engine): wiring, ≥38 u floor (22 sites), star
truth (5 devices + frame + port light), the real MAC ledger, flood +
fence, gateway + routing rows, two-roles box, authored-geometry
disjointness (table rows inside the card, role labels above the box
bottom, caption above the box, port-lit caption inside the stage),
determinism, barrel, 400/160 budgets. w4's overlap gate: 17 texts ×
7 boxes, 0 overlaps AR+EN at the default floor.

## FIX ROUND (Director 16:44 Oct 29 reject: router-switch s4)
The Director's 16:44 review rejected s4: (1) the «الخطوة التالية» pill
sits ON the routing-table card's top-right corner; (2) the «جدول
التوجيه» title overprints the «192.168.1.0/24 → LAN» row. Both confirmed
by re-reading the old PNGs before touching anything. Fixed:
- the card grew taller and moved up (240,320 480×160 → 240,296 480×172)
  and the rows re-seat inside it: row1 378→364, row2 428→414 (row labels
  keep their rect-centre y 386/436). Title bottom (AR box 353.8) now
  clears the row-1 rect top (364) by ~10 u — the overprint is gone;
- the next-hop pill moves OFF the card to BELOW it as the card's green
  takeaway tag: (770,330 w=300) → (480,502 w=278 h=54) — the AR label
  is 251.9 u + 22 = 273.9. Width AUTHORED from the calibration tables
  (the runtime measure hook does not fire in the guided step view — the
  nat s1 defect class); the gate's pill contract still checks it
  (251.9 + 22 ≤ 278). The tag is 7 u below the card bottom (468) and
  11 u above the stage edge (540), overlapping nothing;
- the three MStepFlood ALLOWED entries are NOT touched (s3 stays as
  listed L21 debt).
Re-shot s4 AR+EN (390×844 full viewport) + the card-and-tag zoom crop
per frame, all opened and re-read:
- `w2-rs-m-en-s4-390.png`: clean — title clear of the LAN row, the
  next-hop tag hangs clear below the card; tightest-label proof:
  `w2-rs-m-en-s4-zoom-table-nexthop.png`.
- `w2-rs-m-ar-s4-390.png`: clean — «جدول التوجيه» clear of
  «192.168.1.0/24 → LAN», «الخطوة التالية» tag clear below the card;
  tightest-label proof: `w2-rs-m-ar-s4-zoom-table-nexthop.png`.
MD5SUMS.txt refreshed (8 untouched frames kept, 4 new lines).
