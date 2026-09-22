# Threat model — DeepWire v0.9.x (S225)

> Assets first, then who wants them, then what stops it. Solo-operator honest
> scope: the model covers everything reachable from the deployed URL; the two
> API routes are the only attack surface that executes per-request.

## Assets (what is worth stealing or breaking)

| asset | where | impact if lost |
|---|---|---|
| LLM provider key + quota | server-side env (never bundled) | spend drain (S227 guard), tutor outage |
| learner progress (localStorage) | learner device only | privacy harm is MINIMAL (no server copy) — availability harm only |
| feedback messages | server logs | contains learner text — must not leak PII into public sinks |
| audit/golden evidence | repo + reports | falsified quality claims if tampered (S141 pins, MANIFEST.sha256) |
| repo / deploy pipeline | GitHub + Vercel | code injection → function compromise → key theft |
| the audit probe (/audit) | app route | internal QA surface — must not be indexable/reachable in prod (S231) |

## Actors (who might attack, honestly ranked)

1. **Opportunistic bots** — scrape, spam /api/feedback, probe /api/explain for
   free LLM usage. MOST LIKELY. Answered by: rate limits (S226), spend guard
   (S227), input hardening (S228), honeypot (S230).
2. **Prompt-injection payloads** — learner text carrying "ignore instructions"
   payloads. Answered by: untrusted-data separation (S229), output never
   executed (rendered as text), deterministic fallback.
3. **Hostile crawler/indexer** — indexing QA surfaces. Answered by: robots +
   X-Robots-Tag (S236), /audit gate (S231).
4. **Supply chain** — a compromised dependency. Answered by: frozen lockfile,
   Renovate-with-teeth, pinned actions, nightly vuln scan (S232/S233).
5. **Depersonalized griefers / insiders** — out of solo scope beyond the
   controls above; recorded so the decision is explicit, not accidental.

## Controls map (step → control)

| threat | controls (step ids) |
|---|---|
| LLM spend drain | S226 rate limits · S227 daily budget + deterministic fallback |
| API abuse | S228 schema+size validation · S230 feedback honeypot/dedupe |
| Prompt injection | S229 separation + text-only rendering |
| QA-surface exposure | S231 /audit gate · S236 robots/noindex |
| Supply chain | S232 weekly scan · S233 frozen install + trustedDeps review |
| Key leakage into bundle | S273 bundle grep as CI |
| Evidence tampering | S141 pinned actions · MANIFEST.sha256 · governed promote (D-023) |

## Explicit non-goals

- DDoS volumetric protection (platform-level concern; Vercel edge absorbs).
- Learner-device malware (out of reach; local-first minimizes the blast radius).
- Legal attacks on content (handled by the rights process, S046/S262).
