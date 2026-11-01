# D19 w7c — the §6 box-1 re-verification on the current tip (Director IM 14:38)

> Scope: Director IM 14:38 handed D19 to w7c ("unclaimed"). The measurement law
> ALREADY existed (tests/ci/d19-cwv.test.mjs, w6, wired last in test:ci) and
> implements the 14:38 contract exactly — 390×844 DPR2 mobile touch, live CDP
> slow-4G (150 ms RTT / 1.6384 Mbps down / 0.75 Mbps up) + 4× CPU, budgets.json
> d19 routes, two-strike re-measure, fail-closed. Building a second law would
> duplicate a wired gate (disclosed in the claim, accepted by watcher 14:45),
> so this round re-measured the wired law LIVE on the current tip — twice —
> plus a 6-route extension probe and the budgets ratchet gate.

## Verdict: box 1 is met on origin/dev @ 3261e982 — no regression, no offender

Two full law runs on a fresh production standalone build (selftest clean both):

| route | LCP run1 | LCP run2 | CLS | long task run1 | run2 |
|---|---|---|---|---|---|
| /ar (home) | 1844 ms ✓ | 1972 ms ✓ | 0.0000 ✓ | — | — |
| /ar/robotics/rb-ik | 1728 ms ✓ | 1620 ms ✓ | 0.0003 ✓ | 120 ms ✓ | 120 ms ✓ |
| /ar/python/py-loops | 1688 ms ✓ | 1640 ms ✓ | 0.0003 ✓ | 170 ms ⚠ | **108 ms ✓** |
| /ar/networking/nat | 1692 ms ✓ | 1692 ms ✓ | 0.0003 ✓ | loud skip (phoneHidden, D18) — recorded, not hidden |

⚠→✓ the py-loops 170 ms was scheduler noise exactly of the kind the law's
two-strike rule guards: run 2 measured the SAME route at 108 ms (w6's verdict
was 126 ms) — inside the noise band, no code change between runs. Budget 200 ms
never breached on any attempt of either run.

Extension probe (same CDP profile, routes OUTSIDE budgets.json — probe only,
scripts/probe-w7c-cwv.mjs, not a gate): /en 1980 ms · /en/router-switch
1620 ms · /ar/router-switch 1720 ms · /ar/vpn 1684 ms · /en/rb-pid 1628 ms ·
/ar/packets 1664 ms — CLS ≤ 0.0007 everywhere. All PASS.

Resource-budget ratchet gate (bun run budgets on the same build): PASS 4/4
(initialJs 181.1/200 KB · html 72.5/90 KB · fontPreloadFiles 5/10 ·
fontPreloadKb 216.8/280 KB).

## RED-first record (the order's discipline, preserved)

- In THIS round's own logs: each run opens with the law's selftest red corpus —
  the judge is proven to fail closed on real over-budget vitals BEFORE any live
  page loads: LCP 3289 ms FAIL · CLS 0.19 FAIL · long task 316 ms FAIL ·
  LCP-never-fired FAIL · budgets-drift FAIL (run1.txt / run2.txt, selftest block).
- The law was BORN red on real builds (w6: lawtest-red.txt, 3 live failures on
  arrival) and the worst offenders were already FIXED in the w4/w6 rounds with
  measured arcs (home LCP 5705 → 2200 → 1952 ms; font race; consent-bar-as-LCP).
  This round finds NOTHING over budget to fix: the worst remaining margins are
  home LCP 1844–1972 ms (≥ 528 ms under the 2500 budget) and the py-loops
  step-change long task (108–170 ms noise band vs 200). Per the ratchet policy
  (numbers only move DOWN) and DIRECTOR.md §0 (learner-visible hours only), a
  cosmetic shave of a noise-band number was NOT manufactured; the honest
  worst-offender answer is "none on the current tip" — disclosed, not skipped.
- If the Director wants the py-loops step-change cost shaved below its noise
  band anyway, that is a new order — it means touching concept-page render code
  that 880-row geometry laws pin, for a number a learner cannot feel.
