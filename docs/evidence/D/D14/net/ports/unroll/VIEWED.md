# ports unroll evidence — P0b-unroll scene 2 (ORDERS 2026-10-30 02:50, w4)

Shot at 390×844 (IHDR + md5 checked) via scripts/d14ports-unroll-shots.mjs
(SHOT_BASE_URL against a local dev server, dev indicator CSS-hidden,
terms-accept force-clicked). BEFORE = the landed pre-unroll state (16 skips);
AFTER = the unrolled state (pin 120 → 108). One pair per step, AR + EN.

w4 VIEWED every pair in contact-sheet-before-after.png (2098×3578) and every
AFTER frame in contact-sheet-unroll.png (2098×1796) at 100% — notes per step:

ports-s1-ar/en — cloud → one device, the 192.168.1.10 chip, three colour
anchors + flow dots, panel legend swatches — before/after pair diff 0.0115%
(AR, 38 px, one wire-flow animation-phase artifact) / 0.0000% (EN): identical.
The s1 map (inline colour-anchor array) resolved GATE-side — no visual change.

ports-s2-ar/en — the 16-cell bit grid (all zeros at step entry), the climbing
counter at 0, the range rail — AR/EN pairs 0.0000%: identical. The grid rect +
digit text + counter stay HONEST skips (runtime-animated via stepT; documented
in the ratchet comment) — nothing static can model them without guessing.

ports-s3-ar/en — the four famous doors: the right-edge colour dots are GONE
in the after pair (law 6: a glyph on a card; the row already carries its
colour in the port number + border). Pair diffs 0.0453% both locales — the
dot pixels only. The in-gate red-before fixture restores one dot and the
glyph law fires on it (Dot@856,166 inside rect@60,124 840×84).

ports-s4-ar/en — the two socket cards: the الخادم/Server and العميل/Client
name labels moved 100 → 140 (the box hung ~19 u past the card's left edge at
x=100; pair diffs 0.18–0.20% = the label move only). The ip/port chips, the
two full-socket chips and the fixed/ephemeral tags are unchanged — the gate's
phantom socket findings (chips "at y=84") were the parseAttrs mis-model, dead
since the strict forward; the real geometry was already clean.

ports-s5-ar/en — returning packet :51234, three delivery lanes, OS registry —
AR/EN pairs 0.0000%: BYTE-IDENTICAL. The Dispatch map was statically unrolled
to the same geometry at literal coords (170/480/790) with direct L.* labels —
render-identical by construction and now proven by md5 equality.

no dev overlay / error overlay in any shot. The teaching-panel body clips at
the 844 px fold in BOTH sets equally (page scroll — same as the accepted
landing evidence; not a regression of this commit).

pixel-diff method: PIL ImageChops.difference, any channel > 8/255, fraction
of 329,160 px — computed by the evidence sub-agent; the two corrupt AR
before-captures from the crashed first run (75.8%/72.1% whole-screen) were
QUARANTINED and re-shot from the true pre-unroll state (git stash of the
scene file) before this sheet was built — the diff table above is the
re-shot truth.
