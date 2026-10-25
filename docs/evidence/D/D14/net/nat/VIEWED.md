# nat scene — text-size raise to the 14.5 u floor (ORDERS 17:11 P1 bar)

Every PNG below was opened one by one at capture time (the Read tool),
not taken on faith. MD5s in MD5SUMS.md5. Build: fresh production build
of the commit tree, standalone server on :3000.

## The measurement instrument (documented, no product change)
nat is `phoneHidden: true` (meta.yaml, Omar 17:13) — below md the guided
scene is CSS-swapped for the phone note (pure CSS, concept-overlay.tsx
`max-md:hidden` / `md:hidden`). The scene IS in the DOM, so the shot
script (scripts/w3-nat-scene-shots.mjs) reverses the swap for the
capture only. Once the P1 row passes the flag comes off and the same
URL renders un-aided.

## What the shots prove (AR + EN, s1–s5, 390×844)
- s1: hint, the public-address chip on the lane, card title + 19 u
  PUB_IP + wrapped note — all ≥ 12 px rendered.
- s2: the three table rows (device name x28 + priv token END x360)
  at 14.5 u — the exact pair layout the law pins. No collisions.
- s4: the inverse rows «40001 → 192.168.1.10:51034» ×3 at 14.5 u,
  active row tinted — readable, clear of the pill edges.
- s5: the bounce label in its new free zone (x 250 / y 415 — the old
  x 205 / y 334 position crossed the gateway box, the trunk wire AND
  the stray chip), the stray chip, the rows, the caption.
- s3: the static furniture (hint, title, col heads, caption) at 14.5 u.
  The row-write frame is NOT PNG'd: the guided player's rAF never
  advances stepT in this build (the P0 terms SyntaxError breaks
  hydration — lead's lane per ORDERS 18:15), so the gated rows stay at
  w=0 at capture. Honest substitute: nat-s3-row-geometry.json — live
  DOM measurement mid-play (seek via the segmented progress, play,
  pause): priv ends 172.7 u, arrow 189.9..204 u, pub starts 215.5 u —
  clearances 17.2 / 11.5 u, zero collisions (the mW law model
  overestimates; the real render is wider-margin still).

## Tool reports (same folder)
- nat-vt.json — visual-truth, checked 20 (nat × 390,360 × ar,en ×
  s1–s5): clip 0, overlap 0, occlusion 0, chrome 0, TEXTSIZE 0,
  bidi 0, stageclip 0, codeorder 0.
- nat-d18-audit.json — the audit walk (lang en, 390×844): nat's row
  shows the phone-hidden note state (vw/vh 24, hOverflow 0); the
  scene numbers above carry the scene proof.

## Known cosmetic (batched, not blocking)
- The DWG-NET-06 footer bar overlaps the table card's bottom edge
  (site chrome, all concepts — the 16:58 batch).
- The shared Device labels stay authored 14 u (12.85 px at 390, 11.8 px
  at 360) — devices.tsx is shared kit; flagged for the lead's batch.
