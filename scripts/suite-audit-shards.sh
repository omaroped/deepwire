#!/usr/bin/env bash
# S181 — the v0.9.1 full-catalog audit via the runner's NATIVE deterministic
# sharding (--shard=i/N, sha256(id) mod N per S144) + audit-merge (S146).
# Sequential shards, workers=2 — the 4GB sandbox crashed 34% of pages at
# workers=4 (all harness-error, 0 product). The merge writes ONE canonical
# merged report: no summing caveats.
set -u
cd /home/z/my-project
COMMIT=$(git rev-parse --short HEAD)
N=9
LOG=/tmp/suite-audit-shards.log
: > "$LOG"
for i in $(seq 1 $N); do
  echo "── shard $i/$N" >> "$LOG"
  AUDIT_BASE_URL=http://localhost:3100 node tests/audit/run-audit.mjs --all --shard=$i/$N --workers=2 >> "$LOG" 2>&1
  echo "shard $i exit=$?" >> "$LOG"
done
echo "── merge" >> "$LOG"
AUDIT_BASE_URL=http://localhost:3100 node scripts/audit-merge.mjs --shards=$N --commit="$COMMIT" >> "$LOG" 2>&1
echo "merge exit=$?" >> "$LOG"
echo "SUITE-AUDIT-DONE" >> "$LOG"
