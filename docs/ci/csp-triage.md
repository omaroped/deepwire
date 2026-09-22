# CSP: the triage tree + the enforcement flip (S212)

## The triage tree (what to do with a Report-Only violation)

```
a violation arrives (docs/ci/nightly + /api/csp-report JSON lines)
│
├─ directive = script-src ──────────────────────────────────────
│   ├─ source is first-party bundle (/_next/static/…)   → policy bug: FIX THE POLICY
│   ├─ source is a known worker (blob:, pyodide, monaco) → worker-src already allows —
│   │                                                      check effective vs violated
│   └─ source is third-party/unexpected                  → PRODUCT BUG or compromise:
│                                                          triage in DISCOVERED.md, never widen for it
├─ directive = style-src / img-src ─────────────────────────────
│   └─ inline styles/canvas data:                       → known debt (documented in S209),
│                                                          tighten in the W5 editorial pass
├─ directive = connect-src ─────────────────────────────────────
│   └─ anything ≠ 'self'                                → PRODUCT BUG (no third-party calls exist)
├─ directive = frame-ancestors / form-action / base-uri ────────
│   └─ ANY report                                        → ACTIVE ATTACK PROBE — escalate same day
└─ directive = default-src ─────────────────────────────────────
    └─ unexpected vector                                 → read the full report JSON, then re-triage
```

## The enforcement flip (the reviewed PR)

1. One week of Report-Only with ZERO unexplained product violations.
2. The flip PR: `Content-Security-Policy-Report-Only` → `Content-Security-Policy`
   (single header edit in vercel.json), description links the triage table.
3. The Playwright walk BEFORE merge (needs the remote, S041): home → a 3-concept sample
   (one per mode) → lab → palette → glossary → settings, asserting zero console
   CSP reports on enforced policy across paper/terminal × ar/en.
4. Rollback = revert one line; the Report-Only header returns.

## The nonce question (honest deferral)

Next App Router inlines framework bootstrap scripts; a nonce pipeline means
middleware-generating per-request headers + threading `nonce` through every
inline script — a W5-scale change. The Report-Only week decides it with data:
if `script-src 'unsafe-inline'` produces no first-party friction beyond the
known inline set, the W5 pass adds nonces; until then the deferral is a
recorded decision, not an omission.
