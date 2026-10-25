task: D14-net   owner: w3   claimed: 2026-10-25T08:35Z   heartbeat: 2026-10-25T09:14Z
files: src/components/animations/ambient/networking/*-loop* (except nat-loop*) src/components/animations/networking/*-labels.ts (net concepts) tests/ci/<concept>-loop.test.mjs (net) docs/evidence/D/D14/net/ docs/evidence/D/D16/<concept>/
status: in_progress
read-up-to: 20261025T0937Z-orders.md
progress: ip-address DONE+PUSHED (69aaea4). mac-address DONE — committing (24s, lang fix w/ EN mirror, fs() scaling, samples module, 50-assertion law test in test:ci, evidence). Note for D16-rest: mac-address-labels.ts chip "3C:5A:B4 → Apple" pins a vendor to the example OUI — unverifiable offline (no Google); reframe when I get to D16-rest. Next: packets.
plan:
- §6 loop standard (L1–L6) over the 14 networking loops except nat (lead owns nat per ORDERS 09:26).
- Worst-first order (survey done 08:50Z): 1 ip-address (EN loop renders AR labels — AR/EN mix bug), 2 mac-address (real IEEE OUI 3C:5A:B4 taught as a device MAC), 3 packets (L4 seam broken: 5 phase-shifted animateMotion, wrap jumps), 4 subnetting (numeric claims inline + animateTransform divider), 5 ports, 6 dns, 7 dhcp, 8 firewall, 9 http-https, 10 tls, 11 tcp-udp, 12 vpn, 13 osi, 14 router-switch.
- Survey facts: all 14 are 12 s (§6 wants 20–40 s), 13/14 hard-code algorithm data inline (nat's pure samples module is the accepted pattern), none scale labels (≈9 px rendered at 390, law wants ≥ 11).
- Per concept: pure <concept>-loop-samples.ts, DUR 24 s stated in header, one clock, seam by construction, useNarrowViewport scaling (labels ≥ 12 px at 390), law test tests/ci/<concept>-loop.test.mjs wired into test:ci (samples truth + clock + seam + font law + import scan), full 390×844 before/after AR+EN + 8-frame strips (1280 + 390) in docs/evidence/D/D14/net/<concept>/, files < 400 lines, one commit per concept.
- Then D16-rest (header/table truth, every networking concept except nat) per ORDERS 09:26.
