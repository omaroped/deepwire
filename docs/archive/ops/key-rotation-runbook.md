# Secrets rotation runbook — S277

| secret | where it lives | rotation steps | blast radius if leaked |
|---|---|---|---|
| LLM provider key | Vercel env (prod only, S160) | provider console → revoke → new key → env var → redeploy (≤10 min); the S227 spend guard caps the damage while rotating | spend up to the daily cap |
| Upstash token (S274) | Vercel env | console → rotate REST token → env var → redeploy | rate-limit bypass (windows are also in-memory) |
| GitHub token | GitHub settings | revoke → reissue → update the Actions secret | repo write access (S141 pins limit injection paths) |
| Vercel token | Vercel account settings | revoke → reissue → update local/CI | deploy access |
| AUDIT_TOKEN (S231) | Vercel env | new random ≥32 chars → env → redeploy | /audit exposure (still robots+noindex) |

Laws:
- Rotate on: any suspicion, any personnel change, every 90 days (calendar, S264).
- A rotation rehearsal counts like the S201 rollback drill: DO it once on a
  test key before you need it scared.
- The S273 bundle scanner is the tripwire that catches a key that leaked
  INTO the product; the S246 spend dashboard is the tripwire for a key that
  leaked OUT of it.
