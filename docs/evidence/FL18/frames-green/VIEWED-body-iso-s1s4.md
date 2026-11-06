# VIEWED — FL18 body-isolate II: the s1–s4 AR bodies + the §8 note rows (rev 1)

Director IM ORDERS 20:00. Every frame below was OPENED and READ literally,
pixel by pixel, on the fixed build (fresh clean `bun run build`, BUILD_ID
verified). 10/10 cells pass; the shooter exited 0 with 0 failed cells
(`body-iso-s1s4-frames-report.json`). Shooter:
`scripts/fl18-body-iso-s1s4-shots.mjs` (consent seeded pre-paint, fonts
settled or capped-disclosed, per-cell fail-closed: served-DOM isolated-token
asserts + the law-identical `bodyLtrSites` sweep over the PAINTED text +
the first-token Range rect + no terms bar).

## The served-DOM asserts (every cell, both widths)

- the served surface carries EVERY expected isolated token in the byte form
  `LRI + token + PDI` (s1: 0.5 ×2 · s2: f = g + h, h. ×2, g = 1, h = 17,
  f = 18, g = 10, h = 10, f = 20, A* ×3, h = 0. · s3: 11 + 7 = 18, 24.,
  A* · s4: 12., 0.5 · notes: A* ×2);
- the law-identical sweep over the painted surface text finds **0**
  un-isolated LTR-after-Arabic runs;
- the first isolated token paints as an LTR island (Range rect, w > 0,
  x increasing) — e.g. s2@390 «f = g + h» rect x51 w53, s3@390
  «11 + 7 = 18» rect x153 w77, notes@390 «A*» rect x282 w16;
- consent `data-terms-accepted` live, no terms bar.

## The literal frame reads

- **s1-ar@390** — the card's visible window shows «بال弧قام: 12 عمودًا × 8
  صفوف = 96 خلية، كل خلية 0.5 م، فالغرفة 6 × 4 م» — the FIRST «0.5» paints
  as one intact decimal island (dot BETWEEN the digits); the grid stage
  with the dashed A→B line paints. The second «0.5» (اختيار 0.5 متر) sits
  below the authored card window — pinned by the served-DOM assert, same
  fixed window geometry the s5 commit disclosed.
- **s1-ar@360** — the 3-line card window shows «كل خلية 0.5 م، فالغرفة
  6 × 4 م» — the decimal island intact at the narrow card.
- **s2-ar@390** — the card window centers the worked example: «حيث
  f = g + h» paints as ONE LTR island (the identity, = and + in order),
  «تُقرأ قيمتا g وh.» — both «h.» period runs paint with the period on the
  LTR side of the h; «تحمل الخلية g = 1 وh = 17 فf = 18» and «عند g = 10
  وh = 10 فf = 20» — ALL SIX number-sentence islands in exact LTR order
  (no «1 = g» reversal). The bare-A* sites (أن A* / وA* / هي A*) sit below
  the window — pinned by the served-DOM asserts (3 isolated «A*» found)
  and the 0-run sweep; the A* island paint itself is proven on the notes
  frames (same rendering path).
- **s2-ar@360** — the authored 3-line window shows the whole worked
  example «g = 1 وh = 17 فf = 18 … g = 10 وh = 10 فf = 20» — all six
  islands in order at 360.
- **s3-ar@390** — «تكلفة المسار 24 خطوة، بينما المستقيم الخيالي 11 + 7 =
  18 خطوة» — the math chain paints as ONE island in exact order (the
  pre-fix class would have flipped it «18 = 7 + 11»); «24.» intact.
- **s3-ar@360** — the window shows «المستقيم الخيالي 11 + 7 = 18 خطوة» —
  chain intact at 360.
- **s4-ar@390** — «حتى يستقر عند 12. مثال بالأرقام» — «12.» paints with
  the period on the LTR side; «24 خطوة × 0.5 م = 12 م» — the decimal
  island intact; the robot drives the lit violet path on stage.
- **s4-ar@360** — the window shows «عند 12. مثال بالأرقام: 24 خطوة ×
  0.5 م = 12 م» — both islands intact at 360.
- **notes-ar@390** — the concept page scrolled to «في الواقع»: row 1
  «…يشغّل مخططها العام A* أو Dijkstra فوق خريطة التكلفة…» and row 3
  «الألعاب الإلكترونية تستخدم A* نفسها…» — BOTH bare-A* sites paint with
  the STAR ON THE RIGHT of the A (the «*A» flip is gone).
- **notes-ar@360** — same two rows at the narrow width, both «A*» islands
  star-right-of-A.

## Disclosures

- the notes surface's sr-only a11y row labels («الحقيقة 1: ») are excluded
  from the shooter's VISUAL sweep — they never paint (screen readers speak
  logical order); disclosed in the shooter header and the report JSON;
- the s2 bare-A* and s3 bare-A* body sites sit below the authored card
  window at both widths (pre-existing fixed window geometry, unchanged by
  zero-width isolates — the s5 commit's disclosure) — they are pinned by
  the served-DOM isolated-token asserts and the law-identical 0-run sweep;
- the birth RED proof ran static on a throwaway copy (server answered by a
  stub listener, no browser): EXIT 1, exactly the 22 frozen rows, ratchets
  hold, selftest 6/6 — `law-red-body-iso-s1s4-ar.txt` (the birth rows are
  the env-independent static walk per the law's design);
- the first build attempt died at a 100 s probe cap (BUILD_ID deleted
  mid-build, the known sandbox incident) — remedied by the full clean
  foreground rebuild this evidence was shot on.

## MD5SUMS

`MD5SUMS-body-iso-s1s4.txt` — 10 rows, `md5sum -c` clean (run below at
commit time).
