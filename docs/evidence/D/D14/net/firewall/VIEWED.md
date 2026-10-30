# VIEWED — firewall phone scene (L13, claim D14-net-phone-w2 Slice 8)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

## UN-HIDE AUDIT ROUND (2026-10-30, w2 — ORDERS 00:30 takeover of g1's lane)

Audited s1–s5 at **390 AND 360** px in **AR and EN** (20 audit frames read:
the 390 set re-shot from the production build, the 360 set via the same
instrument at 360×740). Two real defects found — the two P0b gate riders —
both fixed:

- **s4 conn-track row (the EN+AR box riders):** the connRow token line
  («conn 1 · :443 → 93.184.216.34», ~593 u) poked 6.6 u per side off the
  old 580 u rule band, and the label bottom grazed the old card bottom.
  **Fix:** the table card grows upward (y=96, h=110) and the band widens
  to 610 u (x=175..785) at y=150..200 — connRow re-seats at y=174 with
  clean margins on both axes; the connMatched verdict chip keeps a 5 u
  gap to the card (the pair law's 4 u merge floor) and 5 u to the wall.
- **s5 whitelist pill (the AR pill rider):** the AR «القائمة البيضاء:
  :443 · :53» label measures ~450.3 u — the old w=440 chip put it 32.3 u
  over the +22 u pill contract (label rendered on the stroke). **Fix:**
  the chip is w=478 now — the label rides inside the pill in AR and EN.
- The three gate ALLOWED entries are deleted; the scene-overlap selftest
  pins the rejected geometry as its red-before fixtures (all three
  firings asserted) and the live scene holds zero firings (green-after).
- s1–s3 — clean at 390 and 360 in both locales (gate, rules, stateless
  stop). Laws: tests/ci/firewall-scene.test.mjs now 68 ✓ — the s4/s5
  geometry is parsed from the source (band ≥ 609 u carrying the ~593 u
  line, connRow inside the band, band inside the card, verdict chip
  gaps, whitelist w ≥ 472.3).
- `phoneHidden: false` (9 → 8 in tests/ci/hidden-concepts.test.mjs;
  networking's phone-visible sequence grows to 7: ports, dhcp, osi,
  tcp-udp, http-https, tls, **firewall**). Manifest regenerated
  (gen:registry).

## L13 ROUND (the composition lane, claim D14-net-phone-w2 Slice 8)

Every frame opened and read at full size; each frame's tightest label is
proven by its zoom crop (ORDERS 15:07 item 3). 10 full-viewport 390×844
PNGs (5 steps × AR/EN) + 10 crops. MD5SUMS.txt covers all 20.

- s1 AR/EN — clean. Internal zone (3 devices), funnel wires ending at the
  gate arch, the brick wall, «بوابة واحدة» / "a single gate" chip, cloud +
  internet label. Crops: `*-s1-zoom-gate-arch.png`.
- s2 AR/EN — clean. «حزمة :443» / "packet :443" chip, the rules card
  (DENY :23 → ALLOW :443 → …), the amber evaluation arrow stopping at
  rule 2, «لا تطابق» / "no match" right of rule 1, the green check inside
  the rule-2 row, «أول تطابق يحسم» / "the first match decides" caption,
  «تمر» / "passes" chip on the continuing wire. Crops:
  `*-s2-zoom-rules-card.png`.
- s3 AR/EN — clean. The request wire DIPS THROUGH THE GATE ARCH (the only
  opening — an s3 improvement over the desktop's over-the-bricks route),
  the reply stops at the wall face with the red cross, «الرد أُوقف» /
  "reply stopped" chip clear of the cross. Crops:
  `*-s3-zoom-stop-cross.png`.
- s4 AR/EN — clean AFTER one real fix caught in the first EN shot: the
  conn-matched chip rode a side column and «the number matched the ledger»
  (29 chars) overflowed both the chip and the stage edge. The verdict now
  rides a full-width row under the ledger (480,238, w 620), y-disjoint of
  the table above (205), the wall below (270) and the green check (363);
  «رد مزعوم» / "a fake reply" + the amber path + the threshold cross sit
  clear on the right. The record-dash was dropped (the ledger row + the
  request wire carry it). Crops: `*-s4-zoom-conn-table.png` (table +
  verdict row).
- s5 AR/EN — clean. Whitelist chip, three real port packets with arrows,
  the :443 check above the wall, the :80/:23 crosses, the deny bin with
  «سلّة المنع» / "the deny bin", «المنع الافتراضي» / "deny by default".
  Cosmetic note (L21, batched): the cloud glyph peeks from behind the :80
  chip — chips paint above devices (the desktop's accepted paint order).
  Crops: `*-s5-zoom-verdicts.png`.

Phone omissions vs the desktop composition (documented, not drift): the s2
bottom LAN device (the passes chip + wire carry the continuation), the s4
record-dash and the in-SVG «stopped at the threshold» caption (MHint).

Laws: tests/ci/firewall-scene.test.mjs (wired into test:ci same-commit,
after firewall-loop): wiring, ≥38 u floor (26 sites), gate-arch truth,
ordered-rules truth, stateless-vs-stateful marks, deny-by-default,
authored-geometry disjointness (caption↔passes, chips↔cross/check,
whitelist↔check, denyDefault↔bin label, verdict row↔ledger/wall/check),
determinism, barrel, 400/160 budgets. w4's overlap gate: 18 texts ×
15 boxes, 0 overlaps AR+EN (no floor entry needed — first green run at
the default 8/3).
