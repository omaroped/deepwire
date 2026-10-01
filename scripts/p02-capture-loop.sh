#!/bin/bash
# P02 Python DISCOVER — capture concepts (6 shots each); pass ids as args, default batch1
set -u
IDS="${*:-py-variables py-types py-operators py-conditions py-loops}"
SWEEP=/home/z/my-project/upload/peers/sweep
mkdir -p "$SWEEP"
for id in $IDS; do
  echo "=== $(date +%H:%M:%S) capturing $id ==="
  node /home/z/my-project/scripts/sweep-capture.mjs "$id" "$SWEEP/shots-$id" >> "$SWEEP/capture-p02.log" 2>&1
  echo "exit=$? for $id"
done
echo "BATCH_DONE"
