# live-verify — the wire truth

> base `http://localhost:3100` · buildId `eUITOA-5FBpsRCcWEQiET` · verdict **GREEN** · 2026-09-21T23:56:20.232Z

| step | check | verdict | detail |
|---|---|---|---|
| S195 | home 200 no-JS | green | 200 · 51ms |
| S195 | all 62 concept URLs 200 no-JS | green | 62/62 ok · p50 4ms · max 21ms |
| S195 | guided deep-link 200 | green | 200 · 3ms |
| S196 | sitemap covers the manifest | green | 200 · 63 locs · manifest coverage 62/62 |
| S196 | robots.txt disallows /api/ and /audit | green | 200 · rules present |
| S197 | pyodide wasm immutable | green | 200 · standalone surface (vercel.json not applied by node) · DECLARED "public, max-age=31536000, immutable" (want immutable) — served header verified at S284 |
| S197 | monaco immutable | green | 200 · standalone surface (vercel.json not applied by node) · DECLARED "public, max-age=31536000, immutable" (want immutable) — served header verified at S284 |
| S197 | sw.js must-revalidate | green | 200 · standalone surface (vercel.json not applied by node) · DECLARED "public, max-age=0, must-revalidate" (want max-age=0) — served header verified at S284 |
| S196 | /offline 200 | green | 200 · 3ms |
| S214 | declared X-Content-Type-Options | green | vercel.json="nosniff" (want *nosniff*) — served assertion at S284 |
| S214 | declared X-Frame-Options | green | vercel.json="DENY" (want *DENY*) — served assertion at S284 |
| S214 | declared Referrer-Policy | green | vercel.json="strict-origin-when-cross-origin" (want *strict-origin-when-cross-origin*) — served assertion at S284 |
| S214 | declared Permissions-Policy | green | vercel.json="camera=(), microphone=(), geolocation=(), interest-cohort=()" (want *camera=()*) — served assertion at S284 |
| S214 | declared Strict-Transport-Security | green | vercel.json="max-age=300" (want *max-age=*) — served assertion at S284 |
