#!/bin/bash
# P02 Python DISCOVER — VLM review; pass concept ids as args
set -u
SWEEP=/home/z/my-project/upload/peers/sweep
REP="$SWEEP/reports-p02"
mkdir -p "$REP"
for id in "$@"; do
  echo "=== $(date +%H:%M:%S) reviewing $id ==="
  node /home/z/my-project/scripts/vlm-review.mjs --dir "$SWEEP/shots-$id" > "$REP/py-${id#py-}.txt" 2>&1
  echo "exit=$? -> $REP/py-${id#py-}.txt ($(wc -l < "$REP/py-${id#py-}.txt") lines)"
done
echo "REVIEW_BATCH_DONE"
