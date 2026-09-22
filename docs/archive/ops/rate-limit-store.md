# Rate-limit store provisioning — S274 (🤝 create; the code is ready)

The S226/S230 in-memory windows are per-INSTANCE. The distributed store
makes them per-GLOBAL. The swap is ONE function (`hit()` in api-guard.ts):

1. 🤝 Create the Upstash Redis (free tier suffices for the beta) in the
   same region as the functions (fra1 — S202 keeps the round-trip <5ms).
2. Set `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (S191 catalog
   + Vercel env; production-only — previews rate-limit in-memory).
3. Implement `hit()` with an INCR+EXPIRE sliding window (≤15 lines); the
   call sites do not change.
4. The spend counter (S227) moves to the same store in the same PR — the
   budget becomes truly daily, not per-instance-daily.

Decision box: date ____ store ____ region ____ env vars set ____
