# D19 — mid-phone performance (prod build `next build`, served on :3120, Chrome 4x CPU + slow-4G 150ms/1.6Mbps, 412x823 @2.625)

## A. Real throttled browser (measure-steps.mjs -> pw-steps.json; PerformanceObserver; 3 "next" clicks per lesson)
| page | LCP (final) | CLS load / step | long tasks during step change (ms) |
|---|---|---|---|
| home /ar | 2276 ms PASS | 0.001 / - | none during load >213 |
| networking/dhcp | 1916 ms PASS | 0 / 0 PASS | 150, 171, 123 PASS (all <200) |
| python/py-lists | 1692 ms PASS | 0 / 0 PASS | 154, 130, 246 FAIL (1 task, step 4->5) |

## B. Lighthouse 13 mobile preset (simulated throttling; lh-*.json, perf only)
| page | score | LCP | CLS | TBT |
|---|---|---|---|---|
| home | 0.72 | 1.4 s PASS | 0 PASS | 1810 ms |
| networking/dhcp | 0.63 | 4.3 s FAIL (simulated) | 0.035 PASS | 940 ms |
| python/py-lists | 0.63 | 4.2 s FAIL (simulated) | 0.038 PASS | 1000 ms |
Lighthouse LCP element on lessons = the first overview <p> of the server-rendered brief (.concept-seo). FCP 1.4 s; Lighthouse's lantern simulation inflates it; the real throttled browser (A) shows the same paragraph painting at 1.7-1.9 s.

## Not fixed (scene code, out of my scope)
- Load-time main-thread tasks of ~880-920 ms on both lessons (~5 s after nav under 4x CPU): scene/overlay boot.
- One 246 ms step-change task on py-lists (scene render).
- Render-blocking CSS: 61 KB + 16 KB (Lighthouse est. 616+316 ms) — global CSS, not cheap to split safely.
No code changed.
