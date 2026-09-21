#!/usr/bin/env bash
# S154/S157 — benchmark BEFORE buying (one hour of benchmarking prevents
# a year of wrong spend). Run on each candidate VPS offer (4- and 8-vCPU);
# the reference workload is the real audit slice on the standalone build.
#
# Pass: full audit ≤ 40 min · 4-shard wall ≤ 12 min · no OOM at workers=2
set -euo pipefail
echo "═══ candidate machine ═══"
nproc; free -h | head -2; df -h / | tail -1

echo "═══ warm build (one-time cost, not part of the verdict) ═══"
bun install --frozen-lockfile
bun run build

echo "═══ reference workload: 4 concurrent audit shards ═══"
START=$(date +%s)
bash scripts/ci-local.sh audit-parallel || exit 1
END=$(date +%s)
WALL=$((END - START))
echo "WALL=${WALL}s"
if [ "$WALL" -le 720 ]; then echo "PASS: 4-shard wall ${WALL}s ≤ 720s"; else echo "SLOW: ${WALL}s > 720s — try 8 vCPU or accept a longer nightly"; fi
