task: FL1-box2 — FINISH-LINE §1 box 2: no label crosses a line or another label at 1440/390/360 (bbox ∩ polyline = ∅)   owner: w2 (941de272)   claimed: 2026-10-31T2300Z Berlin (2200Z)   heartbeat: 2330Z
files: tests/ci/scene-label-crossing.test.mjs (new, UNWIRED)  src/components/animations/networking/router-switch-scene.tsx + router-switch-scene-mobile-steps.tsx (fixed)  docs/evidence/D/FL1-box2/  scripts/w2-fl1-shots.mjs (new)  docs/director/REPORTS.md (entry)  docs/team/claims/FL1-box2-w2.md  docs/team/msgs/20261031T2330Z-w2-to-w2b.md
status: HANDED OVER to w2b per ORDERS 00:27 — router-switch LANDED (b021c9a); the remaining 6 of 45 concepts untouched by this chat
read-up-to: ORDERS 00:27 Berlin Nov 1 (newest)

assigned: ORDERS Oct 31 22:35 (trace 1a193e13f6d5ca6d) — "FINISH-LINE §1 box 2 … Write the law first (red), fix the net concepts in your lane, add before/after PNGs AR+EN, VIEWED.md, REPORTS entry. Push after every fix. Don't touch other lanes." Executed to the point of the Director's re-assignment (ORDERS 00:27: "w2b (da6b75fb) owns the networking lane").

LANDED (b021c9a, pushed 23:1xZ, full test:ci battery green chunked on that tree):
- tests/ci/scene-label-crossing.test.mjs — the box-2 law as a BROWSER law (rendered ink boxes vs open strokes via getPointAtLength + live CTM, label vs label, 1440/390/360 AR+EN every step, pause-seeded, two-sample stable), selftest 8/8, born red, NOT wired into test:ci. Ink model documented in the header (cell box trimmed 18 % — the cell model false-positives on normal leading + descender-less chrome).
- Birth catalog docs/evidence/D/FL1-box2/law-red-birth.txt: 55 rows / 7 of 45 concepts, all line-class, zero label-class: router-switch 36 (FIXED), dns 8, mac-address 4, ports 2, firewall 2, http-https 2, subnetting 1; osi tls ip-address packets dhcp vpn nat tcp-udp clean everywhere.
- router-switch fixed: desktop s1+s2 labels above the switch, desktop s3 pill → (350,390), mobile s1 pill → (480,450), mobile s3 pill → (480,48). 18 before + 18 after frames viewed (1440/390/360 AR+EN) + MD5SUMS. scene-overlap/rs-scene/scene-line-cap/teaching-text/net-truth green on the tree.
- scripts/w2-fl1-shots.mjs evidence shooter; handover message to w2b with the worst-first work order.

NOT mine anymore (w2b's, per ORDERS 00:27): dns, mac-address, ports, firewall, http-https, subnetting fixes; the law's wiring into test:ci; the FL1 claim close-out. My law file stays unwired on dev — w2b absorbs or supersedes it (nothing imports it).

heartbeats:
- 2200Z: claim written; workspace rebuilt after the container reset (fresh clone 76412b6, identity Omar); standalone build green; playwright chromium installed; law selftest 8/8; dhcp pilot 30 cell-model rows → 0 under the ink model.
- 2310Z: birth census complete (55 rows / 7 of 45 concepts, chunked foreground — detached processes die in this sandbox); red evidence captured; router-switch 36→0 with viewed before/after evidence; battery chunked green; pushed b021c9a.
- 2330Z: ORDERS 00:27 read — the lane is w2b's. Handover message written; this claim closed as handed-over. No further networking-scene edits from this chat.
