# Deploy runbook — first production deploy & rollback (S200/S201)

> The war room script: the first deploy happens LIVE, watched, with the logs
> open. A solo operator cannot debug a silent production — so the first deploy
> is a ceremony with receipts, and rollback is rehearsed on day one, not
> invented during the first incident.

## S200 — The first-deploy war room (order matters)

1. **Pre-flight (all green or NO deploy):**
   `bun run gates:fast` → `bun run build` → `node scripts/live-verify.mjs` (9/9)
   → tag exists (`git describe --tags`) → `git describe --dirty` clean.
2. **Deploy:** `vercel --prod` (or merge to main if Git-integration is on).
3. **Watch (in this order):** build logs → function logs (`/api/explain` cold
   start) → deployment summary → runtime logs tab pinned during the smoke.
4. **Post-deploy smoke (from the prod URL):** `AUDIT_BASE_URL=https://<domain>
   node scripts/live-verify.mjs` — the same 9 checks, now the wire truth.
   Then the S204 parity smoke: a 5-concept sample × 2 languages × paper/terminal on prod.
5. **Record:** paste the deployment URL + buildId into
   `deploy-evidence/<buildId>.md` (S198's file grows a prod row).
6. **The war-room log:** anything surprising gets a DISCOVERED.md row the same
   hour — surprises unrecorded are incidents postponed.

## S201 — Rollback rehearsal (day one, not day ten)

```bash
vercel ls                     # note the previous production deployment
vercel rollback <previous>    # the rehearsed command
node scripts/live-verify.mjs  # against prod: 9/9 on the ROLLED-BACK build
vercel rollback <latest>      # restore — the rehearsal ends green
```

- Record both live-verify outputs (rolled-back + restored) in
  `deploy-evidence/rollback-drill-<date>.md`.
- The law rollback teaches: deploys are reversible, DATA is not — the platform
  is local-first precisely so rollback never touches learner state.

## S202 — Region: fra1, by data

- The only server-side surfaces are the two API routes; everything else is
  static/CDN. Learners are Arabic-first (MENA), the operator is
  Germany-based (data controller, S255) → **fra1** (Frankfurt) minimizes
  controller-to-function distance and matches the GDPR posture.
- Probe at first deploy (S204 smoke notes the tutor RTT); revisit only with
  evidence, not habit.

## S270 — The standing deploy checklist

gates green → tag (gate-summary message) → deploy → live-verify 9/9 →
S204 parity smoke → evidence file updated → nightly summary will confirm.

## S271 — Skew protection + preview protection (the decision)

- **Skew protection: OFF for now.** The client is one route + overlays; the
  worker (S217 update toast) already reconciles old tabs. Vercel skew
  protection costs extra deployments' cold keys for a problem the SW toast
  solves at the moment of interaction. Revisit IF the feedback inbox (S206)
  shows chunk-load reports after deploys (S218's counter is the sensor).
- **Preview protection: ON (dashboard setting at project creation, S187).**
  Previews are for reviewers; an unlisted preview URL with a paid-provider
  stub (S160) is still a crawling surface for bots fishing invite links.
  Vercel Authentication: "Standard protection" for all preview deployments.

## S272 — Production access policy (solo operator, written anyway)

| capability | who | how | audit |
|---|---|---|---|
| deploy to prod | operator only | Vercel dashboard 2FA + git push to main (branch protection, S037) | deploy events |
| rollback | operator | the rehearsed command (S201) | deploy events |
| rotate provider key | operator | provider console → env var → redeploy | S277 runbook |
| read function logs | operator | Vercel log drain + dashboard | drain retention |
| change DNS | operator + registrar 2FA + registrar lock | S188 posture | registrar history |
The policy exists BEFORE the second person: every future collaborator
inherits a written boundary, not a habit.

## S276 — live-verify from a phone hotspot (🧑, first prod day)

The boarding pass test: production must serve a LEARNER's network, not just
the office/CI network. Run the wire checks from a phone on CELLULAR:
1. [ ] Phone hotspot ON, laptop joined.
2. [ ] `AUDIT_BASE_URL=https://<domain> node scripts/live-verify.mjs` → 9/9.
3. [ ] Open one concept on the PHONE itself: guided mode plays, quiz answers,
      progress persists (a reload keeps it).
4. [ ] Record: date ____ carrier ____ verdict ____.
Cellular DNS/CDN paths differ from datacenter paths — a site that only works
on the developer's network is a demo, not a product.
