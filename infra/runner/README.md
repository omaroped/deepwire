# infra/runner — the visual proof runner, as code (S154)

> STATUS: **WAITING-HUMAN** — the sandbox has no Docker and no second
> machine. Everything below is PREPARED and reviewed as code; provisioning
> is one command for whoever holds the VPS credentials. Estimated cost:
> **$20–40/month** (4-vCPU VPS; see S157 for the benchmark-first rule).

## Why a self-hosted runner at all

The visual contract (goldens, contracts) requires DETERMINISTIC rendering:
same fonts, same GPU-less rasterizer, same Playwright version — every run,
for years. GitHub's shared fleet cannot promise that (fonts drift, images
update, rasterizers change silently). A pinned image we own is the physical
answer to "same bytes in, same verdict out".

## Non-negotiables (from the master plan, S154)

1. **Ephemeral containers per job.** A long-lived runner with cached
   credentials on a public repo is a documented takeover vector. The
   `--ephemeral` flag is in the provision script and it is not optional.
2. **Egress allowlist:** GitHub + package registries + NOTHING else
   (enforced by the VPS firewall, script prints the exact ufw/nft rules).
3. **Monthly token rotation** — calendar entry owned by the operator;
   the runner token is `contents:write` ONLY. Nobody "helpfully" widens it.
4. **The runner is code.** This directory IS the runner: rebuild from
   scratch at any time, byte-comparable verdicts.
5. **Benchmark before buying:** run `benchmark.sh` on 4- and 8-vCPU offers
   BEFORE committing to a provider — one hour of benchmarking prevents a
   year of wrong spend (the 8,928-state audit is the reference workload).

## Files

| file | purpose |
|---|---|
| `Dockerfile` | the pinned image: Node + Playwright + platform fonts frozen at versions; image version = the visual contract's version |
| `provision.sh` | registers the ephemeral runner, prints the firewall rules, writes the token-rotation reminder |
| `benchmark.sh` | the audit workload benchmark (4-shard slice, wall-clock) — run on candidate VPS offers before buying |
| `README.md` | this file |

## Operator runbook (first provisioning)

```bash
# 1. benchmark the offer (want: full audit ≤ 40 min, shard ≤ 12 min)
bash benchmark.sh

# 2. register (the token comes from GitHub → Settings → Actions → Runners)
./provision.sh --url https://github.com/<org>/<repo> --token <RUNNER_TOKEN>

# 3. record the receipts (S155): docs/ops/runner-receipts.md
```
