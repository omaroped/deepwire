#!/bin/bash
# Verify the fixed DeepWire boot chain + browser-verify the site golden path.
set -u
cd /home/z/my-project

echo "=== [1/5] Syntax check fixed dev.sh ==="
bash -n .zscripts/dev.sh && echo "SYNTAX OK" || { echo "SYNTAX FAIL"; exit 1; }

echo "=== [2/5] Run the full boot chain (as the platform would at boot) ==="
setsid nohup bash .zscripts/dev.sh </dev/null > /tmp/devsh-test.log 2>&1 &
DISOWNED=$!
echo "boot chain launched (pid family $DISOWNED)"

echo "=== [3/5] Poll until HTTP 200 on :3000 ==="
OK=0
for i in $(seq 1 40); do
  sleep 3
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 25 http://localhost:3000/ 2>/dev/null)
  echo "attempt $i: HTTP $CODE"
  if [ "$CODE" = "200" ]; then OK=1; break; fi
done
if [ "$OK" != "1" ]; then
  echo "SERVER NEVER BECAME READY — boot log tail:"
  tail -40 /tmp/devsh-test.log
  exit 1
fi
echo "SERVER READY"

echo "=== [4/5] Boot chain log (proves every step passed) ==="
grep -E "Starting:|Completed:|WARN|ERROR|ready!|passed" /tmp/devsh-test.log | head -30

echo "=== [5/5] Browser verification (golden path) ==="
which agent-browser >/dev/null 2>&1 || { echo "agent-browser missing"; exit 1; }
agent-browser set viewport 1440 900
agent-browser open http://localhost:3000/
agent-browser wait --load networkidle --timeout 60000 || true
sleep 3
echo "--- TITLE: $(agent-browser get title)"
echo "--- URL: $(agent-browser get url)"
echo "--- ERRORS:"
agent-browser errors | head -20
echo "--- SNAPSHOT (interactive, compact):"
agent-browser snapshot -i -c | head -60
agent-browser screenshot /home/z/my-project/download/deepwire-home-preview.png || true
echo "DONE"
