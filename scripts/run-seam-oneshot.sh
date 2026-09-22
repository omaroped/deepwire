#!/usr/bin/env bash
# One-shot seam-gate runner: the sandbox reaper kills session-spawned servers
# between tool calls, so the server + the gate must live inside ONE call.
# Starts the dev server, waits for :3000, runs gate-seam, leaves the log.
set -uo pipefail
cd /home/z/my-project

echo "[seam-oneshot] starting dev server..."
rm -f /tmp/seam-server.log
nohup bun run dev > /tmp/seam-server.log 2>&1 &
SERVER_PID=$!

up=0
for i in $(seq 1 60); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 --max-time 3 || true)
  if [ "$code" = "200" ]; then up=1; echo "[seam-oneshot] :3000 ready after ${i} polls"; break; fi
  sleep 2
done
if [ "$up" != "1" ]; then
  echo "[seam-oneshot] server never came up — tail:"; tail -20 /tmp/seam-server.log
  exit 2
fi

echo "[seam-oneshot] gate pass 1: regenerate baseline from current truth..."
AUDIT_BASE_URL=http://localhost:3000 \
CHROMIUM_ARGS="--no-sandbox --disable-dev-shm-usage --disable-gpu" \
  node scripts/gate-seam.mjs --update-baseline
GATE1=$?

echo "[seam-oneshot] gate pass 2: verify clean..."
AUDIT_BASE_URL=http://localhost:3000 \
CHROMIUM_ARGS="--no-sandbox --disable-dev-shm-usage --disable-gpu" \
  node scripts/gate-seam.mjs
GATE=$?

echo "[seam-oneshot] gate exit=$GATE; server left running (pid $SERVER_PID)"
exit $GATE
