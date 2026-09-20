#!/bin/bash
# Golden path: restart server (in-session) + open a concept overlay + verify player.
set -u
cd /home/z/my-project

echo "=== [1/4] Start server ==="
setsid nohup bash .zscripts/dev.sh </dev/null > /tmp/devsh-gp.log 2>&1 &
for i in $(seq 1 40); do
  sleep 3
  CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 25 http://localhost:3000/ 2>/dev/null)
  [ "$CODE" = "200" ] && { echo "READY (attempt $i)"; break; }
done
[ "$CODE" = "200" ] || { echo "SERVER FAILED"; tail -20 /tmp/devsh-gp.log; exit 1; }

echo "=== [2/4] Open concept overlay: IP address (deep link) ==="
agent-browser set viewport 1440 900
agent-browser open "http://localhost:3000/?m=networking&c=ip-address&mode=guided"
agent-browser wait --load networkidle --timeout 60000 || true
sleep 6
echo "--- URL: $(agent-browser get url)"
echo "--- TITLE: $(agent-browser get title)"

echo "=== [3/4] Snapshot the overlay ==="
agent-browser snapshot -i -c | head -40
echo "--- PAGE ERRORS:"
agent-browser errors | head -10

echo "=== [4/4] Screenshot ==="
agent-browser screenshot /home/z/my-project/download/deepwire-concept-preview.png || true
echo "DONE"
