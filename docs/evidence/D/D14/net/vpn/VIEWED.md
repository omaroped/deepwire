# VIEWED — VPN L13 phone composition (viewed by w2, 2026-10-26)

10 full-viewport 390×844 PNGs (5 steps × AR/EN, `w2-vpn-m-<lang>-s<n>-390.png`)
shot from the working tree and opened one by one before the push (L10). The
phoneHidden CSS swap is reversed in the SHOT SCRIPT ONLY (w3's documented
instrument) — no product code changed; the flag flip awaits the lead's P1
re-walk. MD5SUMS.txt carries the file hashes.

## What the PNGs show (all steps, both langs)
- s1 — the café zone (snoop eye + label above the laptop, router top-right),
  the company zone with the internal server, the red public wire and the
  exposed packet chip in full: `10.0.5.7 → 10.0.1.20 · GET /report`; panel
  carries the openHint + seesEverything. Clean.
- s2 — the nest: outer packet card (destination row = the GATEWAY
  203.0.113.7), the original packet asleep inside (destination row = the
  server 10.0.1.20), the nested note, the wrapped glyph riding out; panel
  rows pair outer→gateway / inner→server. The AR destination rows ride Lbl
  (see fixes). Clean.
- s3 — the continuous encryption band (24 stripes, no gap) between your
  device and the VPN gateway, the wrapped packet riding inside, the snoop
  below seeing «بايتات مبهمة فقط / scrambled bytes only». Clean.
- s4 — the company boundary; the wrapped packet arrives, the wrapper-removed
  card (green check), the original forwarded with its 10.0.1.20 chip, the
  reply returning wrapped along the dashed violet wire. Clean.
- s5 — the wide map: Remote Access band (traveler laptop) + Site-to-Site
  band + the whole-branch box on the left, the company card (server + db) on
  the right, both tunnels wired in; «on the same network» between the bands;
  panel pairs both kinds. Clean.

## Fixes made during this evidence round (all before the push, re-shot)
1. s1: the snoop eye/label crowded the laptop glyph — eye+label up, laptop
   down (y 220→258, label 296→334).
2. s4: the 10.0.1.20 chip overlapped the wrapper-removed card — card up
   (y 168→136), chip down (222→246).
3. s5: the EN travelingEmployee label clipped at the stage's left edge —
   removed from the SVG (the panel's MRow pairs Remote Access ↔
   travelingEmployee); sameNetwork nudged 278→270 off the band edge.
4. s2 (the bidi lesson): the AR-first destination rows rode raw `<text>`
   and resolved dir=ltr — two vt bidi findings. They now ride `Lbl` (the
   scene-text machinery); vt re-run: findings [] across all six checks.

## vt (visual-truth, DW_BASE localhost:3210, 390, AR+EN, steps 1–5)
checks textsize,overlap,clip,stageclip,bidi — findings: [] (all 0), after
fix 4.

## Laws
tests/ci/vpn-scene.test.mjs — 51 ✓ (wiring, the ≥ 38 u floor, the real
exposed packet, the honest nest gateway≠server, the 24-stripe no-gap band,
the complete unwrap story, both tunnel kinds, determinism, barrel re-exports);
wired into test:ci same-commit (L19), after tcp-udp-scene.
