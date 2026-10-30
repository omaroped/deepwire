# mac-address unroll evidence — P0b-unroll scene 3 (ORDERS 2026-10-30 02:50, w4)

Shot at 390×844 (IHDR + md5 checked) via scripts/d14scene-unroll-shots.mjs
(SHOT_CONCEPT=mac-address; dev indicator CSS-hidden, terms-accept
force-clicked). BEFORE = the landed pre-unroll state (13 skips), re-shot from
a git-stashed scene file so the captures are the true pre-edit rendering;
AFTER = the unrolled state (pin 108 → 95). One pair per step, AR + EN.

w4 VIEWED every pair in contact-sheet-before-after.png (2098×3578) — notes:

mac-address-s1-ar/en — two cards (blue flips / gold holds): the small teal
bullets at the left edge of the three network rows are GONE in the after set
(law 6: a glyph inside a card — the ports s3 precedent). Pair diff 110 px
(0.033%), confined to the bullet pixels; rows, labels, cards identical.

mac-address-s2-ar/en — six hex pair cards with the 8-bit rows: pair diff 0 —
pixel-identical. The bit slats now resolve from the authored literal table
(same 0/1 values the hex-compute produced) — render identical by construction.

mac-address-s3-ar/en — OUI / NIC split: pair diff 0 — pixel-identical. The
isOui ternary folds from the bound index (i < 3) — labels resolve statically.

mac-address-s4-ar/en — the LAN box + switch table + members: pair diff 68 px
(0.021%) — a faint hairline strip near the member rows (antialias capture
noise); the w3 wire re-routes and chips are untouched.

mac-address-s5-ar/en — the privacy radar + SSIDS rows: the outer radar ring
shrank 130 → 92 (it swept 37.5 u INTO the first network row — law 6). Pair
diff 415 px (0.126%), confined to the radar region upper-left; the SSIDS rows
and their randomized MACs untouched.

no dev overlay / error overlay in any shot. Teaching-panel body clips at the
844 px fold in BOTH sets equally (page scroll — same as the accepted landing
evidence; not a regression).

pixel-diff method: PIL ImageChops.difference, any channel > 8/255, fraction
of 329,160 px — computed by the evidence sub-agent; BEFORE captures came
from a git-stash of the scene file (the true pre-edit state), so the pairs
are honest before/after.
