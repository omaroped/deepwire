#!/usr/bin/env bash
# Q4.7 ranking sweep — resilient: (re)starts the standalone server
# before each concept run and sweeps BOTH viewports in one go.
set -u
cd /home/z/my-project
BASE=http://localhost:3100
export DW_BASE=$BASE

ensure_server() {
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 4 "$BASE/" || true)
  if [ "$code" != "200" ]; then
    echo "[srv] (re)starting standalone server"
    PORT=3100 NODE_ENV=production bun .next/standalone/server.js >> server-3100.log 2>&1 &
    SRV_PID=$!
    for i in $(seq 1 20); do
      sleep 1
      code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 4 "$BASE/" || true)
      [ "$code" = "200" ] && break
    done
    echo "[srv] ready (code=$code)"
  fi
}

for c in "$@"; do
  ensure_server
  echo "[rank] $c @ 390+1440 $(date +%H:%M:%S)"
  bun scripts/visual-truth.mjs --concepts "$c" --vp 390,1440 --steps 1,2,3,4,5 \
    --checks textsize --report "docs/evidence/Q4.7/rank/$c" >/dev/null 2>&1
  # keep the server up between runs only if it is healthy; else next loop restarts it
done
echo "[rank] BATCH DONE $(date +%H:%M:%S)"
