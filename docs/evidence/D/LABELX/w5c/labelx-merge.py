#!/usr/bin/env python3
"""LABELX merge + owner-join (w5c) — merges the three width-scoped census
JSONs into labelx-census.json and emits labelx-catalog.txt with the owner
lane joined per row from OWNERSHIP.md's mechanical map. Pure post-hoc
join: no measurement here."""
import json, re, sys, collections, pathlib

D = pathlib.Path(__file__).resolve().parent
WIDTHS = ["1440", "390", "360"]

owners = {}
for line in (D / "OWNERSHIP.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"^\|\s*([a-z0-9-]+)\s*\|\s*(\w+)\s*\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|", line)
    if m and m.group(1) != "concept":
        owners[m.group(1)] = (m.group(2), m.group(3).strip(), m.group(4).strip())  # (course, LANE, hint) — column order per OWNERSHIP.md

rows, scopes = [], []
for w in WIDTHS:
    p = D / f"labelx-census-ar.en-{w}.json"
    if not p.exists():
        print(f"MISSING {p.name} — aborting merge", file=sys.stderr); sys.exit(1)
    j = json.loads(p.read_text(encoding="utf-8"))
    scopes.append(j["scope"])
    rows.extend(j["rows"])

findings = [r for r in rows if r["kind"] in ("label-crosses-line", "label-crosses-label")]
envs = [r for r in rows if r["kind"] not in ("label-crosses-line", "label-crosses-label")]  # stage-missing + probe-error: no measurement, never findings

json.dump({"scope": {"langs": ["ar", "en"], "vws": [int(w) for w in WIDTHS], "concepts": scopes[0]["concepts"], "passes": scopes}, "rows": rows},
          open(D / "labelx-census.json", "w"), ensure_ascii=False, indent=1)

by_concept = collections.Counter(f"{r['course']}/{r['id']}" for r in findings)
by_lane = collections.Counter(owners.get(r["id"], ("", "UNASSIGNED", ""))[1] for r in findings)
by_kind = collections.Counter(r["kind"] for r in findings)
by_vw = collections.Counter(r["vw"] for r in findings)

L = []
L.append("LABELX fleet census — MERGED CATALOG (the three width passes joined; owner lanes per OWNERSHIP.md)")
L.append("FINISH-LINE item: «No label crosses a line or another label, at 1440, 390 and 360 (bbox ∩ polyline = ∅)»")
L.append("probe: VERBATIM fl18 model (occlusion-aware, BAND_GRACE 0.75 px, TEXT_TOL 2 px); REPORTS-ONLY — measure, fix nothing")
L.append(f"coverage: {scopes[0]['concepts']} concepts × 2 langs × 3 widths × every step — {len(findings)} finding row(s)"
         f" (+{len(envs)} env rows disclosed: stage-missing/probe-error pages had no measurement;"
         f" zero-finding pages bank no row by design — the fleet census records findings, not every frame)")
L.append(f"findings: {len(findings)} row(s) — {dict(by_kind)} | by width: {dict(sorted(by_vw.items(), reverse=True))}")
L.append(f"concepts with findings: {len(by_concept)} | by lane: {dict(by_lane.most_common())}")
L.append("")
L.append("## per-concept counts")
for k, n in by_concept.most_common():
    lane = owners.get(k.split("/")[1], ("", "UNASSIGNED", ""))
    hint = lane[2] if lane[2] and "hints" not in lane[2][:5] else lane[2]
    L.append(f"  {k}: {n} row(s) — owner {lane[1]}" + (f" (hint: {hint})" if hint else ""))
L.append("")
L.append("## every crossing (concept · step · lang · width · kind · owner · detail)")
for r in sorted(findings, key=lambda r: (r["course"], r["id"], r["vw"], r["lang"], r["step"])):
    lane = owners.get(r["id"], ("", "UNASSIGNED", ""))
    L.append(f"RED {r['course']}/{r['id']} s{r['step']} {r['lang']}@{r['vw']} [{r['kind']}] owner={lane[1]}")
    L.append(f"    {r['detail']}")
if envs:
    L.append("")
    L.append("## environment rows (never findings; disclosed)")
    for r in envs:
        L.append(f"ENV [{r['kind']}] {r['course']}/{r['id']} s{r['step']} {r['lang']}@{r['vw']} {r['detail']}")

(D / "labelx-catalog.txt").write_text("\n".join(L) + "\n", encoding="utf-8")
print(f"merged {len(rows)} rows ({len(findings)} findings, {len(envs)} env) → labelx-census.json + labelx-catalog.txt")
print("by lane:", dict(by_lane.most_common()))
