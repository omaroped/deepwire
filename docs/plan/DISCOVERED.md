# DISCOVERED — findings log & carried debt

> Per master-plan protocol §0.7: log anything found that is not the current step.
> Format: id · severity (P0 blocks doors / P1 / P2) · age · owner · status.

| id | date | severity | finding | owner | status |
|----|------|----------|---------|-------|--------|
| D-001 | 2026-09-19 | P1 | **Git history lost in transfer.** The workspace arrived as a zip with **no `.git` directory**. The plan baseline `main@56b1331` (48 commits) is not reproducible from this copy; `git fsck` forensics (S002) therefore have nothing pre-transfer to inspect. Adaptation: fresh repo initialized; the restored tree becomes the new baseline; steps that reference old SHAs now reference the new baseline commit. Evidence: `docs/baseline/git-status.txt` (1,937 pre-commit entries). | agent | recorded; S001/S002 adapted accordingly |
| D-002 | 2026-09-19 | P2 | **Scaffold repo residue.** The sandbox bootstrap had created a fresh repo with one commit containing `.env` + `.gitignore` + `download/README.md`. Ref deleted before the DeepWire baseline; `.env` is untracked by law (`!.env.example` added so the template ships). | agent | resolved |
| D-003 | 2026-09-19 | P2 | **Dev-server startup under the sandbox reaper.** Processes launched as direct background children of a tool session are reaped when that session's foreground command ends. Fix used: double-fork (`( setsid nohup … & )`) so the server reparents away from the session. First dev compile of `/` takes ≈118 s — health checks must allow ≥120 s. | agent | recorded (ops note, not repo debt) |
