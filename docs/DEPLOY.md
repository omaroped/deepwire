# DEPLOY — the one-page runbook

> Sandbox → local verify → Vercel → live smoke → rollback. Every command below
> exists in `package.json` scripts or `scripts/` — nothing hand-rolled. Header
> and env facts reflect `vercel.json` / `.env.example` at time of writing.

## 1. Preflight

```bash
bash scripts/doctor.sh
```

PASS/FAIL per line, exit non-zero on any FAIL. It checks:

- `bun` and `node` present on PATH (prints versions).
- Playwright's **pinned** chromium + chromium-headless-shell revisions (read
  from `node_modules/playwright-core/browsers.json`) exist in the browser
  cache (`~/.cache/ms-playwright`); a missing build auto-runs
  `npx playwright install chromium` and re-verifies — sandbox cache wipes
  broke gates this way before.
- `dev.log` / `server.log` sizes ≤ 10 MB (absent = clean). Bigger logs must be
  truncated/rotated before running gates or committing.

## 2. Environment

`NEXT_PUBLIC_SITE_URL` **must** be set for any Vercel/remote build — the
deploy guard in `next.config.ts` inlines it at build time and **throws** when
`VERCEL=1` without it, or when the value is localhost/127.0.0.1 (a localhost
build would bake itself into every canonical URL, sitemap, and share card).
Local builds keep the dev fallback and warn. `src/lib/env.ts` re-validates at
runtime boot and fails fast in production deploys.

The catalog lives at the bottom of `.env.example` — the law: every variable
the code reads has a row there, added in the same change as the read.

| variable | role |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical origin, inlined at build time (REQUIRED on Vercel, no trailing slash) |
| `TUTOR_PROVIDER` | `zai` (default) or `stub`; the cost law: previews run `stub`, paid keys production-only |
| `TUTOR_DAILY_TOKEN_CAP` | tutor daily spend ceiling (default 400000 tokens) |
| `AUDIT_TOKEN` | set in production → audit/proto/glyph-ruler routes answer only to `x-audit-token` (everything else gets a 404); unset = open (dev/CI) |
| `TUTOR_FORCE_ON` | preview-only: turns the tutor flag on while previews run the stub |
| `FEATURE_FEEDBACK_OFF`, `FEATURE_LABS_OFF`, `FEATURE_DRONES_OFF` | kill switches (`1` or `true`) |
| `AUDIT_BASE_URL`, `SHOT_BASE_URL`, `ASSET_BASE_URL`, `SLICE_CAP`, `RC_N` | tooling only — never read by the app |
| `VERCEL`, `VERCEL_ENV`, `VERCEL_URL`, `VERCEL_GIT_COMMIT_SHA`, `NODE_ENV` | platform-provided, read-only — never set by hand |

## 3. Verify locally (exact rehearsal of CI)

```bash
bun run gates:fast        # gates:commit + gates:ci (typecheck, lint, contracts, motion gates, docs-lint, worklog gate, …)
SW_KILL=1 bun run build   # sw-kill → copy AGENTS/LAWS/LEDGER into public/ledger → next build → assemble .next/standalone (+ static, + public)
PORT=3100 bun run start   # serves .next/standalone/server.js; the smoke tests hardcode :3100 (CI boots PORT=3100 too)
node tests/prod-smoke.mjs # landing → lazy overlay → deep link → palette → lab → theme; fails on any page error or hydration mismatch
```

- `SW_KILL=1` kills a stale `public/sw.js` first so the old service worker
  cannot shadow the fresh build.
- `PORT=3100` matters: `bun run start` alone serves the standalone default
  (:3000) and the smoke would talk to nothing. The :3100 convention is the
  same one the audit tooling uses.

## 4. Deploy (Vercel)

1. Import the repo — framework auto-detects Next.js. `vercel.json` already
   carries `regions: ["fra1"]`, `bunVersion: "1.x"`, the security-header set,
   per-route `Cache-Control` rules, and bun-with-npm-fallback install/build
   commands. Do not duplicate any of it in the dashboard.
2. Project Settings → Environment Variables: `NEXT_PUBLIC_SITE_URL`
   (Production + Preview; the build guard fails without it) and
   `AUDIT_TOKEN` (Production) to close the audit routes. Previews keep the
   tutor off the paid provider (cost law).
3. Deploy from `main`. The Vercel build runs `bun run build` (no `SW_KILL`),
   which leaves the freshly built `public/sw.js` in place for the PWA.

## 5. Post-deploy smoke (live URL)

`tests/prod-smoke.mjs` and `tests/pwa-offline.mjs` currently hardcode
`http://localhost:3100` and take **no** env var or CLI arg (verified by
reading both). A scripted live-URL smoke therefore needs those scripts
extended to accept a base URL first (proposed follow-up, not done here).
Checks that work against the live URL today:

```bash
BASE=https://your-domain.example
curl -sSI "$BASE/"            | grep -Ei 'content-security|x-frame|x-content-type|referrer-policy|permissions-policy|strict-transport|reporting-endpoints'
curl -sSf "$BASE/sitemap.xml" | head -n 4   # rendered by src/app/sitemap.ts — must show the production origin
curl -sSf "$BASE/robots.txt"              # static public/robots.txt
curl -sSf "$BASE/api/health"              # liveness + commit sha (from VERCEL_GIT_COMMIT_SHA)
curl -sSf "$BASE/api/version"             # same sha, app layer
```

PWA offline walk on the live URL (manual until the script takes a base URL):
load `/`, confirm the service worker registers (DevTools → Application),
then Network → Offline and reload — the shell must render.
`node tests/pwa-offline.mjs` remains the authoritative local proof.

CSP ships **Report-Only**; violations POST to `/api/csp-report` (204, JSON
line in the platform logs). Triage tree + the enforcement flip procedure:
`docs/ci/csp-triage.md`.

## 6. Rollback

- Instant: Vercel dashboard → Deployments → previous production deployment →
  Promote to Production (or `vercel rollback` via CLI). No env change needed.
- Deliberate: revert the offending commit(s) on `main` and let the deploy run,
  or Redeploy a known-good older deployment from the dashboard.
- Header-only emergencies (CSP/HSTS) are one-line edits in `vercel.json` —
  see `docs/ci/csp-triage.md` and the staged HSTS ladder doc in
  `docs/archive/ops/`.

## Security headers (audit snapshot)

All security headers live in `vercel.json` **only** — `next.config.ts` defines
no `headers()` (no duplication; it only sets `poweredByHeader: false`).
Applied to every route:

| header | value | status |
|---|---|---|
| X-Content-Type-Options | `nosniff` | present |
| X-Frame-Options | `DENY` | present |
| Referrer-Policy | `strict-origin-when-cross-origin` | present |
| Permissions-Policy | `camera=(), microphone=(), geolocation=(), interest-cohort=()` | present |
| Content-Security-Policy-Report-Only | self-only policy + `Reporting-Endpoints` → `/api/csp-report` | present, **Report-Only** (not enforced yet) |
| Strict-Transport-Security | `max-age=300` | present (HSTS ladder stage 1 — climb per ladder) |
| X-DNS-Prefetch-Control / Cross-Origin-Opener-Policy | `on` / `same-origin` | present |
| X-Robots-Tag | `noindex, nofollow` on `/audit` | present (locale audit routes use metadata robots) |

Recommendations (NOT applied here — owner decision):

1. Enforce the CSP (Report-Only → enforced, one-line change) after a clean
   report week per `docs/ci/csp-triage.md`.
2. Climb the HSTS ladder (`max-age=604800` → `31536000`; `includeSubDomains`
   only at the final stage).
3. Add `Cross-Origin-Resource-Policy: same-origin` (cheap win; COEP is
   intentionally absent — it would break the pyodide/monaco workers).
