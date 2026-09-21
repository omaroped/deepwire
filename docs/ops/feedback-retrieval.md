# Feedback retrieval — where beta notes actually go (S206)

The `/api/feedback` route is deliberately database-free: it validates, then
writes ONE structured JSON line to the server log (bounded pass-through
context: conceptId, step, mode, theme, viewport, url, UA — no free-text in
the context; the note is capped at 2,000 chars). Retrieval:

1. **Vercel log drain** (S275 wiring): project → Settings → Logs → Log Drains
   → point at the storage of choice (e.g. Axiom/Datadog/free-tier endpoint).
   Filter: `source=api` + route `/api/feedback`.
2. **Manual (beta volume):** Vercel dashboard → Deployments → Functions →
   `/api/feedback` → Runtime Logs. Each request prints the full JSON record.
3. **Local/dev:** the dev server console prints the same record.
4. **Honest sink law:** until a drain is attached, feedback exists only as
   long as platform log retention (Vercel: hours–days). The beta plan
   (S279) schedules a drain BEFORE stage-1 cohort access — a beta whose
   feedback silently expires is a beta that did not listen.
