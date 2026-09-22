# Monitoring runbook (S246–S254)

> One file, sectioned per step. The reads: every alert carries a runbook
> permalink; every threshold has a why; the tone is 90-day-outage calm (S248).

## S246 — Dashboards (queries on the ONE log shape)

Four panels, all reading `{t,kind,route,status,ms,provider,fallback}` lines:
1. **Tutor health**: fallback rate = `fallback:true / total` (green <5%),
   p50/p95 `ms` by provider, 429 count (S226 hitting = abuse or popularity).
2. **Spend/day**: token estimates summed per day (S227) against the cap —
   the chart IS the budget conversation.
3. **Feedback volume**: rows by category/day — a spike in `overlap` = a
   broken scene shipped.
4. **Health probe**: /api/health verdict + sha drift (a monitor seeing a
   SHA it does not recognize = a deploy nobody logged).
Panels are implemented as log-drain queries (S275); until the drain exists,
the same greps run against Vercel runtime logs by hand.

## S247 — Alert rules + on-call (the operator is Gorg)

| alert | threshold | why | runbook |
|---|---|---|---|
| health down | 2 consecutive /api/health fails ≥30s apart | one fail is a network blip; two is a machine | deploy-runbook.md §S201 (rollback) |
| fallback rate >25% for 30 min | provider outage or key death | learners get answers but degraded | provider-key rotation (S277) |
| 429 burst | >100 distinct IPs in 10 min | abuse or a viral link | api-guard caps + S274 store |
| spend ≥80% of daily cap | S227 counter | the meter talking BEFORE the learner notices | raise cap consciously or let fallback answer |
| nightly red (product) | S184 index RED row | a real regression shipped | DISCOVERED.md + the failing gate's report |
Every alert names its runbook page INSIDE the alert body — an on-call who
must hunt for the runbook is an on-call who improvises.

## S248 — The public status page (optional, voice matters)

- A minimal status.example page fed by the health monitor: green/degraded/
  down + one line in AR and EN. 90-day-outage calm: no exclamation marks,
  no ETA promises you cannot keep, updates on a stated cadence ("next
  update in 30 min") even when the update is "still investigating".
- Solo-operator honesty: it is OPTIONAL until there are learners to inform
  (S279 stage 1); the decision and the template live here so starting it
  costs an hour, not a debate.

## S249 — Probe design respects the system

- Continuous (every 5 min): `/api/health` 200 + home 200 + ONE concept URL
  200 with a crawler-identity UA (no JS) — the cheapest checks that cover
  the most likely failures.
- NEVER: the audit probe with real states (that is the nightly's job), the
  tutor with real questions (spend law S227), or any request pattern a
  learner would not produce.
- The probe identifies itself (`User-Agent: deepwire-monitor/1.0`) so its
  noise is filterable in every log query.

## S250 — The anti-flap ladder + maintenance windows

- Alerts escalate on a LADDER, not a trigger: 2 fails in 5 min → page;
  3 fails → page + status page degraded; 20 min of red → incident note.
  The ladder kills the 3 a.m. page for a blip that self-heals at 3:04.
- Retries come from a SECOND region (a second probe point, not the same
  box retrying through the same dead path).
- Maintenance windows are ANNOUNCED on the status page with start/end and
  suppressed in the alert rules (planned work must not page the person
  doing it).

## S252 — Cert & domain expiry monitors (+ the first false alarm ritual)

- External checks (free tiers): TLS-cert expiry (alert at T-21), domain
  registration expiry (alert at T-45 — the S188 auto-renew is the primary,
  the monitor is the backstop), and the HSTS header still at its ladder
  value (S208 — a silently TRIPLED max-age is a lockout in progress).
- The FIRST FALSE ALARM is a required ritual: once the monitors run, force
  one false alarm on purpose (point a test monitor at a dead port) and walk
  the acknowledge→resolve path. An alert path never exercised is an alert
  path that will page you wrong at 3 a.m.

## S253 — Monitor coverage review (the gap list)

Every user-facing route + both functions, mapped to a monitor:
| surface | monitor | cadence |
|---|---|---|
| / (home) | S249 continuous | 5 min |
| 62 concept routes | live-verify S195 (deploy-triggered + nightly) | per deploy / nightly |
| /api/explain | S246 dashboard + S247 fallback/429 alerts | continuous via logs |
| /api/feedback | S246 volume panel + 429 alert | continuous via logs |
| /api/health | S249 continuous | 5 min |
| /audit | NEGATIVE monitor: expect 404 from the internet (S231) | daily |
| sw.js | served + version drift check | per deploy |
| sitemap/robots | live-verify S196 | per deploy |
Gaps after this review: NONE on routes; the two UNMONITORED residues are
honest — learner-device storage health (S223/S224 show it TO the learner,
nobody else) and provider-side quota (spend guard approximates).

## S254 — Observability honesty note (what this stack CANNOT see)

The privacy-first, local-first choice BUYS blindness, on purpose:
- No per-learner journeys server-side — we cannot see where a learner
  actually dropped off (only our own synthetic learner + local analytics
  they may choose to show us in feedback).
- No crash dashboards — device errors live in the learner's local ring
  buffer (S243); we see nothing unless they paste it.
- No real-device perf truth — vitals exist locally (S242) until the S241
  opt-in beacon ships AND learners choose it.
- The 4GB sandbox: no production-traffic rehearsal — all load numbers are
  projections (S170) until real users exist.
Every future feature that proposes to close one of these blindnesses must
argue against this page, not against nobody.
