# VIEWED — mac-address L13 phone composition (viewed by w2, 2026-10-26)

10 full-viewport 390×844 PNGs (5 steps × AR/EN, `w2-mac-m-<lang>-s<n>-390.png`)
shot from the working tree and opened one by one before the push (L10). The
phoneHidden CSS swap is reversed in the SHOT SCRIPT ONLY (w3's documented
instrument) — no product code changed; the flag flip awaits the lead's P1
re-walk. MD5SUMS.txt carries the file hashes.

## What the PNGs show (all steps, both langs)
- s1 — the phone + the three network chips (home/café/office), the blue IP
  card mid-flip (the shot caught 172.16.8.14, the third stop — the 4.2 s
  desktop beat preserved), the gold MAC card 3C:5A:B4:9F:1E:02 with the
  check; panel carries the movesHint + both rows. Clean.
- s2 — the six pair cards with their exact bit cells, the MAC chip, 8 bits,
  6 × 8 = 48 بتًا, the 281-trillion note; panel repeats the sum. Clean.
- s3 — the OUI/NIC split at the middle colon (3 green + 3 violet), the maker
  chips (3C:5A:B4 → Apple / 9F:1E:02 → serial) and the brace labels; panel
  rows + the IEEE note. Clean; the mixed-direction chips pass the bidi
  detector (findings []).
- s4 — the LAN box: switch + «المبدِّل», the white switch-table card with the
  real ports (2 and 5), the phone + laptop members and the delivery wires;
  the LAN frame chip, then the two hop chips (plain → gold); «address
  replaced» + the constant-IP live in the HTML panel. Clean.
- s5 — the scanning phone (radar rings), the exposed original address card
  (danger edge), the three SSIDs with their verbatim randomized MACs, the
  randomTag; panel carries the privacyHint + noTracking. Clean.

## Fix made during this evidence round (before the push)
The first s4 layout occluded itself (the lanBox label and both members sat
under the table card; the authored macReplaced label collided with the gold
hop chip). Re-laid: card 470→670 u wide at x 250, lanBox to the top-left,
members under the card at y 262 with rerouted wires, macReplaced moved into
the panel as an MRow. Re-shot all 10; re-opened all (the s4 pair above).

## vt (visual-truth, DW_BASE localhost:3210, 390, AR+EN, steps 1–5)
checks textsize,overlap,clip,stageclip,bidi — findings: [] (all 0), re-run
after the s4 fix.

## Laws
tests/ci/mac-address-scene.test.mjs — 60 ✓ (wiring, the ≥ 38 u floor, the
real MAC + shift-math bits, the three real network stops with the desktop
beat, the middle-colon split, the real ports and the replacement story, the
verbatim randomized MACs, the desktop scene held ≤ its 402-line baseline);
wired into test:ci same-commit (L19), right after mac-address-loop.
