#!/bin/bash
cd /home/user_skills/.deepwire/w5c/deepwire
setsid nohup bun /tmp/w5c-r4/srv.mjs > /tmp/w5c-r4/server.log 2>&1 < /dev/null &
SRV=$!
for i in $(seq 1 40); do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3100/ar 2>/dev/null)
  [ "$code" = "200" ] && break
  sleep 1
done
echo "server ready (code=$code)"
AUDIT_BASE_URL=http://127.0.0.1:3100 OUT=/tmp/w5c-r4/frames PROBE=/tmp/w5c-r4/r4-digit-probe.txt bun docs/evidence/D/FL63/r2/shoot-s6-r2.mjs
RC=$?
kill $SRV 2>/dev/null
exit $RC
