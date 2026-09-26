#!/usr/bin/env bash
# Q4.8 official sweep — full catalog at 1440, textsize check.
#   bash scripts/q48-official.sh <i> <j>   # runs shard i/4 and j/4 in parallel
set -e
cd /home/z/my-project
export DW_BASE=http://localhost:3100
OUT=docs/evidence/Q4.8
I="${1:?shard index}"; J="${2:?second shard index}"
echo "[official] shards $I,$J start $(date +%H:%M:%S)"
bun scripts/visual-truth.mjs --concepts all --shard "$I/4" --vp 1440 --steps 1,2,3,4,5 \
  --checks textsize --sleep 1000 --max 8 --report "$OUT/shard-$I" > "$OUT/shard-$I.log" 2>&1 &
PA=$!
bun scripts/visual-truth.mjs --concepts all --shard "$J/4" --vp 1440 --steps 1,2,3,4,5 \
  --checks textsize --sleep 1000 --max 8 --report "$OUT/shard-$J" > "$OUT/shard-$J.log" 2>&1 &
PB=$!
wait $PA $PB
echo "[official] shards $I,$J done $(date +%H:%M:%S)"
