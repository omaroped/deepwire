#!/usr/bin/env node
/* ============================================================
   Q9.5 — worklog policy gate (append-only, ratcheted).

   Law (docs/plan/worklog-policy.md): worklog.md is an APPEND-ONLY
   ledger of per-task summaries — one entry per Task ID, entries
   open with a `---` line followed by a `Task ID:` line, summaries
   stay inside the ≤ 15-line discipline.

   Reality re-baseline (2026-10-04): the ledger already holds 101
   entries at ~270 KB, so the historical "< 30 KB" budget cannot be
   met retroactively. The gate therefore enforces forward-looking
   ratchets, not the historical number:

     1. APPEND-ONLY   the working tree may ADD lines to worklog.md,
                      never delete or rewrite them (git diff vs HEAD).
                      Rewrites happen only as a documented ROTATION
                      (archive + shrink in one dedicated commit via
                      --allow-rotation).
     2. SIZE RATCHET  FAIL ≥ 500 KB · WARN ≥ 200 KB (rotation due).
                      After each rotation, ratchet both constants down
                      (schedule in docs/plan/worklog-policy.md).
     3. ENTRY SHAPE   the LAST entry opens with `---` + `Task ID:` and
                      is ≤ 25 lines (tripwire; ≤ 15 remains the law).
                      Historical entries are grandfathered — three
                      legacy `## Session summary` blocks predate the
                      delimiter law and are not re-judged.

   Run: node scripts/check-worklog.mjs
        node scripts/check-worklog.mjs --allow-rotation   (rotation commits only)

   Exit 0 = pass (warnings allowed) · exit 1 = gate failure.
   ============================================================ */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const REPO = path.resolve(import.meta.dirname, "..");
const WORKLOG = path.join(REPO, "worklog.md");

const FAIL_AT = 500 * 1024;           // hard cap; ratchet down after each rotation
const WARN_AT = 200 * 1024;           // rotation threshold; ratchet down after each rotation
const POST_ROTATION_MAX = 150 * 1024; // --allow-rotation must actually shrink below this
const LAST_ENTRY_TRIPWIRE = 25;       // lines incl. `---` opener; fail above
const LAST_ENTRY_LAW = 15;            // the ≤ 15-line discipline; warn above it

const rotationMode = process.argv.includes("--allow-rotation");
const failures = [];
const warns = [];

if (!fs.existsSync(WORKLOG)) {
  console.error("check-worklog: worklog.md missing — the ledger is mandatory (Q9.5).");
  process.exit(1);
}
const text = fs.readFileSync(WORKLOG, "utf8");
const bytes = Buffer.byteLength(text, "utf8");
const lines = text.split("\n");
const entryCount = lines.filter((l) => l.startsWith("Task ID:")).length;

/* ---------- 1. append-only (working tree vs HEAD) ---------- */
let numstat = "";
try {
  execFileSync("git", ["rev-parse", "--verify", "HEAD"], { cwd: REPO, stdio: "pipe" });
  numstat = execFileSync("git", ["diff", "HEAD", "--numstat", "--", "worklog.md"], {
    cwd: REPO,
    encoding: "utf8",
  });
} catch {
  numstat = ""; // no git / no HEAD (fresh import): nothing to compare yet
}
const worklogStat = numstat.split("\n").find((l) => l.trim().endsWith("worklog.md"));
if (worklogStat) {
  const [, deleted] = worklogStat.split("\t");
  if (Number(deleted) > 0 && !rotationMode) {
    failures.push(
      `append-only violation: ${deleted} line(s) deleted from worklog.md in the working tree. ` +
        `Entries are never rewritten or trimmed. History rotations are the orchestrator's documented ` +
        `act: archive to docs/worklog-archive-N.md + commit with --allow-rotation ` +
        `(docs/plan/worklog-policy.md).`
    );
  }
}

/* ---------- 2. size ratchet ---------- */
const kb = Math.round(bytes / 1024);
if (rotationMode) {
  if (bytes > POST_ROTATION_MAX) {
    failures.push(
      `rotation refused: worklog.md is ${kb} KB — a rotation commit must shrink the ledger below ` +
        `${Math.round(POST_ROTATION_MAX / 1024)} KB and add docs/worklog-archive-N.md ` +
        `(keeping the last 20 entries live).`
    );
  }
} else if (bytes >= FAIL_AT) {
  failures.push(
    `worklog.md is ${kb} KB (≥ ${Math.round(FAIL_AT / 1024)} KB hard cap). Rotate now: ` +
      `archive to docs/worklog-archive-N.md keeping the last 20 entries, then ratchet ` +
      `FAIL_AT/WARN_AT down (docs/plan/worklog-policy.md).`
  );
} else if (bytes >= WARN_AT) {
  warns.push(
    `worklog.md is ${kb} KB — at/above the ${Math.round(WARN_AT / 1024)} KB rotation threshold. ` +
      `Archive to docs/worklog-archive-N.md keeping the last 20 entries, then ratchet ` +
      `FAIL_AT/WARN_AT down (docs/plan/worklog-policy.md).`
  );
}

/* ---------- 3. last entry shape ---------- */
const markerIdx = lines.lastIndexOf("---");
if (markerIdx === -1) {
  failures.push("worklog.md has no `---` entry opener — the delimiter law (Q9.5) requires entries to open with `---` + `Task ID:`.");
} else {
  const opener = (lines[markerIdx + 1] ?? "").trim();
  if (!opener.startsWith("Task ID:")) {
    failures.push(
      `worklog.md: the last \`---\` marker (line ${markerIdx + 1}) is not followed by a \`Task ID:\` line ` +
        `(found: "${opener.slice(0, 60) || "<EOF>"}"). Entries open with \`---\` then \`Task ID:\`.`
    );
  }
  const body = lines.slice(markerIdx);
  while (body.length > 0 && body[body.length - 1].trim() === "") body.pop();
  if (body.length > LAST_ENTRY_TRIPWIRE) {
    failures.push(
      `worklog.md: last entry is ${body.length} lines (> ${LAST_ENTRY_TRIPWIRE} tripwire). ` +
        `Summaries are ≤ ${LAST_ENTRY_LAW} lines: Task ID / Agent / Task / Work Log bullets / Stage Summary.`
    );
  } else if (body.length > LAST_ENTRY_LAW) {
    warns.push(
      `worklog.md: last entry is ${body.length} lines (> ${LAST_ENTRY_LAW}-line law, inside the ` +
        `${LAST_ENTRY_TRIPWIRE}-line tripwire). Trim future summaries.`
    );
  }
}

/* ---------- verdict ---------- */
for (const w of warns) console.warn(`check-worklog: WARN — ${w}`);
if (failures.length > 0) {
  for (const f of failures) console.error(`check-worklog: FAIL — ${f}`);
  console.error(`check-worklog: ${failures.length} failure(s). Policy: docs/plan/worklog-policy.md`);
  process.exit(1);
}
console.log(
  `check-worklog: OK — ${entryCount} entries, ${kb} KB` +
    (rotationMode ? " (rotation mode)" : "") +
    `; last entry ≤ ${LAST_ENTRY_TRIPWIRE} lines; append-only honored.`
);
