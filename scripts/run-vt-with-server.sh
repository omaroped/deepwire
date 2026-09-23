#!/bin/bash
# Q3.2 helper: ensure a dev server exists for the duration of ONE tool call,
# run the visual-truth detector with the given args, then exit.
# Usage: bash scripts/run-vt-with-server.sh <visual-truth args...>
set -u
cd /home/z/my-project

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
  # warm the SPA shell once so the first concept page compile doesn't stall
  curl -s -o /dev/null --max-time 60 "http://localhost:3000/?m=networking&c=dns&mode=guided&step=1"
fi

bun scripts/visual-truth.mjs "$@"
