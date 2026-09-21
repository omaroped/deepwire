#!/usr/bin/env node
// S141 — workflow-security lint: the factory inspects itself.
//
// The `pull_request_target` danger class, unpinned third-party actions, and
// silent permission inflation are the three takeover vectors of a public
// repo's CI. This lint refuses all three mechanically. It runs in gates:fast
// and in CI, so a violation lands on the author's machine first.
//
// Rules (each rule name is stable — a suppression must name it):
//   R1 pull_request_target   forbidden anywhere, any form
//   R2 unpinned-action       every third-party `uses:` pinned to a 40-hex
//                            commit SHA (local `./` paths exempt; `docker://`
//                            must be pinned by digest)
//   R3 write-all             `permissions: write-all` forbidden
//   R4 pipe-to-shell         `curl … | bash/sh` (or wget) in any run step
//   R5 permissions-declared  every workflow declares a root permissions block
//   R6 elevation-justified   a root scope beyond `contents: read`/`pull-requests: read`
//                            must sit within 4 lines of a `# S141-justified:` comment
//
// Exit codes: 0 clean · 1 violations found · 2 lint broken (bad input).

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const WORKFLOW_DIR = ".github/workflows";
const SHA_RE = /^[0-9a-f]{40}$/;

function fail(msg) {
  console.error(msg);
  process.exit(2);
}

function listWorkflows(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    fail(`workflow-security-lint: cannot read ${dir}`);
  }
  return entries
    .filter((f) => f.endsWith(".yml") || f.endsWith(".yaml"))
    .map((f) => join(dir, f))
    .filter((f) => statSync(f).isFile());
}

// Split a YAML file into logical lines with numbers; comments retained.
const lines = (text) => text.split("\n");

function findViolations(file, text) {
  const out = [];
  const L = lines(text);

  // R1 — pull_request_target, the fork-code-with-secrets class.
  // Comment-only lines are inert (a `#` line cannot trigger a workflow),
  // so they are skipped — the rule names must stay quotable in prose.
  L.forEach((l, i) => {
    const t = l.trim();
    if (t.startsWith("#")) return;
    if (/\bpull_request_target\b/.test(l))
      out.push([`R1 pull_request_target`, i + 1, l.trim()]);
  });

  // R2 — unpinned third-party actions.
  L.forEach((l, i) => {
    const m = l.match(/^\s*(?:-\s+)?uses:\s*(\S+)\s*(?:#.*)?$/);
    if (!m) return;
    const ref = m[1];
    if (ref.startsWith("./")) return; // first-party composite — exempt
    const at = ref.lastIndexOf("@");
    if (at === -1) {
      out.push([`R2 unpinned-action (no ref)`, i + 1, l.trim()]);
      return;
    }
    const [repo, rev] = [ref.slice(0, at), ref.slice(at + 1)];
    if (repo.startsWith("docker/")) {
      if (!rev.startsWith("sha256:"))
        out.push([`R2 unpinned-action (docker without digest)`, i + 1, l.trim()]);
      return;
    }
    if (!SHA_RE.test(rev))
      out.push([`R2 unpinned-action (${repo}@${rev} is not a commit SHA)`, i + 1, l.trim()]);
  });

  // R3 — write-all.
  L.forEach((l, i) => {
    if (/permissions:\s*(write-all|read-all)?\s*(write-all)/.test(l) || /permissions:\s*write-all/.test(l))
      out.push([`R3 write-all`, i + 1, l.trim()]);
  });

  // R4 — pipe-to-shell downloads.
  L.forEach((l, i) => {
    if (/\b(curl|wget)\b[^#|]*\|\s*(sudo\s+)?(ba)?sh\b/.test(l))
      out.push([`R4 pipe-to-shell`, i + 1, l.trim()]);
  });

  // R7 — mangled-list: a trigger filter whose value contains a bracket but
  // does not OPEN with one is a corrupted list (real catch: ci.yml shipped
  // `branches: ain]` for a full session — valid YAML scalar, zero matching
  // branches, main-pushes never triggered). Filter scalars must be plain.
  L.forEach((l, i) => {
    const t = l.trim();
    if (t.startsWith("#")) return;
    const m = l.match(/^\s*(branches|branches-ignore|paths|paths-ignore):\s*(\S.*)$/);
    if (!m) return;
    const value = m[2].trim();
    if (/[\[\]]/.test(value) && !value.startsWith("["))
      out.push([`R7 mangled-list (${m[1]}: ${value} — corrupt list syntax?)`, i + 1, t]);
  });

  // R5 — a root permissions block must exist.
  const permsIdx = L.findIndex((l) => /^permissions:/.test(l));
  if (permsIdx === -1) {
    out.push([`R5 permissions-declared (no root permissions block)`, 0, "(file)"]);
  } else {
    // R6 — elevated scopes need an adjacent S141-justified comment.
    for (let i = permsIdx + 1; i < L.length; i++) {
      const l = L[i];
      if (/^[a-z-]+:$|^[^\s#]/.test(l) && !/^\s+/.test(l)) break; // next root key — end of block
      const scope = l.match(/^\s{2}([a-z-]+):\s*(\S+)/);
      if (!scope) continue;
      const [, name, value] = scope;
      const safe = (name === "contents" && value === "read") || (name === "pull-requests" && value === "read");
      if (!safe && value !== "none") {
        const window = L.slice(Math.max(0, i - 4), i + 1).join("\n");
        if (!window.includes("S141-justified:"))
          out.push([`R6 elevation-justified (${name}: ${value})`, i + 1, l.trim()]);
      }
    }
  }
  return out;
}

const files = process.argv.slice(2).length ? process.argv.slice(2) : listWorkflows(WORKFLOW_DIR);
if (!files.length) fail("workflow-security-lint: no workflow files found");

let total = 0;
for (const f of files) {
  const text = readFileSync(f, "utf8");
  const v = findViolations(f, text);
  total += v.length;
  if (v.length) {
    console.error(`\n✗ ${f}`);
    for (const [rule, line, snippet] of v)
      console.error(`   ${rule}  (line ${line})  ${snippet.slice(0, 100)}`);
  } else {
    console.log(`✓ ${f} — clean`);
  }
}

console.log(
  total === 0
    ? `\nworkflow-security-lint: ${files.length} file(s), 0 violations`
    : `\nworkflow-security-lint: ${total} violation(s) across ${files.length} file(s)`
);
process.exit(total === 0 ? 0 : 1);
