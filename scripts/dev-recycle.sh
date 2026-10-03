#!/bin/bash
# Preemptive dev-server recycle: kills next dev, restarts, waits ready
# Rationale: 4GB VM OOM-kills the server after ~7-8 chromium capture cycles;
# recycling between batches is the recovery that keeps captures alive.
cd /home/z/my-project
pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
(setsid nohup npx next dev -p 3000 > upload/peers/sweep/devserver.log 2>&1 < /dev/null &)
for i in $(seq 1 24); do
  code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 60 http://localhost:3000/ 2>/dev/null)
  if [ "$code" = "200" ] || [ "$code" = "307" ] || [ "$code" = "308" ]; then echo "SERVER_READY"; exit 0; fi
  sleep 5
done
echo "SERVER_FAILED"; exit 1
