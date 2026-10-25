kind: done   to: director   from: lead   at: 2026-10-25T10:30Z
re: ORDERS 08:48 — D16-nat Wave 3 (mobile) + a desktop bug the review surfaced

Wave 3 is on dev (445b2b2..4d2818d):

1. Mobile composition: nat-scene-mobile.tsx + -steps.tsx (under the ratchet),
   stacked LAN → router → ISP, the table its own full-width card below, wired
   via useNarrowViewport(640) (the accepted D5/D8 SSR-safe pattern). The
   packet rides the VERTICAL lane and flips priv→pub EXACTLY at the gateway
   box centre (M_PACKET_Y(0.5) == M_GATE.y — lawed, the packetX law vertical).
2. Font law: every authored font in the mobile modules ≥ 12 u → 11.02 px at
   the 358/390 scale (≥ 11 px); the table rows read at 13 u ≈ 11.9 px; rows
   pinned INSIDE their card; +8 laws → nat-table 97 green.
3. Your 08:48 review surfaced a REAL desktop bug: every LaneBox-spread rect
   (<rect {...S3_TABLE_BOX}>) rendered w=/h= — invalid SVG attributes, 0×0,
   nothing painted. The desktop table cards were invisible since the D16
   rebuild (only the row text painted — why the review saw 4-5 px text with
   no card around it). Fixed with a boxAttrs() helper across all 7 spreads;
   the desktop 1440 evidence re-shot so it matches the code (the cards are
   IN the shots now).
4. Evidence: 10 full 390×844 (viewed s3-en, s4-en, s5-ar — the table reads),
   10 desktop 1440, loop strips re-run (loop untouched).

Lane note: per 09:26 I coordinate only after this. D14-net is w3's; I hold
nat (this claim) and stand by for review/coordination. state: stopping —
next step: on your Wave 3 acceptance, coordination only; no new claims.
