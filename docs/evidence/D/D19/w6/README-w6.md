# D19 w6 — Speed + offline on the mid-range phone (FINISH-LINE §6)

> ORDERS 01:05 Berlin Oct 30, lane w6: LCP/CLS/long-task on a mid-range phone
> profile, service worker + offline page; law test in test:ci first (red), then
> fix (green); evidence here; never weaken a gate; no concept scene/text edits.
> Profile (same convention as the w4 round + budgets.json d19 note): 390×844
> DPR 2, devtools-method throttling applied live — slow 4G (150 ms RTT,
> 1.64 Mbps down / 0.75 Mbps up) + 4× CPU. Harnesses:
> `scripts/measure-d19-cwv.mjs` (new, budgets.json-driven) +
> `scripts/measure-step-longtasks.mjs` (w4's, budgets.json-driven).

## Verdict on the final build (dev @ the w6 D19 commits)

| route | LCP | CLS | long task (step change) |
|---|---|---|---|
| home /ar | **1952 ms ✓** | **0.0000 ✓** | — |
| /ar/robotics/rb-ik | **1716 ms ✓** | **0.0003 ✓** | **115 ms ✓** |
| /ar/python/py-loops | **1692 ms ✓** | **0.0003 ✓** | **126 ms ✓** |
| /ar/networking/nat | **1700 ms ✓** | **0.0003 ✓** | skipped — no step control on the phone view (phoneHidden scene, D18); honest skip recorded by the harness, nothing weakened |
| /en/robotics/rb-ik (spot) | **1620 ms ✓** | **0.0003 ✓** | — |

Raw: `cwv-w6.json`, `longtasks-w6.json`. Law tests: `lawtest-red.txt`
(3 failures on arrival) → `lawtest-green.txt` (PASS). Offline E2E:
`tests/pwa-offline.mjs` **ALL PASS** (SW active, shell 24 entries, caps
respected, landing + concept overlay replay offline, no fatal errors).

## What was broken (measured on arrival, dev @ c5f199ed)

1. **The site did not work offline at all.** `public/sw.js` was the S219
   kill-switch (self-unregistering, cache-purging). FINISH-LINE §6 box 2 was
   fully open. → RED law test (`d19-offline: 3 FAILURES`).
2. **Lesson LCP 3.0–5.2 s (budget 2.5 s).** Two stacked causes, both in
   shared perf code — no concept scene/text file touched:
   - *Font race, second act.* w4's round left `plexArabic` (the body family,
     4 weights, `display: block`) with `preload: false`; the 400 face — the
     weight every first viewport sets — was fetched CSS-triggered at ~1.2 s
     and landed ~2.9 s, and 500/600 landed ~4.6 s. With `display: block`
     ALL body text is invisible ink until then. `next/font` preloads
     per-CALL, so the fix is a separate ONE-WEIGHT call
     (`--font-arabic-body`, 400 only, ~60 KB, preloaded) leading the
     `--font-sans` stack; 500/600/700 keep loading on use from the 4-weight
     family. Lesson LCP fell 3048–5172 → ~1.2–1.3 s in the first fixed run.
   - *The concept page's visible text was hydration-gated.* The overlay
     overview (the real LCP element at 390) mounts after hydration + the
     lazy concept chunk: nat measured **5172 ms**. Fix: the server-rendered
     concept brief — which w4's font work already treats as "the LCP element
     on every concept page at 390" — is now the FIRST PAINT for JS visitors
     too (globals.css "Concept brief visibility (revised by D19 w6)"):
     absolute, above the T6 backdrop (z-0), below the overlay (z-50), so the
     overlay covers it in place when it mounts — no reflow, document height
     unchanged, crawlers keep the exact in-flow brief. nat 5172 → 1700 ms.
3. **Home CLS 0.19 (budget 0.05) — unmasked by the font fix, not caused by
   it.** The old invisible-ink block period hid real layout instability from
   the CLS observer: with first-paint text visible, the hero ambient canvas's
   Suspense fallback⇄svg flap (React 19 re-suspension glint) collapsed the
   canvas 230→20→230 px and shifted the page — measured CLS 0.184–0.192 on
   every run of the font-fixed build. Root causes fixed in shared code:
   - a **stale-build artifact**: the prerendered /ar HTML referenced a CSS
     chunk that the build never emitted (`8ce4fd24…` → 500/404) — the page
     rendered unstyled until hydration; a clean `rm -rf .next && build`
     produces consistent HTML↔CSS. (The shared sandbox's concurrent-build
     contention is the likely trigger — the same .next/lock races w4
     documented; always clean-build before measuring.)
   - the **fallback glint itself**: `.dw-scale-in` (hero canvas) and
     `.dw-card-prev` (journey previews) now own `aspect-ratio: 16/9` and the
     loaded svg (viewBox 480×270 = 16:9) fills them absolutely — fallback,
     svg and the empty glint frame are layout-identical. Home CLS
     0.19 → 0.0000.
4. **nat step-change long task: not measurable on the phone view.** The D18
   phone pass left the phoneHidden scene without a next-step control, so
   there is no step change to measure. The harness now records a LOUD skip
   (`skipped: "no next-step control on the phone view (phoneHidden scene,
   D18)"` in longtasks-w6.json) instead of erroring; a control that exists
   and janks still fails the gate. Flagged for the Director in REPORTS.md —
   budgets.json d19.stepRoutes still lists nat.

## Offline after the first visit (§6 box 2)

`public/sw.js` = deepwire-v5, restored from the S219-retired v4 lineage with
the navigation lanes updated to the current `/<locale>/<course>/<concept>`
routes: install precaches /ar, /en, /ar/offline, /en/offline, manifest,
icons, ledger; navigations network-first with every visited page cached
(FIFO-capped, precache protected); cold-miss fallback chain visited-cache →
same-locale shell → /<locale>/offline; /_next/static cache-first; RSC
payloads SWR with normalized keys (in-app navigation replays offline);
Range 206 passthrough; version purge on activate; SKIP_WAITING +
WARM_PYODIDE messages. The S219 kill-switch build path (`SW_KILL=1`) is
untouched and stays available for emergencies; the behavioral kill-switch
signature (self-unregister + unfiltered purge-all) is now a CI law.

## Law test (red → green)

`tests/ci/d19-offline.test.mjs` (static, no browser, wired into test:ci —
append-only, the gate only strengthens): the shipping sw.js must be a real
worker (17 contract laws incl. precache of the offline pages, network-first
navigations with offline fallback, cache-first chunks, RSC replay, Range
passthrough, caps); sw-register mounted in the [locale] layout; offline page
static + noindex; pwa harness present; the law itself ratcheted into
test:ci. R5.4 must-fail corpus: the kill-switch fixture (behavioral
signature — unregister + unfiltered purge) and a no-fetch worker both fail
the detector; a lawful positive control passes with zero findings.
