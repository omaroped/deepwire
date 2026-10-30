# VIEWED — D21 w6 evidence (every PNG on this page was opened and read by w6)

Viewport 390×844 DPR2, production build (`bun run build` + standalone server),
AR unless said otherwise. "Paused" = the learner's global motion pause
(`<html data-paused>`, header pause button) — the state the FINISH-LINE §4
surfaces must also survive.

## BEFORE (law failure shots, pre-fix build — `lawtest-red.txt`)

- **before-tap-networking-ip-address-paused-390.png** — pause ON, the law has
  already performed tap 1 (hamburger): the sheet is NOWHERE on screen — no
  backdrop, no panel, no rows; the body below the header reads empty because
  the dw-rise/dw-reveal entrances are frozen at their opacity-0 first frame
  too. This is the §4.2 red: tap 2 is impossible — the thing to tap does not
  exist on screen. Measured: sheet top = 844 px on a 844 px viewport
  (recon-shards.json sheetProbe).
- **before-palette-paused-390.png** — pause ON, the law has tapped the
  drawer's search row: the palette never arrives (its dw-panel-in entrance is
  frozen off-screen); the shot still shows the home page. §4.1 red: typing
  cannot start, 0/11 shard queries.

## AFTER (post-fix build — commit "w6: D21 fix …", same laws green)

- **after-drawer-paused-390.png** — pause ON, tap 1: the drawer NOW arrives —
  "الوحدات" sheet on screen, الشبكات module active, all 10 phone-visible
  networking rows visible (عنوان IP → جدار الحماية; the 5 phone-hidden
  networking concepts correctly absent), robotics rows below, ≥44 px rows,
  RTL clean. Tap 2 is reachable; the 2-tap law passes 6/6 paused + 12/12
  unpaused.
- **after-palette-paused-misspelling-390.png** — pause ON: the palette is
  open with the misspelled query «جدار الحمايه» (ta-marbuta→ha) typed with
  real keystrokes — results are on screen WHILE typing with no Enter:
  جدار الحماية is the top concept hit (highlighted), firewall terms group
  below. (Two fuzzy-tier rows rank under it — w8's ladder, unchanged.)
- **after-deeplink-dns-step2-390.png** — pause ON, /ar/networking/dns?step=2:
  the player opens directly on step 2 — counter **2/5**, exactly one full
  dot before the current segment (RTL), stage on the query-chain scene,
  narration heading «سلسلة الاستعلام». No step-1 flash (the law's recorder
  proves the FIRST narration h2 paint is step 2's title).
- **after-deeplink-dns-step5-390.png** — pause ON, ?step=5: opens on the
  LAST step — counter **5/5**, four dots full + current segment empty (the
  clock is paused at the segment start — correct still frame), stage on the
  cache scene (الذاكرة المؤقتة (Cache), example.com · 93.184.216.34, TTL
  3600s), narration «الذاكرة المؤقتة».
- **after-deeplink-en-dns-step2-390.png** — EN spot, /en/networking/dns?step=2:
  counter **2/5**, first dot full (LTR page), narration "The query chain".
  Deep links hold in both locales.

## Observation for the owning lane (not §4, not changed here)

At the bottom scroll offset the floating feedback/tutor FABs overlap the
narration panel's first heading line (visible in all three deep-link shots,
AR right side / EN left side). FAB placement is the D18/w7 lane's surface;
flagging it here so it is not lost.

## Law runs

- RED (pre-fix): `lawtest-red.txt` — exit 1, 3 assertions (paused census,
  paused tap-through, paused palette), 4m11s.
- GREEN (post-fix): `lawtest-green.txt` — exit 0, all assertions, 3m5s.
- Shard summaries: `recon-shards.json` (taps-paused 0/10, search-paused 0/11,
  taps 40/40, search 25/25-equivalent, deep-ar 90/90, deep-en 24/24).
