# Vercel setup — the human boarding pass (S187/S188 prepared materials)

> Agent-side preparation complete. The two 🧑 acts (account-bound) are the only
> blockers: (1) create the project, (2) buy the domain + DNS. Everything else in
> Wave 2's deploy track is wired from `vercel.json` + `src/lib/env.ts`.

## S187 — Create the Vercel project (🧑, ~5 minutes)

1. vercel.com → **Add New → Project** → import the `deepwire` repo (after S041 creates the remote).
2. **Plan decision (record in the box below):** Hobby is for non-commercial use
   only. If any monetisation is planned — even future ads/sponsorships — choose
   **Pro**. The tutor function needs **> 45 s maxDuration** (S203 sets
   `maxDuration = 60`); confirm the plan's function limit before relying on it.
3. Do NOT set env vars in the dashboard one-by-one — the catalog lives in
   `.env.example` + `src/lib/env.ts` (S191/S265); paste values per environment.
4. Framework preset: Next.js (auto-detected); install command `bun install`;
   build command `bun run build` (from `vercel.json` — S189 keeps it one-source).

```
Decision box (fill at creation):
  date: ______  plan: Hobby / Pro (strike one)  reason: ____________________
  function maxDuration confirmed: ____ s   project name: __________________
```

## S188 — DNS before linking (🧑, ~30 minutes + propagation)

1. Buy the domain (registrar with DNSSEC + auto-renew). A lapsed domain is a
   platform hostage situation — set the T-30 renewal reminder NOW.
2. In the registrar, add per Vercel's instructions:
   - apex `A 76.76.21.21` (or ALIAS/ANAME if the registrar supports it)
   - `www CNAME cname.vercel-dns.com`
3. Verify before linking (run these, paste outputs into the decision box):
   ```bash
   dig +short <domain> A
   dig +short www.<domain> CNAME
   ```
4. Enable **DNSSEC** at the registrar; add a **CAA** record limiting issuers to
   `letsencrypt.org` (Vercel's CA); registrar lock ON; store the transfer auth
   code OFFLINE (password manager + printed copy).
5. The www→apex redirect is configured in the Vercel dashboard (S193) — domain
   records FIRST, redirect second, never both half-done.

```
Decision box (fill at DNS):
  date: ______  registrar: ____________  DNSSEC: on/off
  dig +short A: ____________   CNAME: ____________
  CAA record: ____________  auto-renew: on  T-30 reminder set: yes/no
```

## After both boxes are filled

Continue with S189–S193 in order (project wiring is already committed; the
first deploy is the S200 war room, runbook at `docs/ops/deploy-runbook.md`).

## S193 — Domain apply (🧑, after S188 propagation)

1. Vercel project → Settings → Domains → add apex + `www`.
2. Set **www → apex redirect** (301) in the domain settings — one canonical host
   or every share card splits its equity.
3. Wait for certificate issuance (Let's Encrypt via Vercel; CAA already limits
   issuers per S188). Verify: `curl -sI https://<domain>` shows a valid chain
   and HTTP→HTTPS.
4. **HTTPS verified, HSTS deliberately STAGED** (S208): HSTS arrives only after
   a week of confident HTTPS — a premature HSTS header is a lockout you cannot
   recall.

```
Decision box (fill at apply):
  date: ______  redirect live: yes  cert issued: yes  HSTS: NOT YET (staged S208)
```
