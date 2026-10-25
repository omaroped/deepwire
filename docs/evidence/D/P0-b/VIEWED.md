# VIEWED — P0-b language toggle evidence (lead, 2026-10-25)

Build: dev working tree at the P0-b fix (stores/platform.ts TDZ fix on top of 0459580).
All shots taken by tests/ci/lang-toggle.test.mjs against the standalone production
server (same `bun run build` as the deploy), chromium headless 151.

| Shot | What it shows | VIEWED verdict |
|---|---|---|
| p0b-ar-before-390.png | /ar home pre-toggle: AR h1 «تقنية تُرى، لا تُقرأ فحسب», RTL, badge EN | VIEWED — Arabic, correct |
| p0b-en-after-390.png | same JS realm after one click: EN h1 "Technology you can see, not just read", LTR, badge ع, terms banner EN | VIEWED — fully English, no AR/EN mix |
| p0b-ar-back-390.png | one more click: Arabic RTL home restored | VIEWED — matches the before shot |
| p0b-ar-before-1280.png | desktop /ar pre-toggle | VIEWED — Arabic, correct |
| p0b-en-after-1280.png | desktop after toggle: EN chrome (nav/hero/CTA), badge ع | VIEWED — fully English. Note (cosmetic, content not chrome): the ambient scene's axis labels stay Arabic («جهاز», «خادم») — course content is AR-first by design; page Arabic share measured 0.3% (law limit < 10%) |
| p0b-ar-back-1280.png | desktop toggle-back | VIEWED — Arabic restored, identical layout to before |

Law: bun tests/ci/lang-toggle.test.mjs — PASS at 1280 + 390 (swap < 2 s, no reload —
window marker survives, URL adopts /en, zero pageerror, AR share < 10%, AR restored on
toggle-back, /en cold 0.3%). RED baseline measured on the same build BEFORE the fix:
main stayed 80.7–85.6% Arabic after the click and the AR toggle never appeared —
the director's live repro, reproduced.
