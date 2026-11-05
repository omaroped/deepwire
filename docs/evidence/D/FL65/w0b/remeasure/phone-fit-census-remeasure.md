# FL65 REMEASURE (w0b) — the phone-fit census re-run on the current tip, cells ≥ 720 px

Orders: Director 14:20 catch-up + 22:25 («finish the FL65 remeasure on the current tip with
≥720 px cells; mark rows already fixed (ip-address, py-functions) with the fixing SHA») +
the 15:25 restart IM («FL65 remeasure with cells >=720 px wide (no narrower crops), all
concept overlays at 360/390/1440, AR+EN»). READ-ONLY: zero src bytes.

## Grid

**542 rows = the 45-concept catalog × {s1, s3} × {360×740, 390×844, 1440×900} × {ar, en}**, plus the
Director's known-red slots **rb-planning s5 @360 (ar+en)** re-judged on the tip (2 rows,
inside the count). Verdicts: **236 RED / 126 OK / 180 OK\*** (desktop control, see below).

## Method (read-only; browser measurement only; no src byte touched)

- ONE production standalone of the pulled tip **9ca5cccb** (BUILD_ID `3ir8BbHIZwT8iw_RR_lfJ`,
  deploy-parity `bun run build` EXIT 0, box verified build-free before the single build),
  served 127.0.0.1:3100; sanity URL `/ar/networking/dhcp?step=1` = 37582 bytes — the same
  byte size the accepted first census recorded for its sanity URL.
- Per row (fresh context, the accepted first-census method): viewport per width, DPR 2 on
  phones / DPR 1 desktop, isMobile+hasTouch on phones, service workers blocked, terms
  seeded pre-paint (`deepwire-terms-v1`), locale per lang, deep-linked
  `/{lang}/{course}/{id}?step=N`, `.dw-stage-frame svg` awaited (bounded 20 s), fonts
  bounded 4 s (the ar@360 hang class), 2.6 s settle, measured at the FIRST view
  (dialog scrollTop 0 on every row). 542/542 rows shot with 0 errors; 540 in one pass
  (705 s) + the 2 known-red slots on a resume run that re-shot nothing banked.
- Probe contract = the banked census-1 JSON shape, field for field: stage band
  (`.dw-stage-frame` clientHeight/scrollHeight → clipPx; scene svg bbox → svgOver),
  narration (`.dw-narr-card` + `.dw-narr-flow`), controls (visible buttons of
  `.dw-land-header` + `.dw-land-titlebar` + `.dw-land-player`, fold offenders).
- **Verdict contract, validated 181/181 against the banked census-1 verdicts (0 field
  mismatches)**: stage whole = NOT (svg missing ∧ clipPx>1) ∧ NOT (svgOver>0.5) ∧ NOT
  hidden svg (h/w ≤ 1 — the nat phoneHidden case); narration visible = card renders
  (h>1) ∧ fully inside the viewport ∧ flow band visible; controls visible = zero fold
  offenders. clipPx is recorded as geometry (the accepted census-1 table judges
  e.g. rb-slam 390 «163 / -3.3» as stage whole — svg inside the visible band; this
  remeasure reproduces exactly that contract).
- **Probe validation before any row**: dhcp ar w390+s1, dhcp ar w360+s1, rb-kinematics
  ar w360+s1 — STAGE+NARR EXACT MATCH against the banked census-1 JSONs (geometry
  identical; controls counts 15/15/16 identical); nat ar w390+s1 — identical except the
  hidden-svg/hidden-card zero-rects, which census 1 also records (red-by-design).

## Cells ≥ 720 px — no narrower crops

Contact-sheet cells are the RAW screenshot pixels, unscaled and uncropped: 360 w → 720 px,
390 w → 780 px (DPR 2), 1440 desktop → 1440 px (DPR 1). 45 per-concept sheets
(`sheets/`, bands = s1-ar, s1-en, s3-ar, s3-en [, s5-ar, s5-en] × columns 360/390/1440,
each cell captioned key + S/N/C + verdict + clipPx/svgOver; rb-planning carries the 2
known-red s5 cells = 14 cells). The 2 known-red full frames ride as `red/*.png`.

## The verdicts

- **Desktop control (180 rows @1440 × ar+en): ONE uniform signature across all 180 rows —
  stage whole 180/180 (clipPx 0 / svgOver 0); narration card top = 823 and the in-flow
  player buttons top = 892 on every row (below the 900 fold). That is the shared desktop
  DOCUMENT layout, not a defect: the fixed bottom player band is phone-only (`max-md:fixed`),
  on md+ the overlay is a scrollable page. Desktop rows are verdict **OK\*** = stage whole
  + the uniform shared layout; a desktop row deviating from the signature would be RED —
  none is. The phone fixes therefore regress nothing on desktop.
- **Phone rows (362): 236 RED / 126 OK**, in four classes + nat:
  1. **Shared 360 stage-band class (w5b, ORDERS 22:25, OPEN)** — networking scenes +
     rb-slam clip ~37–77 px at 360 (EN ≈ 15 px worse than AR: EN svg top 271 vs AR 256.2),
     the Director's systemic class, unchanged in shape since census 1.
  2. **d18-fit tall-svg class (scene owners', OPEN, standing debt)** — 12 py-* scenes +
     rb-ik/rb-kinematics/rb-localization/rb-pid/rb-ros/rb-safety/rb-vision render the
     desktop-tall svg (592.8 css @390 / 540.5 @360) on the 240 u band (clip 353/357,
     svgOver 352.8/356.5) — byte-identical to census 1's numbers. py-libraries s1 rows are
     GREEN (its accepted s1-stage fix), s3 still red.
  3. **NEW EN @390 lang-shift class (8 rows: dhcp, tls, vpn, rb-slam × s1+s3)** — the EN
     svg sits 18.4 px lower than AR (svg top 249 vs 230.6) → svgOver 15.1: AR rows are
     whole at 390 (as census 1 found), EN rows clip. Invisible to census 1 (AR-only).
  4. **nat red-by-design (8 rows)** — stage svg + narr card hidden on phone (phoneHidden;
     un-hide is w3's per GAPS line 87), identical to census 1.
- **Fixed since census 1 (marked with the fixing SHA in the table)**: **rb-planning** —
  all 5 census-1 RED rows (s1/s3 × 390/360 + the known-red s5 @360) are now GREEN:
  the whole grid, cell A and cell B visible, path inside the band at every phone width
  and BOTH langs — fix **3d0dc4c8** (w3e phone fit, ACCEPTED 14:20). Opened and verified
  in the pixels (`red/rb-planning-w360-s5-ar.png`: grid bottom row with A whole).
- **Named fixes that healed their own defect, not the band classes**: ip-address
  (**7c535b86**, the s3 sum card) and py-functions (**a2597690** + afbdea88) /
  py-oop (**70b24cf3**) rows stay stage-RED only through the shared band classes
  above — their notes say so per the 22:25 order to mark rows with the fixing SHA.

## Disclosures

- The first-census sheets (307 px cells) remain untouched under `../sheets/` + `../json/`
  (ACCEPTED history); this remeasure lives beside them in `remeasure/`.
- Contact-sheet PNGs are palette-quantized (lossless dimensions, cells unscaled) to keep
  the push inside the ordered timeout; every verdict cell is machine truth from `json/`.
- MD5SUMS.txt (589 rows) from this directory root, relative paths, `md5sum -c` clean.
- The server was killed after the runs; the build directory was the clone's own
  `.next` (gitignored), the throwaway worktree attempt was removed without a build.

---

## Census table (542 rows)

Legend: stage whole / narration visible / controls visible y-n per row; verdict
OK = all three y (phone), OK* = desktop control (stage whole + uniform shared doc
layout), RED = any n. clipPx / svgOver = stage-band geometry.

| concept | owner | step | width | lang | stage whole | narration visible | controls visible | verdict | clipPx / svgOver | note |
|---|---|---|---|---|---|---|---|---|---|---|
| dhcp | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 62 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| dhcp | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 77 / 76.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| dhcp | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| dhcp | w3 (w3e) | 1 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| dhcp | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dhcp | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dhcp | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 62 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| dhcp | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 77 / 76.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| dhcp | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| dhcp | w3 (w3e) | 3 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| dhcp | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dhcp | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dns | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 88 / 87 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| dns | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 121 / 120.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| dns | w3 (w3e) | 1 | 390 | ar | n | y | y | RED | 23 / 22.3 | red: stage — per-scene svg overflow @390 (scene owner) |
| dns | w3 (w3e) | 1 | 390 | en | n | y | y | RED | 38 / 37.1 | red: stage — per-scene svg overflow @390 (scene owner); EN row (census 1 was AR-only) |
| dns | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dns | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dns | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 88 / 87 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| dns | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 121 / 120.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| dns | w3 (w3e) | 3 | 390 | ar | n | y | y | RED | 23 / 22.3 | red: stage — per-scene svg overflow @390 (scene owner) |
| dns | w3 (w3e) | 3 | 390 | en | n | y | y | RED | 38 / 37.1 | red: stage — per-scene svg overflow @390 (scene owner); EN row (census 1 was AR-only) |
| dns | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| dns | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| firewall | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| firewall | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| firewall | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| firewall | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| firewall | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| firewall | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| firewall | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| firewall | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| firewall | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| firewall | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| firewall | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| firewall | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| http-https | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| http-https | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| http-https | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| http-https | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| http-https | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| http-https | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| http-https | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| http-https | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| http-https | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| http-https | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| http-https | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| http-https | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ip-address | w8b | 1 | 360 | ar | n | y | y | RED | 62 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); named fix 7c535b86 landed (its own defect healed, not this band class) |
| ip-address | w8b | 1 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); named fix 7c535b86 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| ip-address | w8b | 1 | 390 | ar | n | y | y | RED | 23 / 22.3 | red: stage — per-scene svg overflow @390 (scene owner); named fix 7c535b86 landed (its own defect healed, not this band class) |
| ip-address | w8b | 1 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); named fix 7c535b86 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| ip-address | w8b | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ip-address | w8b | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ip-address | w8b | 3 | 360 | ar | n | y | y | RED | 62 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); named fix 7c535b86 landed (its own defect healed, not this band class) |
| ip-address | w8b | 3 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); named fix 7c535b86 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| ip-address | w8b | 3 | 390 | ar | n | y | y | RED | 23 / 22.3 | red: stage — per-scene svg overflow @390 (scene owner); named fix 7c535b86 landed (its own defect healed, not this band class) |
| ip-address | w8b | 3 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); named fix 7c535b86 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| ip-address | w8b | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ip-address | w8b | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| mac-address | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| mac-address | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| mac-address | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| mac-address | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| mac-address | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| mac-address | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| mac-address | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| mac-address | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| mac-address | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| mac-address | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| mac-address | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| mac-address | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| nat | w3 (w3e) | 1 | 360 | ar | n | n | y | RED | 56 / -368 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87) |
| nat | w3 (w3e) | 1 | 360 | en | n | n | y | RED | 104 / -368 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87); EN row (census 1 was AR-only) |
| nat | w3 (w3e) | 1 | 390 | ar | n | n | y | RED | 0 / -424 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87) |
| nat | w3 (w3e) | 1 | 390 | en | n | n | y | RED | 0 / -424 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87); EN row (census 1 was AR-only) |
| nat | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| nat | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| nat | w3 (w3e) | 3 | 360 | ar | n | n | y | RED | 56 / -368 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87) |
| nat | w3 (w3e) | 3 | 360 | en | n | n | y | RED | 104 / -368 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87); EN row (census 1 was AR-only) |
| nat | w3 (w3e) | 3 | 390 | ar | n | n | y | RED | 0 / -424 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87) |
| nat | w3 (w3e) | 3 | 390 | en | n | n | y | RED | 0 / -424 | red: stage+narr — nat red-by-design (stage+narr hidden on phone, phoneHidden; un-hide is w3 per GAPS 87); EN row (census 1 was AR-only) |
| nat | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| nat | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| osi | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| osi | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| osi | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| osi | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| osi | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| osi | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| osi | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| osi | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| osi | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| osi | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| osi | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| osi | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| packets | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| packets | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| packets | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| packets | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| packets | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| packets | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| packets | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| packets | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| packets | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| packets | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| packets | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| packets | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ports | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| ports | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| ports | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| ports | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| ports | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ports | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ports | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| ports | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| ports | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| ports | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| ports | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| ports | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-conditions | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-conditions | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-conditions | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-conditions | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-conditions | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-conditions | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-conditions | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-conditions | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-conditions | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-conditions | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-conditions | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-conditions | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-dicts | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-dicts | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-dicts | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-dicts | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-dicts | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-dicts | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-dicts | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-dicts | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-dicts | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-dicts | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-dicts | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-dicts | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-exceptions | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-exceptions | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-exceptions | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-exceptions | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-exceptions | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-exceptions | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-exceptions | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-exceptions | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-exceptions | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-exceptions | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-exceptions | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-exceptions | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-files | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-files | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-files | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-files | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-files | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-files | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-files | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-files | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-files | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-files | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-files | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-files | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-functions | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class) |
| py-functions | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-functions | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class) |
| py-functions | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-functions | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-functions | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-functions | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class) |
| py-functions | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-functions | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class) |
| py-functions | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix a2597690 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-functions | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-functions | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-libraries | w1 (w1i) | 1 | 360 | ar | y | y | y | OK | 0 / -1.2 |  |
| py-libraries | w1 (w1i) | 1 | 360 | en | y | y | y | OK | 0 / -1.2 | EN row (census 1 was AR-only) |
| py-libraries | w1 (w1i) | 1 | 390 | ar | y | y | y | OK | 0 / -39.5 |  |
| py-libraries | w1 (w1i) | 1 | 390 | en | y | y | y | OK | 0 / -39.5 | EN row (census 1 was AR-only) |
| py-libraries | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-libraries | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-libraries | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-libraries | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-libraries | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-libraries | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-libraries | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-libraries | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-lists | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-lists | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-lists | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-lists | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-lists | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-lists | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-lists | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-lists | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-lists | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-lists | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-lists | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-lists | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-loops | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-loops | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-loops | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-loops | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-loops | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-loops | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-loops | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-loops | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-loops | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-loops | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-loops | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-loops | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-modules | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-modules | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-modules | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-modules | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-modules | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-modules | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-modules | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-modules | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-modules | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-modules | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-modules | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-modules | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-oop | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class) |
| py-oop | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-oop | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class) |
| py-oop | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-oop | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-oop | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-oop | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class) |
| py-oop | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-oop | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class) |
| py-oop | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); named fix 70b24cf3 landed (its own defect healed, not this band class); EN row (census 1 was AR-only) |
| py-oop | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-oop | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-operators | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-operators | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-operators | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-operators | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-operators | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-operators | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-operators | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-operators | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-operators | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-operators | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-operators | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-operators | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-sets | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-sets | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-sets | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-sets | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-sets | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-sets | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-sets | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-sets | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-sets | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-sets | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-sets | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-sets | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-tuples | w1 (w1i) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-tuples | w1 (w1i) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-tuples | w1 (w1i) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-tuples | w1 (w1i) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-tuples | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-tuples | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-tuples | w1 (w1i) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-tuples | w1 (w1i) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-tuples | w1 (w1i) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| py-tuples | w1 (w1i) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| py-tuples | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-tuples | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-types | w1 (w1i) | 1 | 360 | ar | y | y | y | OK | 0 / -1.2 |  |
| py-types | w1 (w1i) | 1 | 360 | en | y | y | y | OK | 0 / -1.2 | EN row (census 1 was AR-only) |
| py-types | w1 (w1i) | 1 | 390 | ar | y | y | y | OK | 0 / -39.5 |  |
| py-types | w1 (w1i) | 1 | 390 | en | y | y | y | OK | 0 / -39.5 | EN row (census 1 was AR-only) |
| py-types | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-types | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-types | w1 (w1i) | 3 | 360 | ar | y | y | y | OK | 0 / -1.2 |  |
| py-types | w1 (w1i) | 3 | 360 | en | y | y | y | OK | 0 / -1.2 | EN row (census 1 was AR-only) |
| py-types | w1 (w1i) | 3 | 390 | ar | y | y | y | OK | 0 / -39.5 |  |
| py-types | w1 (w1i) | 3 | 390 | en | y | y | y | OK | 0 / -39.5 | EN row (census 1 was AR-only) |
| py-types | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-types | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-variables | w1 (w1i) | 1 | 360 | ar | y | y | y | OK | 0 / -1.2 |  |
| py-variables | w1 (w1i) | 1 | 360 | en | y | y | y | OK | 0 / -1.2 | EN row (census 1 was AR-only) |
| py-variables | w1 (w1i) | 1 | 390 | ar | y | y | y | OK | 0 / -39.5 |  |
| py-variables | w1 (w1i) | 1 | 390 | en | y | y | y | OK | 0 / -39.5 | EN row (census 1 was AR-only) |
| py-variables | w1 (w1i) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-variables | w1 (w1i) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-variables | w1 (w1i) | 3 | 360 | ar | y | y | y | OK | 0 / -1.2 |  |
| py-variables | w1 (w1i) | 3 | 360 | en | y | y | y | OK | 0 / -1.2 | EN row (census 1 was AR-only) |
| py-variables | w1 (w1i) | 3 | 390 | ar | y | y | y | OK | 0 / -39.5 |  |
| py-variables | w1 (w1i) | 3 | 390 | en | y | y | y | OK | 0 / -39.5 | EN row (census 1 was AR-only) |
| py-variables | w1 (w1i) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| py-variables | w1 (w1i) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-actuators | w5c | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-actuators | w5c | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-actuators | w5c | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-actuators | w5c | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-actuators | w5c | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-actuators | w5c | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-actuators | w5c | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-actuators | w5c | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-actuators | w5c | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-actuators | w5c | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-actuators | w5c | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-actuators | w5c | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ai | w8b | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-ai | w8b | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-ai | w8b | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-ai | w8b | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-ai | w8b | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ai | w8b | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ai | w8b | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-ai | w8b | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-ai | w8b | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-ai | w8b | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-ai | w8b | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ai | w8b | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-frames | w5 (w5b/w5c) | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-frames | w5 (w5b/w5c) | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-frames | w5 (w5b/w5c) | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-frames | w5 (w5b/w5c) | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-frames | w5 (w5b/w5c) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-frames | w5 (w5b/w5c) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-frames | w5 (w5b/w5c) | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-frames | w5 (w5b/w5c) | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-frames | w5 (w5b/w5c) | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-frames | w5 (w5b/w5c) | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-frames | w5 (w5b/w5c) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-frames | w5 (w5b/w5c) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-fsm | w8b | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-fsm | w8b | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-fsm | w8b | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-fsm | w8b | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-fsm | w8b | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-fsm | w8b | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-fsm | w8b | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-fsm | w8b | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-fsm | w8b | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-fsm | w8b | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-fsm | w8b | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-fsm | w8b | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ik | w5 (w5b/w5c) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ik | w5 (w5b/w5c) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ik | w5 (w5b/w5c) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ik | w5 (w5b/w5c) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ik | w5 (w5b/w5c) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ik | w5 (w5b/w5c) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ik | w5 (w5b/w5c) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ik | w5 (w5b/w5c) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ik | w5 (w5b/w5c) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ik | w5 (w5b/w5c) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ik | w5 (w5b/w5c) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ik | w5 (w5b/w5c) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-kinematics | w5c | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-kinematics | w5c | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-kinematics | w5c | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-kinematics | w5c | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-kinematics | w5c | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-kinematics | w5c | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-kinematics | w5c | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-kinematics | w5c | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-kinematics | w5c | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-kinematics | w5c | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-kinematics | w5c | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-kinematics | w5c | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-localization | w5 (w5b/w5c) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-localization | w5 (w5b/w5c) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-localization | w5 (w5b/w5c) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-localization | w5 (w5b/w5c) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-localization | w5 (w5b/w5c) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-localization | w5 (w5b/w5c) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-localization | w5 (w5b/w5c) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-localization | w5 (w5b/w5c) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-localization | w5 (w5b/w5c) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-localization | w5 (w5b/w5c) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-localization | w5 (w5b/w5c) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-localization | w5 (w5b/w5c) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-pid | w5 (w5b/w5c) | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-pid | w5 (w5b/w5c) | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-pid | w5 (w5b/w5c) | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-pid | w5 (w5b/w5c) | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-pid | w5 (w5b/w5c) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-pid | w5 (w5b/w5c) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-pid | w5 (w5b/w5c) | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-pid | w5 (w5b/w5c) | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-pid | w5 (w5b/w5c) | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-pid | w5 (w5b/w5c) | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-pid | w5 (w5b/w5c) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-pid | w5 (w5b/w5c) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-planning | w3e | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 | census-1 RED -> fixed 3d0dc4c8 |
| rb-planning | w3e | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-planning | w3e | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 | census-1 RED -> fixed 3d0dc4c8 |
| rb-planning | w3e | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-planning | w3e | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-planning | w3e | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-planning | w3e | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 | census-1 RED -> fixed 3d0dc4c8 |
| rb-planning | w3e | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-planning | w3e | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 | census-1 RED -> fixed 3d0dc4c8 |
| rb-planning | w3e | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-planning | w3e | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-planning | w3e | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-planning | w3e | 5 | 360 | ar | y | y | y | OK | 0 / -9.7 | census-1 RED -> fixed 3d0dc4c8 |
| rb-planning | w3e | 5 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-ros | w8b | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ros | w8b | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ros | w8b | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ros | w8b | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ros | w8b | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ros | w8b | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ros | w8b | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ros | w8b | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ros | w8b | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-ros | w8b | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-ros | w8b | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-ros | w8b | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-safety | w6d | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-safety | w6d | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-safety | w6d | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-safety | w6d | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-safety | w6d | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-safety | w6d | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-safety | w6d | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-safety | w6d | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-safety | w6d | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-safety | w6d | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-safety | w6d | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-safety | w6d | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-see-think-act | w6d | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-see-think-act | w6d | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-see-think-act | w6d | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-see-think-act | w6d | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-see-think-act | w6d | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-see-think-act | w6d | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-see-think-act | w6d | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-see-think-act | w6d | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-see-think-act | w6d | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-see-think-act | w6d | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-see-think-act | w6d | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-see-think-act | w6d | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-sensors | w8b | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-sensors | w8b | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-sensors | w8b | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-sensors | w8b | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-sensors | w8b | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-sensors | w8b | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-sensors | w8b | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| rb-sensors | w8b | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| rb-sensors | w8b | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| rb-sensors | w8b | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| rb-sensors | w8b | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-sensors | w8b | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-slam | w2c5 | 1 | 360 | ar | n | y | y | RED | 228 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| rb-slam | w2c5 | 1 | 360 | en | n | y | y | RED | 238 / 76.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| rb-slam | w2c5 | 1 | 390 | ar | y | y | y | OK | 163 / -3.3 |  |
| rb-slam | w2c5 | 1 | 390 | en | n | y | y | RED | 177 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| rb-slam | w2c5 | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-slam | w2c5 | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-slam | w2c5 | 3 | 360 | ar | n | y | y | RED | 229 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| rb-slam | w2c5 | 3 | 360 | en | n | y | y | RED | 260 / 76.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| rb-slam | w2c5 | 3 | 390 | ar | y | y | y | OK | 164 / -3.3 |  |
| rb-slam | w2c5 | 3 | 390 | en | n | y | y | RED | 199 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| rb-slam | w2c5 | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-slam | w2c5 | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-vision | w8b | 1 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-vision | w8b | 1 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-vision | w8b | 1 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-vision | w8b | 1 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-vision | w8b | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-vision | w8b | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-vision | w8b | 3 | 360 | ar | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-vision | w8b | 3 | 360 | en | n | y | y | RED | 357 / 356.5 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-vision | w8b | 3 | 390 | ar | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner) |
| rb-vision | w8b | 3 | 390 | en | n | y | y | RED | 353 / 352.8 | red: stage — d18-fit tall-svg class (svg 592.8/540.5 on the 240 u band; scene-redraw debt, scene owner); EN row (census 1 was AR-only) |
| rb-vision | w8b | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| rb-vision | w8b | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| router-switch | w3 (w3e) | 1 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| router-switch | w3 (w3e) | 1 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| router-switch | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| router-switch | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| router-switch | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| router-switch | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| router-switch | w3 (w3e) | 3 | 360 | ar | y | y | y | OK | 0 / -9.7 |  |
| router-switch | w3 (w3e) | 3 | 360 | en | y | y | y | OK | 0 / -9.7 | EN row (census 1 was AR-only) |
| router-switch | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -48.9 |  |
| router-switch | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -48.9 | EN row (census 1 was AR-only) |
| router-switch | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| router-switch | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| subnetting | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| subnetting | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| subnetting | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| subnetting | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| subnetting | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| subnetting | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| subnetting | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| subnetting | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| subnetting | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| subnetting | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| subnetting | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| subnetting | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tcp-udp | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| tcp-udp | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| tcp-udp | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| tcp-udp | w3 (w3e) | 1 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| tcp-udp | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tcp-udp | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tcp-udp | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| tcp-udp | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 34 / 32.6 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| tcp-udp | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| tcp-udp | w3 (w3e) | 3 | 390 | en | y | y | y | OK | 0 / -6.5 | EN row (census 1 was AR-only) |
| tcp-udp | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tcp-udp | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tls | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| tls | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| tls | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| tls | w3 (w3e) | 1 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| tls | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tls | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tls | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 37 / 35.8 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| tls | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| tls | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| tls | w3 (w3e) | 3 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| tls | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| tls | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| vpn | w3 (w3e) | 1 | 360 | ar | n | y | y | RED | 62 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| vpn | w3 (w3e) | 1 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| vpn | w3 (w3e) | 1 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| vpn | w3 (w3e) | 1 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| vpn | w3 (w3e) | 1 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| vpn | w3 (w3e) | 1 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| vpn | w3 (w3e) | 3 | 360 | ar | n | y | y | RED | 62 / 61.4 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR) |
| vpn | w3 (w3e) | 3 | 360 | en | n | y | y | RED | 55 / 54.3 | red: stage — shared 360 stage band (w5b, ORDERS 22:25; EN ~15 px worse than AR); EN row (census 1 was AR-only) |
| vpn | w3 (w3e) | 3 | 390 | ar | y | y | y | OK | 0 / -3.3 |  |
| vpn | w3 (w3e) | 3 | 390 | en | n | y | y | RED | 16 / 15.1 | red: stage — EN svg sits 18.4 px lower (lang shift, svgOver 15.1; scene owner); EN row (census 1 was AR-only) |
| vpn | w3 (w3e) | 3 | 1440 | ar | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
| vpn | w3 (w3e) | 3 | 1440 | en | y | n | n | OK* | 0 / 0 | desktop scroll doc: narr+player below 900 fold by shared layout (fixed player is phone-only max-md); stage whole |
