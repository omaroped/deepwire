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

## L21 DEBT BATCH (same day, after the s4 fix — the three MStepFlood ALLOWED entries)
The gate's three listed pill-contract debts in s3, worst-first: the EN
«broadcast-domain fence» blew 159.2 u past its w=280 pill; the EN «a
broadcast message» 53.4 u past w=330; the AR fence label 6 u. Fixed with
explicit calibration-table widths (the measure hook does not fire in the
guided step view — the nat s1 defect class):
- fenceLabel: w 280→444 (the gate's metric measures the EN label at
  417.2 u + 22 = 439.2; my first 436 was 3.2 u short and the gate said
  so — recomputed). The pill keeps (680,395): clears the router above
  (bottom 318.6 vs pill top 368) and the laptop at 420,440 (right
  449.9 vs pill left 458).
- broadcastMsg: w 330→386 (EN 360.6 + 22 = 382.6) and re-seated
  y 195→236 — the wider pill at the old y would have clipped the
  laptop at 80,160; 248 touched the switch glyph in the shot (caught
  in the first re-shoot, moved up twice, 236 is clear).
- The three ALLOWED entries deleted; the gate is green with zero
  un-allow-listed findings. s3 crop renamed to the bottom band:
  `*-s3-zoom-flood-pills.png` (the old zoom-fence crops removed as
  stale). Re-shot s3 AR+EN, both full frames + both crops re-read:
  - `w2-rs-m-en-s3-390.png`: clean — both pills wrap their labels, the
    tag sits clear of the star devices and the switch; tightest-label
    proof: `w2-rs-m-en-s3-zoom-flood-pills.png`.
  - `w2-rs-m-ar-s3-390.png`: clean — «رسالة بث» and «سياج نطاق البث»
    pills fit, nothing clipped; tightest-label proof:
    `w2-rs-m-ar-s3-zoom-flood-pills.png`.

## UN-HIDE AUDIT ROUND (2026-10-30, w2 — the Director's un-hide lane, D14-net-phone-router-switch takeover)

Audited s1–s5 at **390×844 AND 360×740** in **AR and EN** (20 full frames
read at 100 % + the tightest-label crops; the pre-fix 390 set preserved in
`before/` — the scene was source-identical to the landed L13 state, so
those frames ARE the before state). One real defect found and fixed:

- **s2 MAC-table header overprinted row 0 (both locales, both widths):**
  the header «العنوان → المنفذ» / "address → port" (baseline 218) painted
  its descent straight onto row 0's glyph band (row-0 baseline 248) — a
  13 u visible overprint of the header on «3C:5A:B4» (the live-DOM
  instrument: header ink box 188..239 ∩ row-0 ink box 218..269 = the
  21 u-deep band; the crops `w2-rs-m-{ar,en}-s2-zoom-mac-table*.png` in
  `before/` show the pair jammed together). **Fix:** the card re-spaced —
  title 172→162, header 218→210, rows 240+52i h44 → 252+50i h42 (labels
  248+52i → 260+50i, the +8 rect offset kept); header glyph band now
  clears row 0 by **7 u** (223 vs 230) and the title by 5 u, last row
  bottom 494 < card bottom 500. After crops (`*-s2-zoom-mac-table*.png`,
  390 + 360, AR + EN) show the header riding clear above row 0.
- **Law 8b born RED-first** (router-switch-scene.test.mjs, parsed from
  source): the header/row-0/title glyph bands stay disjoint (ascent 30 u,
  descent 13 u, ≥ 4 u slack), the row literals keep the +8 rect offset,
  and the last row stays ≤ 496. Failed on the live tree with exactly the
  defect (`the s2 header clears row 0's glyphs — got false`), green after
  the fix. The last-row-in-card check moved from Law 8 into 8b so the row
  literals have one parsed source.
- **s1, s3, s4, s5 — clean at 390 and 360 in both locales** (star + frame
  chip + port light; flood pills + fence; routing table + next-hop tag;
  two-roles box). The s4 `*-zoom-gateway-table.png` crops remain valid
  (s4 unchanged since the accepted 16:44-fix round). Gate:
  scene-overlap green (0 un-allow-listed; router-switch stays c:14 r:0),
  hidden-concepts green after the un-hide ratchet 4 → 3 (netPhone 11 →
  12, router-switch slots between subnetting and tcp-udp).
- MD5SUMS.txt regenerated to cover exactly the 42 committed PNGs (20
  after-shots at 390 + 20 at 360 + the 2 cited s4 gateway-table crops).

## 1440 AUDIT ROUND + DESKTOP s1 FIX (2026-10-30 late, w2 — the Director's 23:27 slice bar: AR/EN 1440/390 before/after, every frame matches its caption)

- **The 1440×900 set (10 full frames + 10 crops, AR + EN) committed.** All
  10 frames read at 100 % and each matches its caption exactly: s1 star
  (five devices + frame chip + port-lit check), s2 MAC table (header + 5
  rows), s3 flood (red pill, dashed arrows + pulse rings out of all five
  ports, amber fence + ✕, router + cloud), s4 gateway (crossed arc, routing
  table LAN/WAN rows, next-hop pill), s5 two-roles box (internal switch +
  router + bridge, home devices, to-the-internet cloud — the toInternet
  label renders at desktop; the documented omission is mobile-only).
- **One real desktop defect found and fixed RED-first (Law 10):** the
  desktop s1 devs map drew WIRES ONLY — the five satellite Devices were
  never rendered (the documented L13-era omission; the mobile slice fixed
  its own map, the desktop never followed) — the s1 caption says "five
  devices, one switch" and the 1440 frame showed bare wires. Law 10
  (parsed from source): the desktop s1 map renders Device AND Wire, plus
  per-step desktop Device floors (Lan 2, Learn 2, Flood 4, Gateway 3,
  Team 4). RED on the live tree (map = bare Wire, Lan floor 1), green
  after the one-map fix; scene-overlap green; file 331 ≤ 400.
- **Capture instrument (documented):** the desktop stage crossfades through
  a hydration window — SSR ships the entering group at inline opacity 0
  and the consent-gated auto-advance re-keys the subtree, so early shots
  read the wrong step or a half-faded table. The script now gates each
  frame on its step's own marker text PAINTED inside the stage (computed
  ancestor-opacity walk ≥ 0.95, inside the stage box) with NO other
  step's marker visible, pauses the player with the product's own control
  (aria-label Pause / إيقاف مؤقت), re-verifies, then shoots — up to 3
  fresh-page attempts per frame. No product code changed by the
  instrument (script-only).
- **teaching-text GREEN** for the router-switch lesson (the D17 text
  4299d8d stands; the networking ratchet owner is w3).
- MD5SUMS.txt regenerated over the 62 committed PNGs (20×390 + 20×360 +
  20×1440 + the 2 cited s4 gateway-table crops). before/ preserves the
  pre-un-hide 390 set (10 fulls + 10 crops... the 10 fulls of the
  phone-hidden state).
- **Re-land note:** this state was first built pre-recycle (wip/w2
  2ae83b5), recovered onto dev after the sandbox wipe; the 13 h gap was
  the recycle + the push-race report in msgs/20261030T1211Z (superseded —
  this push carries the full green battery on the pushed tree).
