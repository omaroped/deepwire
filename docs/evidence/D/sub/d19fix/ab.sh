#!/bin/bash
# interleaved A/B (A=base :3122, B=fixed :3121) so machine load hits both equally
# usage: ab.sh N url...   -> ab-<tag>-<url>.json lines
E="$(dirname "$0")"; N=$1; shift
for i in $(seq 1 $N); do for port in 3122 3121; do
  PORT=$port node "$E/measure-steps.mjs" "$E/tmp" "$@" > "$E/tmp/r-$port-$i.json"
done; done
python3 - "$E/tmp" "$N" <<'PY'
import json,sys,statistics as st
d,N=sys.argv[1],int(sys.argv[2])
for port,tag in((3122,'BEFORE'),(3121,'AFTER')):
  agg={}
  for i in range(1,N+1):
    for u,v in json.load(open(f'{d}/r-{port}-{i}.json')).items():
      a=agg.setdefault(u,{'boot':[],'step':[],'lcp':[]})
      a['boot'].append(max([x[1] for x in v['load']['lt'] if x[0]>1000] or [0]))
      a['step'].append(max([x[1] for x in v['step']['lt']] or [0]) if v['step'] else 0)
      a['lcp'].append(v['load']['lcp'][-1][0])
  for u,a in agg.items():
    print(tag,u,{k:(min(x),int(st.median(x))) for k,x in a.items()},'(min,median) over',N)
PY
