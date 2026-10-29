task: P0b — the containment law (ORDERS 2026-10-26 16:49 Berlin; round 2 per ORDERS 2026-10-29 16:44 (a)(b)(c))   owner: w4   claimed: 2026-10-26T1600Z   heartbeat: 2026-10-29T1705Z
files: tests/ci/scene-overlap.test.mjs (extended in place — one gate, six laws)
status: round 2 DELIVERED — the gate now HOLDS THE RED on every Director-flagged rejection (test:ci red BY ORDER until w2/w3 fixes land); 17/17 selftests green, each firing pinned
round 2 (ORDERS 2026-10-29 16:44), all three items:
  (a) DONE — the two vpn EN s4 entries DELETED from ALLOWED (an allow-list must never absorb rejection debt). The gate holds red on the live vpn s4 pill contract (26.2u over) and MRow overflow (23px). Red-before selftest asserts the firings are UN-allow-listed.
  (b) DONE — CONTAIN_TOL 16 → 4. By-eye-passed riders became NAMED allow-list entries (why+owner+deleteWhen): tcp-udp s3 banner 13u (the "passed twice" string), firewall connRow 6.6u, http-https scrambled 7.6/9.8u, mac tableRowLaptop 7.6/9.8u.
  (c) DONE — skipped-sites ratchet pinned at 142 (the count grew 111 → 198 when P0b landed; it may only go down now). Root cause of the bloat found and fixed: parseAttrs kept the QUOTES on Device kind="laptop", so every literal Device missed DEVICE_EXTENTS and skipped FOREVER — 66 sites resolved (96 → 162 boxes checked; 198 → 208 → 142 skipped). SCENE_OVERLAP_VERBOSE=1 prints the per-scene skip map (why-tagged) for the next resolution round.
  step-final pill/chip label positions (the (c) second half): the nat PUB_IP chips now resolve their real label (resolver fix: bare string consts in attr path — label={PUB_IP} was modeled as the literal «PUB_IP»), and three new laws extend coverage to what text passes cannot see:
    4. SSR-FLOOR — an auto-width chip paints a 46u pill until the client measure lands; nat s1/s2 proved the transient is screenshot-real (nat-s1-ar-zoom.png: ~76u of «203.0.113.7» in the 46u pill). Fires: nat MStepOne+MStepInside, en+ar (57.3u over).
    5. CONTAINER PAIRS — card/pill boxes must nest or keep ≥4u clearance (partial overlap or sub-TOL gap = finding; locale-neutral, run at EN). Fires: packets s5 «حزمة بديلة» pill 80×15u INTO the timeout card + the retransmit↔replacement pills merged at 2u; router-switch s4 «الخطة التالية» pill 100×37u INTO the routing-table card (the flagged defect).
    6. GLYPH-ON-CONTAINER — icon-class glyphs (Check/Cross/timer dots) must not sit on or cross cards/pills. Fires: packets s5 timer dot ON the «مهلة… لا حزمة #3» card.
  the RED list this commit holds (15 live findings — all rejection debt, none allow-listed):
    vpn MStepUnwrap en: pill contract 26.2u + MRow 23px (ORDERS 16:49 L11)
    nat MStepOne/MStepInside en+ar: SSR-floor 57.3u (ORDERS 16:49 L10 nat s1/s2)
    packets MStepLoss en: pill-in-card 80×15u + 2u merged pills + dot-on-chip + dot-on-card (ORDERS 16:44 L10 packets s5)
    router-switch MStepGateway en+ar: routeRow1/2 pokes 15.6u + pill-in-card 100×37u (ORDERS 16:44 L10 router-switch s4 — rejected frame, nothing absorbs its debt)
  by-design geometry the new laws see in Director-ACCEPTED frames is NAMED, not silent: dhcp bullet/check badges, firewall rule check, mac legend dots + corner check, http/vpn tunnel badge chips, subnetting chip/dot, tcp-udp Cross body-graze sibling, vpn Law-7c check inside the unwrap card, ports AR label graze + vpn café/router graze (found by the Device fix — first time literal devices are checked).
battery at this commit: typecheck/lint/scan-smil/test:lazy green; test:ci 123/124 files green, scene-overlap RED by order (16 findings above). w2's vpn/packets/router-switch fixes + w3's nat fix turn it green again.
no-browser note: unchanged — source-based extractor, no jsdom/resvg.
next: hold for w2/w3 fixes; delete nothing — the red clears itself when their findings disappear; then re-pin the ratchet lower if the Device/map unroll rounds continue.
