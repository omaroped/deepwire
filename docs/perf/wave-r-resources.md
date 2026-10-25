# Wave R-B1 — Server Boot/RSS + Client Heap-Growth Proof

> Agent: subagent R-B1 · Date: 2026-10-11 · Units R3 + R4 of Wave R (residual gaps R3/R4 from
> the RECONCILIATION table in `docs/archive/plan/optimization-waves.md`).
> Directive context: "minimum consumption of the resources" — this is the first
> resource-consumption artifact of the campaign. Report-only: no src/config/sw changes.

## 1. Environment

| Item | Value |
|---|---|
| VM | 4 GB, shared vCPU (dev box; not a dedicated box) |
| Node | v24.21.0 (heap harness) |
| Bun | 1.3.14 (standalone server runtime) |
| Next | 16.1.3 (standalone output, pre-built by prior agent — not rebuilt) |
| Server | `PORT=3100 NODE_ENV=production bun .next/standalone/server.js` |
| Browser | Playwright 1.62.1, bundled Chromium headless (~/.cache/ms-playwright) |

## 2. UNIT R3 — Boot time + server RSS

Boot = wall-clock from process spawn to **first HTTP 200** on `/ar` (poll every 1–2 s,
`curl -s -o /dev/null -w "%{http_code}"`). Two independent cold boots measured:

| Metric | Sample 1 | Sample 2 | Verdict |
|---|---|---|---|
| Boot → first 200 (`/ar`) | **601 ms** | **565 ms** | ~0.6 s (Next logs `Ready in 75–81 ms`; the rest is bun startup + first request) |
| Idle RSS (30 s after boot, no requests) | 139,260 KB | 138,772 KB | **~136 MB** |
| Loaded RSS (after `/ar`, `/en`, `/ar/python/py-variables` ×2 each) | — | 141,588 KB | **~138 MB** |
| **Loaded − idle delta** | — | **+2,816 KB** | **+2.8 MB** for 6 route renders |
| RSS after the 20-navigation crawl (§3) | — | 152,252 KB | **~149 MB** worst observed |

Readings are rock-stable across two boots (±0.5 MB) and the route-render delta is ~0.5 MB
per prerendered page with no upward drift — the standalone server has no leak-shaped
behavior on the server side either.

### What this means on a small VPS

- **Idle ~136 MB / worst-observed ~149 MB** for the whole production server (bun + Next
  standalone, serving prerendered HTML/RSC + API routes).
- **256 MB container**: feasible but tight (53–58% of the limit at idle; bun spike + one
  concurrent request burst could graze it). Not the recommended floor.
- **512 MB container**: comfortable — server fits in ≤30% of the limit, leaving room for
  page cache, logs, and a reverse proxy (caddy/nginx ~20–40 MB) on the same box. A 512 MB
  VPS can serve this app with a large safety margin; 1 GB is generous.
- Static prerender means RAM does not scale with route count at runtime (HTML is read from
  disk); the observed +2.8 MB / 6 renders plateaus because pages share the same chunk cache.

## 3. UNIT R4 — Client heap growth over 20 navigations

Harness: `scripts/wave-r-heap.mjs` (Playwright chromium headless, CDP
`Performance.getMetrics` → `JSHeapUsedSize`; navigation set = spec's homepage-anchor
collection with a build-output fallback, see §5).

### Run A — official 20-nav proof (spec assertion)

No GC between navs (samples include garbage by design); 3 s settle + forced GC before the
final sample. Baseline = heap at sample 3 (first reading once 3 samples exist).

| Sample | Heap (MB) | DOM nodes | JS listeners |
|---|---|---|---|
| initial (load + 2 s) | 5.7 | 1,606 | 381 |
| after nav 5 | 30.3 | 13,053 | 3,057 |
| after nav 10 (baseline) | 46.4 | 24,199 | 5,837 |
| after nav 15 | 69.6 | 36,439 | 8,685 |
| after nav 20 | 82.9 | 48,120 | 11,501 |
| **final (3 s settle + forced GC)** | **7.1** | **1,996** | **430** |

**VERDICT: PASS** — final 7.1 MB < 2 × baseline 46.4 MB (**0.15×**; vs initial: 1.25×).
The monotonic climb while pages are alive is live page content + uncollected garbage;
after one forced GC every counter collapses to initial levels (nodes 48,120 → 1,996,
listeners 11,501 → 430). **Nothing is retained across navigations** — the w3-delta leak
fix holds under a 20-navigation crawl.

### Run B — supplementary: GC after every navigation (10 navs, report-only)

Run A triggered the FAIL branch's spirit-check: growth was still linear at nav 20 with no
plateau visible pre-GC. Run B discriminates "accumulated garbage" (reclaimed) from
"retained growth" (leak) by forcing GC before every sample.

| Nav (each post-GC) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | final |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Heap (MB) | 4.7 | 6.8 | 6.9 | 6.9 | 6.7 | 6.8 | 6.8 | 6.9 | 6.9 | 6.9 | 6.8 |
| Nodes | 1,334 | 2,104 | 1,981 | 1,910 | 1,841 | 1,914 | 2,097 | 2,006 | 1,979 | 1,941 | 1,941 |

Flat across all 10 navigations (±0.2 MB, **1.00× baseline**, 1.20× initial). Zero
cross-navigation retention; no slow leak. Run A's FAIL condition (`>2×`) did not trigger
(0.15×), so no allocation-sampling retainer pass was required.

## 4. Method notes

- **Same-session law**: this sandbox reaps background processes between tool calls, so
  every measurement pairs server boot + measurement inside one shell invocation. Boot
  numbers are from two clean cold boots; the loaded-RSS delta is same-process
  (idle→loaded on one boot), which is the honest delta.
- RSS = `ps -o rss= -p <bun server pid>` (KB). Idle window = 30 s with zero requests after
  first 200. Loaded = 6 successful renders (3 routes × 2), 2 s settle, then sampled.
- Heap = CDP `Performance.enable` + `Performance.getMetrics` → `JSHeapUsedSize` (bytes) on
  the page's CDP session; `window.gc` is unavailable in stock headless chromium, so forced
  GC uses CDP `HeapProfiler.collectGarbage` (equivalent full GC for this purpose).
- Navigation set: spec collects `a[href^="/ar"]` from the homepage — this app's homepage
  ships **zero `<a>` elements** (journey graph navigates programmatically via click
  handlers; verified 0 anchors at t=2/4/6/8 s post-load, SSR HTML likewise has none).
  Fallback derives 20 distinct real routes deterministically from prerendered
  `.next/server/app/**/*.html` (spread across all tracks + both locales); the script
  prefers anchors if any ever appear.
- Per-nav dwell: `waitUntil: 'load'` + 1 s; 0 navigation errors across both runs; 0 page
  errors in probe runs. All 20/10 targets returned 200.
- Verdict formula (spec): `final_heap < 2 × heap_at_sample_3`.

## 5. Findings for the orchestrator (report-only, no action taken)

1. **Sev-low SEO observation**: homepage renders zero `<a>` elements server-side —
   crawlers without JS see no internal links from `/ar` (title/text render fine; no
   errors). Worth a future wave decision (e.g., an SSR crawlable link rail), not a bug in
   this unit's scope.
2. Headroom summary for deploy docs: **server fits a 512 MB container with ≥65% headroom;
   boot ~0.6 s; client heap returns to baseline (7.1 MB) after GC even after 20 navigations.**
