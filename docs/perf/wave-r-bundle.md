# Wave R-A — next.config optimizer flags + post-flag bundle truth + LazyMotion verdict

> Agent: sub-agent R-A · Date: 2026-10-11 · Next.js 16.1.3 (Turbopack) · standalone output
> Scope: residual units R1 (optimizer flags) + R2 (LazyMotion decision) from
> `docs/archive/plan/optimization-waves.md` RECONCILIATION. No app-code changes; `next.config.ts` only.

## 1. Flags applied (R1)

| Flag | Location | Status | Evidence |
|---|---|---|---|
| `productionBrowserSourceMaps: false` | top level | **KEPT** — explicit documentation of intent (was already the implicit default) | schema: `config-schema.js:575` |
| `compiler.removeConsole: { exclude: ["error","warn"] }` | `compiler` | **KEPT** — verified selective stripping (below) | schema: `config-schema.js:406` |
| `experimental.optimizePackageImports: ["lucide-react","framer-motion"]` | `experimental` | **KEPT** — accepted by Next 16.1.3 (build log: "Experiments (use with caution): · optimizePackageImports"); confirmed this is the Next 16 location | schema: `config-schema.js:318` inside `experimental` |

No flag errored at build time; nothing was dropped. All prior comments/keys in `next.config.ts`
preserved; a comment above each new flag records why (resource-minimization deploy directive).

### removeConsole verification (prod chunks)

- `console.log|info|debug(` → **0 occurrences** in app chunks; exactly **1 survivor** in all of
  `.next/static/chunks/*.js`: React Flow vendor code (`React Flow: trigger node changes`,
  debug-flag-guarded) in `7a79b47808e2cab3.js`. Negligible.
- `console.error` still present in ≥5 chunks → `exclude: ["error","warn"]` respected.

### Source maps

`productionBrowserSourceMaps:false` holds for all client chunks. One exception observed: a single
`.next/static/chunks/a6dad97d9634a72d.js.map` (the `noModule` polyfill chunk's map) is emitted by
Turbopack regardless. Cosmetic; not referenced by modern browsers.

## 2. Before/after — initial-route JS (the ONE definition: `scripts/lib/measure-initial-js.mjs`)

| Measurement | KB gz (initial route `/` → `/ar` graph) | Verdict vs warn 190 / fail 200 |
|---|---|---|
| Baseline (committed `bundle-baseline.json`) | 201.1 | ✗ at fail line |
| Campaign claim (W4, pre-flags) | 180.5 | ✓ PASS |
| **This measurement (post-flags, fresh build)** | **180.5** (`bundle-delta`: "180.5 KB (−20.6 KB ✓) — PASS") | ✓ PASS, −19.5 margin |

**Honest reading: the three flags are net-zero on initial-route JS.** Expected: source maps were
already off by default; `removeConsole` only strips calls that existed (app code had ~none in the
initial graph); `optimizePackageImports` mainly helps barrel-heavy graphs, and this repo already
uses named lucide imports + lazy boundaries everywhere. The flags are kept as **guardrails** (they
protect the number against future regressions, e.g. someone adding a `console.*` debug pass or a
barrel import), not as wins.

Route truth (build tail): `/ar`, `/en` SSG; 124 `/[locale]/[course]/[concept]` paths SSG;
`/ar/offline`, `/en/offline` SSG; `audit`, `glyph-ruler`, `proto/*` dynamic (dev tools);
5 API routes dynamic; proxy/middleware present. Build: ✓ compiled 23.4s, 139/139 static pages,
zero warnings.

## 3. Top-10 client chunks (gzip bytes, `ls -S` + `gzip -c | wc -c`)

| gzip KB | Chunk | Role (marker probe) | In `/ar` initial graph? |
|---|---|---|---|
| 512.2 | `fddfbcea54b7f5c9.js` | networking SCENE/quiz graph (lazy course chunk) | NO |
| 96.8 | `aef1ad1fc9d19c47.js` | shared lazy graph | NO |
| 70.6 | `7a79b47808e2cab3.js` | React Flow / xyflow (labs) | NO |
| 69.3 | `e2e48bb789df9d7d.js` | react-dom | YES |
| 68.0 | `575609a4db52a869.js` | shared | NO |
| 42.1 | `8d81740bb85b68c3.js` | **framer-motion runtime** | NO (lazy) |
| 42.1 | `638cf8e16a8f7158.js` | **framer-motion runtime** (different bytes, ~same size) | NO (lazy) |
| 38.6 | `a6dad97d9634a72d.js` | `noModule` polyfill (excluded from the 180.5 number) | YES (nomodule only) |
| 32.8 | `330c3b111e5a2017.js` | framework/core | YES |
| 16.9 | `9b125fe2fff339a1.js` | shared | NO |

Dissection of the hydration-critical graph (`dissect-initial-js.mjs`, route `/`): 15 `<script>`
files, 219.5 KB gz gross → 180.5 KB after the canonical `noModule` exclusion. Preload-only links: 0.

## 4. LazyMotion verdict (R2): **NO-GO**

**framer-motion is NOT in the initial route graph of `/ar`.** Evidence:

- `/ar` HTML references 15 chunk files; **zero** of them match `AnimatePresence|motionComponentSymbol|framerAppearId|LayoutGroup`.
- `rg -c "framer-motion" .next/static/chunks/*.js` → **0 files** contain the literal module id.
- Motion runtime exists only in two **lazy** chunks (`638cf8e16a8f7158.js`, `8d81740bb85b68c3.js`,
  42.1 KB gz each, byte-different → compiled into two course subtrees), never fetched by the `/ar`
  initial HTML.

LazyMotion (86-file migration to `m` + `domAnimation` features) would therefore win **0 KB** on
initial JS — the number it exists to improve is already clean. It could only shrink the two lazy
motion chunks (~84 KB gz gross, likely ~42 KB net dedup) on deep course routes. That is a
**post-deploy candidate**, not worth the 86-file churn risk pre-deploy.

Side observation (cheap future win, not taken now): the near-identical motion runtime compiled twice
(~42 KB duplicated) suggests the course chunk grouping shares motion per subtree; a Turbopack
chunk-grouping tweak or a single shared motion chunk could reclaim ~42 KB on those routes with zero
API changes.

## 5. Build warnings

None. Turbopack compiled clean (23.4s), TS pass clean, 139/139 pages generated, no schema
complaints about the new flags. Only notices: telemetry banner and the intentional
"Experiments (use with caution)" listing.

## 6. Method notes

- Server: standalone `.next/standalone/server.js` on :3100 (`PORT=3100 NODE_ENV=production`),
  200 from `/ar` before measuring; killed after.
- Pitfall found: background server processes are reaped when a tool call ends — the server and the
  measurement scripts must run inside the SAME shell session (first two measurement attempts hit
  "Unable to connect" because the server had died between calls, not because of the scripts).
