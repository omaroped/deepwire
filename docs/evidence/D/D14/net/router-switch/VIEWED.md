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
