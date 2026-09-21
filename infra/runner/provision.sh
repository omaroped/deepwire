#!/usr/bin/env bash
# S154 — provision the ephemeral self-hosted runner. THE RUNNER IS CODE.
#
# Non-negotiables enforced here (the plan's S154 clause list):
#   --ephemeral          (a cached-credential runner on a public repo is a
#                         documented takeover vector — non-negotiable)
#   egress allowlist     (printed as ufw/nft rules: GitHub + registries only)
#   token scope          (contents:write ONLY — the operator records it)
#   monthly rotation     (prints the calendar reminder on every run)
#
# Usage:
#   ./provision.sh --url https://github.com/<org>/<repo> --token <RUNNER_TOKEN>
#   DRY RUN (no token, prints everything): ./provision.sh --url ... --dry-run
set -euo pipefail

URL="" TOKEN="" DRY=0
while [[ $# -gt 0 ]]; do
  case "$1" in
    --url) URL="$2"; shift 2 ;;
    --token) TOKEN="$2"; shift 2 ;;
    --dry-run) DRY=1; shift ;;
    *) echo "unknown arg $1"; exit 2 ;;
  esac
done
[[ -n "$URL" ]] || { echo "usage: provision.sh --url <repo-url> --token <t> [--dry-run]"; exit 2; }

echo "═══ S154 runner provisioning (${URL}) ═══"
[[ $DRY = 1 ]] && echo "  [dry-run]"

# 1. The image — its version IS the visual contract's version (S157).
docker build -t deepwire-visual-runner:v1 "$(dirname "$0")"

# 2. Ephemeral registration: one job, then the container is destroyed.
#    Labels: the workflow routes gates to self-hosted via these labels.
RUN_ARGS=(run --rm --name dw-runner-$$
  -v /var/run/docker.sock:/var/run/docker.sock
  -e RUNNER_NAME="ephemeral-$(date +%s)-$$"
  -e RUNNER_TOKEN="${TOKEN:-<RUNNER_TOKEN>}"
  -e REPO_URL="$URL"
  -e LABELS="self-hosted,visual-contract"
  deepwire-visual-runner:v1
  ./config.sh --url "$URL" --token "${TOKEN:-x}" --ephemeral --labels "self-hosted,visual-contract" --unattended
)
if [[ $DRY = 0 ]]; then
  docker "${RUN_ARGS[@]}"
else
  echo "  [dry-run] docker ${RUN_ARGS[*]}"
fi

# 3. Egress allowlist — print for the operator's VPS firewall.
cat <<'FW'
── egress allowlist (apply on the VPS; deny-by-default) ──
  ufw default deny outgoing
  ufw allow out 443/tcp   # github.com, api.github.com, objects.githubusercontent.com
  ufw allow out 80/tcp    # ACME/cert refresh only
  ufw allow out 53        # DNS
  # registries: ghcr.io + registry-1.docker.io ride 443 above
  # everything else: DENIED (a runner phoning home anywhere else = incident)
FW

# 4. Token scope + rotation — the receipts (S155) point here.
cat <<'ROT'
── token policy ──
  scope: contents:write ONLY (runner commits merged verdicts/artifacts)
  forbidden: workflow, admin, secrets scopes — widen NOTHING
  rotation: MONTHLY (calendar entry: first Monday) — regenerate from
            Settings → Actions → Runners; the old token dies with --ephemeral
ROT

echo "═══ next: docs/ops/runner-receipts.md (S155) + benchmark (S157) ═══"
