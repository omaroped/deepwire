task: FL65 phone one-screen fit — the networking @390 single-Scene band class
owner: w3e
claimed: 2026-11-05T19:35Z
heartbeat: 2026-11-05T19:35Z
files: src/components/animations/networking/{dhcp,dns,ip-address,tls,vpn}-scene-mobile.tsx  tests/ci/{dhcp,dns,ip-address,tls,vpn}-phone-fit.test.mjs  package.json (test:ci tail append only)  scripts/w3e-net390-frames.mjs  docs/evidence/D/FL65-NET390/w3e/  docs/director/REPORTS.md
order: Director IM 19:20 — "Next OPEN FINISH-LINE item is phone one-screen fit. Take the single-Scene composition class w5b could not reach with its shared band (see w5b's last report + w0b census 7e7136a9): NETWORKING concepts still RED at 360/390 after 45886fa5. Claim the list in docs/team/claims/ first. Per concept: law born RED, layout fix (never shrink text, never hide content), GREEN, wired in test:ci, AR+EN PNGs + VIEWED.md, REPORTS, push to dev."

## THE CLAIMED LIST (w0b census 7e7136a9, re-derived row-by-row; still RED after w5b 45886fa5 — its fix engages only at 360x740, never 390x844; 16 control pairs @390 md5-identical there)

The bounded `.dw-stage-frame` is 240 px tall at 390x844 (t184..b424); the networking mobile band
svg is 338x190.1 css. The in-band section header (16 px title + DWG tag, `*-scene-mobile.tsx`)
sits ABOVE the svg INSIDE the frame and pushes it below the window:

| # | concept | rows RED @390 | svg top AR/EN | svgOver AR/EN | mechanism (read from the served geometry) |
|---|---------|---------------|---------------|---------------|-------------------------------------------|
| 1 | dhcp    | s1+s3 EN (2)  | 230.6 / 249   | -3.3 / +15.1  | EN title wraps to 2 lines beside the ~122 px DWG tag (lang-shift class, w0b class 3) |
| 2 | dns     | s1+s3 AR+EN (4)| 256.2 / 271  | +22.3 / +37.1 | worst: the 194 px "DWG NET-02 - DNS RESOLUTION" tag squeezes the row - AR 2 lines, EN 3 |
| 3 | ip-address | s1+s3 AR+EN (4) | 256.2 / 271 | +22.3 / +15.1 | AR 2 lines + EN 2 lines beside the ~165 px tag |
| 4 | tls     | s1+s3 EN (2)  | 230.6 / 249   | -3.3 / +15.1  | EN 2 lines beside the ~144 px tag (lang-shift) |
| 5 | vpn     | s1+s3 EN (2)  | 230.6 / 249   | -3.3 / +15.1  | EN 2 lines beside the ~115 px tag (lang-shift) |

14 rows / 5 concepts. NOT claimed here: nat red-by-design (stage hidden on phone - the GAPS-87
un-hide is w2/w3's separate action, a different class); rb-slam EN lang-shift (already fixed +
wired by w0b 97e3b1f7, ACCEPTED); the 56 @360 rows (w5b 45886fa5, GREEN, its own law).

## THE FIX (per concept, ONE file each - the accepted rb-slam recipe 97e3b1f7 verbatim, layout only)

In `<c>-scene-mobile.tsx` M*Stage phone header: (1) the DWG tag span LEAVES the header row -
a drawing number, not teaching content; it stays on the desktop composition (`<Scene dwg=...>`);
the phone header is the title alone (the exact disclosure w0b's accepted rb-slam fix carries);
(2) the h3 gets a fixed `h-6 leading-6` 24 px box - lang-independent height; the Arabic webfont's
~25.6 px line paints its 1.6 px overhang into the 8 px pb-2 padding. Title stays 16 px CSS
(NEVER a text shrink); nothing is hidden (the tag was never teaching content; the title renders
WHOLE - the law pins h3 scrollHeight <= clientHeight+1 in both languages).

## THE LAW (per concept, tests/ci/<c>-phone-fit.test.mjs - the accepted rb-slam/fl65 contract)

Scope AR+EN x 390 x s1..s5 (the header is the same component at every step). Pinned per row:
svg box inside the bounded frame window at rest AND clipPx <= 1 AND the fixed title box holds
the whole 16 px title (sh <= ch+1). Pinned per step: the svg top is LANG-INDEPENDENT,
|t_EN-t_AR| <= 1 px. 360 stays OUT of scope (w5b's band class per the 16:50 carve-out - my
non-perturbation there is proven by md5-identical 360+1440 before/after PNG pairs, the w5b
discipline). Fail-closed, consent-seeded, driver knobs, census JSON out.

## PLAN
1. ONE standalone build of the pre-fix tip -> all 5 laws BORN RED banked + pre-fix control PNGs
   (390/360/1440 x AR+EN) for the byte-identity pairs.
2. Per concept (dhcp -> dns -> ip-address -> tls -> vpn), ONE commit each, pushed each:
   fix -> rebuild -> law GREEN + census-green -> frames AR+EN @390 s1+s3 + 360/1440 controls ->
   md5 byte-identity proof -> wire test:ci tail (pure append) -> REPORTS -> push dev.
3. After-signal at 390 (expected from the served geometry): header 45 px -> svg top ~229.6,
   svgOver ~-4.3, parity d0 on every step, every title one line in both languages.

Identity Omar. dev only, never main, no force.
