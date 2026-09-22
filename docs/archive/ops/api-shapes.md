# API shapes — the two-page contract (S278)

## POST /api/explain — the Arabic tutor

Request (JSON, ≤8 KB, 12 req/5 min/IP, spend-guarded):
```json
{ "conceptId": "ip-address", "lang": "ar|en", "mode": "guided|loop",
  "stepIndex": 0, "question": "…", "history": [{"role":"user|assistant","content":"…"}] }
```
200 → `{ "answer": "text", "provider": "zai|offline", "offline": bool }`
Errors: 400 shape · 404 unknown concept · 413 too large · 429 rate limit (+retry-after) · 503 over daily spend (+retry-after 3600, the deterministic fallback still answers in-app)
Laws: the question is UNTRUSTED DATA (S229); output is rendered as text only; previews get `TUTOR_PROVIDER=stub` (S160).

## POST /api/feedback — the beta sink

Request (JSON, ≤16 KB, 8 req/10 min/IP, honeypot field `company` never sent):
```json
{ "category": "animation|overlap|translation|content|praise|other",
  "message": "≤2000 chars", "lang": "ar|en", "theme": "paper|terminal",
  "context": { "conceptId", "step", "mode", "surface", "viewport", "url", "userAgent" },
  "clientTs": "…" }
```
200 → `{ "ok": true, "id": "fb-…" }` (bots get `fb-dropped`, duplicates `fb-duplicate`)
Errors: 400 · 413 · 429 (+retry-after)
Laws: bounded field lists (mass-assignment-proof, S239); NO full IP in records; JSON-line log sink (S244/S275).

## GET /api/health · GET /api/version

Public, no-store. health: liveness + sha + sw version + cached provider state (never wakes the provider). version: build identity + resolved flags (S267). /api/csp-report: browser CSP reports only (S211), 204-always.
