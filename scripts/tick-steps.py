#!/usr/bin/env python3
"""Reconcile DEEPWIRE-1000.md checkbox ticks with the PROGRESS.md ledger.

Protocol 0.4: a step is ticked in the plan only after its acceptance check ran.
These 18 steps are VERIFIED in docs/plan/PROGRESS.md but were never ticked in
the plan file (late-tick debt from the W0 sessions). One-off reconciliation.
"""
import re
import sys

PLAN = "/home/z/my-project/docs/archive/plan/DEEPWIRE-1000.md"

# VERIFIED in PROGRESS.md but unticked in the plan as of 2026-09-20.
LATE = [
    "S003", "S014", "S017", "S018", "S035",
    "S051", "S052", "S053", "S054", "S055", "S056",
    "S057", "S058", "S061", "S065", "S068", "S069", "S070",
]

with open(PLAN, "r", encoding="utf-8") as f:
    lines = f.readlines()

ticked, missing = [], []
for sid in LATE:
    pat = re.compile(r"^(\s*)- \[ \] (\*\*" + re.escape(sid) + r"\*\*.*)$")
    hit = False
    for i, line in enumerate(lines):
        m = pat.match(line)
        if m:
            lines[i] = m.group(1) + "- [x] " + m.group(2) + "\n"
            ticked.append(sid)
            hit = True
            break
    if not hit:
        # already ticked or not a checkbox line — report honestly
        probe = re.compile(r"^\s*- \[x\] \*\*" + re.escape(sid) + r"\*\*")
        if any(probe.match(l) for l in lines):
            print(f"{sid}: already ticked (skipped)")
        else:
            missing.append(sid)

with open(PLAN, "w", encoding="utf-8") as f:
    f.writelines(lines)

print(f"ticked {len(ticked)}: {' '.join(ticked)}")
if missing:
    print(f"NOT FOUND AS CHECKBOX: {' '.join(missing)}")
    sys.exit(1)
