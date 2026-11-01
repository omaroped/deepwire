# D19 w6b — Speed + offline re-proof on today's dev (FINISH-LINE §6, line 50)

> ORDERS 10:06 Berlin Nov 1 (nudge): «re-prove D19 (line 50) on today's dev».
> w6 measured green on 2026-10-30 at ca642231 (`docs/evidence/D/D19/w6/`); dev
> has since landed the dock reserve (w7c), the d18-fit §7b sticky caption band
> (w0b), rb laws (w5/w8), tcp-udp AR mirror (w0b) and the dns fixes (w3b).
> Re-measure ONLY — no code change, no budget touched; a born-red row only if
> a gate regressed. It did not.

## Method (the one agreed profile, unchanged)

Clean `bun run build` on dev @ 467cdf0d (the pulled tip), then the wired law
`node tests/ci/d19-cwv.test.mjs` (red-first selftest, then the live phase) and
`AUDIT_BASE_URL=http://127.0.0.1:3100 node tests/pwa-offline.mjs` against the
same standalone build. Profile: 390×844 DPR 2 mobile touch, devtools-method
throttling applied LIVE via CDP — slow 4G (150 ms RTT, 1.6384 Mbps down /
0.75 Mbps up) + 4× CPU, fresh browser context per route. Budgets from
`budgets.json d19` (LCP < 2500 ms · CLS < 0.05 · step long task ≤ 200 ms);
the budgets block is byte-untouched.

## Verdict — PASS, no born-red row

Run 2 (the recorded artifacts — JSON, transcript, shots on disk):

| route | LCP | CLS | step long task | w6 reference (10-30) |
|---|---|---|---|---|
| /ar | **1972 ms ✓** | **0.0000 ✓** | — | 1952 / 0.0000 |
| /ar/robotics/rb-ik | **1684 ms ✓** | **0.0003 ✓** | **87 ms ✓** | 1716 / 0.0003 / 115 |
| /ar/python/py-loops | **1716 ms ✓** | **0.0000 ✓** | **125 ms ✓** | 1692 / 0.0003 / 126 |
| /ar/networking/nat | **1692 ms ✓** | **0.0003 ✓** | LOUD SKIP — no next-step control on the phone view (phoneHidden, D18) | 1700 / 0.0003 / skip |

Run 1 (same build, an earlier pass the same hour): /ar 1888/0 · rb-ik
1656/0.0003/122 · py-loops 1664/0.0003/**193** · nat 1660/0.0003/skip. Both
runs PASS all 7 live routes; the law's two-strike re-measure never triggered.

- **Near-budget note, disclosed**: run 1's py-loops step long task measured
  **193 ms** — within budget but only 7 ms under the 200 cap (one LoAF
  sample). Run 2 measured 125 ms, ≈ w6's 126. Both numbers are printed
  verbatim in the transcripts; nothing hidden, nothing moved.
- **LCP elements unchanged from w6's run**: home = the `.dw-rise-solid`
  subtitle paragraph; lessons = the brief paragraph (`P.leading-[1.95]`).
- **The d18-fit §7b sticky caption band (w0b) was the main new layout surface
  on lesson pages since ca642231** — measured green here: lesson CLS ≤ 0.0003,
  lesson LCP ≤ 1716 ms.
- The other dev-tip deltas are not runtime perf surfaces: dock-feedback-chip
  is unwired with package.json untouched (ORDERS 09:40 review), the rb and
  driver commits are test/driver-only, tcp-udp/dns are scene-local.

## Offline after the first visit (§6 box 2, re-proved)

`tests/pwa-offline.mjs` **ALL PASS** on the same build: SW registered +
active; shell cache 18 entries; caps respected (13/56/1 after the replay);
network cut → landing serves from cache (15 cards), the concept overlay opens
from a cached chunk, the concept page replays offline, no fatal page errors.

## Files

- `d19-cwv-law-w6b.json` — the law's raw output (run 2; profile, budgets, per-route results)
- `law-run-w6b.txt` — the full law transcript (selftest 9/9 + live 7 routes, run 2)
- `pwa-offline-w6b.txt` — the offline harness transcript (ALL PASS)
- `shots/cwv-390-*.png` — the four law screenshots (AR, 390; run 2), each viewed — see `VIEWED.md`
- `MD5SUMS.txt` — checksums of this lane's artifacts

Reproduce: `bun run build`, then `node tests/ci/d19-cwv.test.mjs`
(D19_LAW_OUT/D19_LAW_SHOTS optional), then serve `.next/standalone` and run
`AUDIT_BASE_URL=… node tests/pwa-offline.mjs`.
