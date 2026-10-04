#!/usr/bin/env python3
"""opt-w1.2 — tests/phase-h-smoke.mjs: ternary-as-statement -> if/else (29 lint warnings)."""
import re, sys

PATH = "/home/z/my-project/tests/phase-h-smoke.mjs"
src = open(PATH).read()
lines = src.split("\n")
out = []
fixed = 0
# match: <indent>COND ? ok(...) : fail(...);
pat = re.compile(r'^(\s*)(.+?) \? (ok\(.+\)) : (fail\(.+\));\s*$')
for ln in lines:
    m = pat.match(ln)
    if m and not ln.lstrip().startswith(("const", "let", "return", "await")):
        indent, cond, good, bad = m.groups()
        out.append(f"{indent}if ({cond}) {{")
        out.append(f"{indent}  {good};")
        out.append(f"{indent}}} else {{")
        out.append(f"{indent}  {bad};")
        out.append(f"{indent}}}")
        fixed += 1
    else:
        out.append(ln)
open(PATH, "w").write("\n".join(out))
print(f"transformed {fixed} ternary statements")
sys.exit(0)
