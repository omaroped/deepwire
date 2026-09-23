#!/bin/bash
# Q3.2 helper: ensure dev server for ONE tool call, then run review:sheet
# for the given concepts. Usage: bash scripts/run-sheets-with-server.sh c1,c2,...
set -u
cd /home/z/my-project
CONCEPTS="${1:-rb-origins,py-lists}"

if ! curl -s -o /dev/null --max-time 3 http://localhost:3000/; then
  echo "[wrap] starting dev server..."
  setsid nohup bunx next dev -p 3000 > dev.log 2>&1 < /dev/null &
  for i in $(seq 1 40); do
    sleep 3
    if curl -s -o /dev/null --max-time 5 http://localhost:3000/; then
      echo "[wrap] server ready after ~$((i*3))s"
      break
    fi
  done
  curl -s -o /dev/null --max-time 60 "http://localhost:3000/?m=networking&c=dns&mode=guided&step=1"
fi

export DW_SHEET_OUT=docs/evidence/Q3.2
IFS=',' read -ra LIST <<< "$CONCEPTS"
for c in "${LIST[@]}"; do
  echo "[wrap] sheet: $c"
  bun scripts/review-sheet.mjs "$c" || echo "[wrap] SHEET FAILED: $c"
done
