#!/bin/bash
# per-concept derivation with server restart between calls (reaper-proof)
cd /home/z/my-project
CONCEPTS="dr-battery dr-sky-conditions dr-gcs dr-anatomy dr-propulsion-choice dr-power-grid dr-brushless dr-rc-chain dr-four-forces dr-flight-controller"
for c in $CONCEPTS; do
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ --max-time 6)
  if [ "$code" != "200" ]; then
    (nohup bun run dev > /dev/null 2>&1 & disown)
    for i in 1 2 3 4 5 6 7 8 9 10; do sleep 6; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/ --max-time 6); [ "$code" = "200" ] && break; done
  fi
  echo "== $c (server $code)"
  node scripts/derive-focus-rects.mjs "$c" 2>&1 | grep -v "^$" | tail -2
done
python3 -c "
import json
d = json.load(open('scripts/derived-focus.json'))
ok = 0
for k, v in sorted(d.items()):
    n = sum(1 for x in v if x)
    ok += n
    print(k, f'{n}/5')
print('TOTAL rects:', ok, '/ 50')
"
