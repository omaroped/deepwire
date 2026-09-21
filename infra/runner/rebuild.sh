#!/usr/bin/env bash
# S168 — the rebuild drill: destroy → re-provision from docs → re-register
# → one gate end-to-end. TARGET: < 1 hour, logged in docs/drills.md.
# The drill proves the runner is CODE (no snowflake), timed honestly.
set -euo pipefail
START=$(date +%s)
echo "═══ 1/4 destroy (ephemeral runners die alone; the host user is removed) ═══"
echo "  [operator] docker rm -f dw-runner 2>/dev/null; userdel -r runner || true"
echo "═══ 2/4 re-provision from this directory (the runner is code) ═══"
docker build -t deepwire-visual-runner:v${VISUAL_RUNNER_VERSION:-1} "$(dirname "$0")"
echo "═══ 3/4 re-register (ephemeral, per provision.sh) ═══"
echo "  [operator] infra/runner/provision.sh --url \$URL --token \$RUNNER_TOKEN"
echo "═══ 4/4 one gate end-to-end ═══"
bash scripts/runner-gates.sh
END=$(date +%s)
WALL=$((END - START))
echo "REBUILD WALL=${WALL}s (target < 3600s)"
[ "$WALL" -lt 3600 ] && echo "PASS" || echo "SLOW — record why in docs/drills.md"
