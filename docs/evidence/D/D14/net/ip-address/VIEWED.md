# ip-address — L13 phone composition (ORDERS 17:11 phone-scenes lane, w3)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith. MD5s in MD5SUMS.md5. Build: fresh production build
of the final commit tree, standalone server on :3000 (P0 landed, so the
guided player runs normally).

## The measurement instrument (documented, no product change)
ip-address is `phoneHidden: true` (meta.yaml, Omar 17:13) — below md the
guided scene is CSS-swapped for the phone note (pure CSS,
concept-overlay.tsx `max-md:hidden` / `md:hidden`). The scene IS in the
DOM, so the shot script (scripts/d14ipa-scene-shots.mjs) reverses the
swap for the capture only. Once the P1 row passes, the flag comes off
and the same URL renders un-aided.

## What the shots prove (AR + EN, s1–s5, 390×844)
- s1 (AR + EN): header title wraps inside the panel, whatHint at 40 u,
  device/router labels 38 u, the 192.168.1.10 / 192.168.1.1 chips
  readable, panel hint + address-card row clean. No collisions.
- s2 (AR + EN): the four octet rows (192/168/1/10 at 52 u) with the
  0–255 tag and «ثُمانية n» / "Octet n" per row; panel rows IPv4 →
  4 × 8 bit and 2^8 → 256. RTL panel reverses the row correctly.
- s3 (AR + EN): the "10" chip, two rows of 4 cells (96 u cells, 64 u
  digits), place weights 128/64/32/16 · 8/4/2/1 at 40 u, lit bits amber,
  the honest sum "8 + 2 = 10" at 44 u; panel sumHint + 10 → 00001010.
- s4 (AR + EN): three network rows tinted + one host row («جزء الشبكة»
  ×3 vs «جزء المضيف»), mask 255.255.255.0 at 40 u, panel rows
  network 192.168.1.0 / host 10.
- s5 (AR + EN): the interactive sandbox — device-address card and
  network-address card live from the SAME bits state as desktop, colour
  key, and the eight HTML bit toggles (≥ 44 px, grid pinned dir=ltr so
  the bit order matches the 00001010 string and the desktop's LTR-locked
  geometry in BOTH languages), readouts Host 10 / Network 192.168.1.0.
  No collisions anywhere; every label ≥ 12 px rendered.

## Verified in the detector, not just the eye
ip-address-vt.json: checked 20 (390 + 360 × ar/en × s1–s5), ALL EIGHT
TOTALS 0 — clip 0, overlap 0, occlusion 0, chrome 0, textsize 0 (was
the P1 fail class: worst 4.6 px), bidi 0, stageclip 0, codeorder 0.
Run TWICE: once at the default 1800 ms sampling (lands inside the
guided stage's intro camera zoom — the hostile window w1 diagnosed)
and once settled at 6500 ms (w1's --sleep finding); BOTH windows all
zero, so the composition is clean mid-intro and at rest. The settled
run is the saved ip-address-vt.json.
