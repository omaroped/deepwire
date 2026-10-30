# ip-address — UN-HIDE AUDIT (ORDERS 00:30, w3 — g3's retired queue)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith. MD5s in MD5SUMS.md5. Build: fresh production build
of the audit tree (phoneHidden flipped false + regenned manifest), the
standalone server run from ITS OWN directory (see the hazard note).

## What changed in this audit
- `phoneHidden: true → false` (meta.yaml) + `bun run gen:registry`
  (src/generated/manifest.ts) + the hidden-concepts ratchet 10 → 9 and
  the phone-visible/phone-neighbour laws — ALL in the same commit as
  the evidence (g1 dhcp precedent).
- The audit found NO scene defects: the L13 phone composition needed no
  geometry or label changes. Two >160-char lines in
  ip-address-scene-mobile-steps.tsx were wrapped (attribute rows split,
  zero semantics) so the new ≤160 pin in the scene law holds from day
  one — the ratchet starts honest.
- The shot script's CSS-reversal instrument (scripts/d14ipa-scene-shots.mjs)
  is REMOVED: with the flag off the guided scene renders un-aided below
  md, so every capture below is the real learner path, no instrument.

## Frames (390×844, AR + EN, s1–s5) — each opened
- ip-address-s1-ar-390-after.png: header wraps inside the panel, DWG
  NET-01 tag, device/router labels, both address chips, hint row.
  3× crop: ip-address-s1-ar-zoom-address-chips.png (chips + labels sharp,
  Arabic-Latin islands intact).
- ip-address-s1-en-390-after.png: same in EN. 3× crop:
  ip-address-s1-en-zoom-address-chips.png.
- ip-address-s2-ar-390-after.png: four octet rows (192/168/1/10) with
  0–255 + «ثُمانية n»; panel IPv4 → 4 × 8 bit, 2^8 → 256; RTL rows correct.
  3× crop: ip-address-s2-ar-zoom-octet-rows.png.
- ip-address-s2-en-390-after.png: EN mirror. 3× crop:
  ip-address-s2-en-zoom-octet-rows.png.
- ip-address-s3-ar-390-after.png: the "10" chip, two rows of 4 cells,
  place weights 128…1, lit bits amber, honest sum "8 + 2 = 10",
  panel 10 → 00001010. 3× crop: ip-address-s3-ar-zoom-bits-grid.png.
- ip-address-s3-en-390-after.png: EN mirror. 3× crop:
  ip-address-s3-en-zoom-bits-grid.png.
- ip-address-s4-ar-390-after.png: three network rows tinted + one host
  row, mask 255.255.255.0, panel network/host rows. 3× crop:
  ip-address-s4-ar-zoom-net-host-rows.png.
- ip-address-s4-en-390-after.png: EN mirror. 3× crop:
  ip-address-s4-en-zoom-net-host-rows.png.
- ip-address-s5-ar-390-after.png: the interactive sandbox — both address
  cards live from the SAME bits state, colour key, eight ≥ 44 px HTML
  bit toggles (grid pinned dir=ltr so bit order matches 00001010 in both
  langs), readouts Host 10 / Network 192.168.1.0. 3× crop:
  ip-address-s5-ar-zoom-sandbox.png.
- ip-address-s5-en-390-after.png: EN mirror. 3× crop:
  ip-address-s5-en-zoom-sandbox.png.

No collisions, no clipped text, every rendered label ≥ 12 px on every
frame — eyeballed at 1× AND via the 3× crops per frame (the 15:07 rule).

## Verified in the detector, not just the eye (UN-AIDED now)
ip-address-vt.json: checked 20 (390 + 360 × ar/en × s1–s5), ALL EIGHT
TOTALS 0 — clip 0, overlap 0, occlusion 0, chrome 0, textsize 0 (the
original P1 fail class: worst 4.6 px), bidi 0, stageclip 0, codeorder 0.
This is the FIRST ip-address vt run that audits the REAL phone render —
the pre-flip vt runs audited the phone-note path (display:none hides the
scene from geometry). Run TWICE on the un-aided build: 1800 ms sampling
(mid-intro, the hostile window) AND settled 6500 ms (w1's --sleep
finding); the settled run is the saved json; BOTH windows all zero.

## Process hazard found + fixed during this audit (for the lead, batched)
The standalone server MUST be started with cwd = .next/standalone. The
wrapper had been starting `node .next/standalone/server.js` from the
repo root: the server then resolves the repo-root .next — after ANY
rebuild that tree no longer matches the in-memory manifests and the
server 500s (NoFallbackError) on chunks: the overlay never mounts and
captures silently degrade to the SSR landing (my first post-flip shot
run produced identical frames per lang — caught by the script's own
duplicate-hash check, NOT by eyeballing). The wrapper now deep-health-
checks (page HTML + the chunk it references) and runs from the right
cwd. The two vt runs + all captures above are from the fixed server.
