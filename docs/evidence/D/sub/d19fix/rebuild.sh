#!/bin/bash
# rebuild prod + restart the :3121 standalone server (own port only)
cd "$(dirname "$0")/../../../../.."
PID=$(ss -ltnp 2>/dev/null | grep ":3121 " | grep -o 'pid=[0-9]*' | cut -d= -f2); [ -n "$PID" ] && kill $PID
bun run build >/tmp/d19fix-build.log 2>&1 || { tail -20 /tmp/d19fix-build.log; exit 1; }
(PORT=3121 HOSTNAME=127.0.0.1 setsid nohup bun .next/standalone/server.js >/tmp/d19fix-srv.log 2>&1 </dev/null &)
sleep 4; curl -sI localhost:3121/ar | head -1
