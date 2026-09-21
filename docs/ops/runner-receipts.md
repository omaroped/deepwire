# Runner security receipts (S155)

> STATUS: VERIFIED AS A DOC (the plan's ✅: "Doc committed"). The LIVE
> runner registration rides S154 (WAITING-HUMAN — no VPS/Docker in the
> sandbox). This page is the checklist the operator fills at provision
> time; it is referenced by the S154 provision script output.

The five receipts the plan demands, each with its evidence location:

| # | receipt | where it lives | status |
|---|---|---|---|
| 1 | **Ephemeral** | `infra/runner/provision.sh` passes `--ephemeral`; the container is `--rm` (destroyed after every job — no credentials survive a run) | prepared (live: with S154) |
| 2 | **Egress allowlist** | printed by `provision.sh` (ufw deny-by-default: 443 to GitHub/registries + DNS only) | prepared (live: with S154) |
| 3 | **Monthly rotation** | printed by `provision.sh` (first-Monday calendar entry owned by the operator; `--ephemeral` kills the old token at container death anyway) | prepared (operator calendar: WAITING-HUMAN) |
| 4 | **Scope** | `contents:write` ONLY — widen NOTHING. Forbidden: `workflow`, `admin`, any secret-scoping. Recorded here + in the provision output | recorded |
| 5 | **Rebuild path** | `git clone` → `docker build infra/runner/Dockerfile` → `provision.sh`. The runner is CODE: any machine can reproduce it byte-comparably | recorded |

## Quarterly review (calendar entry)

Every quarter the operator re-reads this page and re-proves:
- the token scope is still `contents:write` (GitHub → runner settings),
- the egress rules still deny-by-default (`ufw status verbose`),
- the image version in `docs/adr/0008-visual-runner-image.md` matches the
  goldens' provenance (a silent image drift is a VISUAL CONTRACT breach).

## Threat model in three lines

- A public repo + cached-credentials runner = documented takeover vector →
  answered by `--ephemeral` + per-job containers.
- A compromised job phoning home → answered by deny-by-default egress.
- Scope creep by helpful hands → answered by the written-down scope list
  above and the quarterly review.
