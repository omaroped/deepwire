#!/usr/bin/env node
/**
 * Q8.4 — strip milestone-tag noise from CODE COMMENTS ONLY (never strings/JSX/identifiers).
 *
 * Historical tags (M85, S219, Q4.7, R22.1, D-004, P03-B2, W3-P3.1-A …) reference the
 * retired 1000-step plan / S-series spec / Q-quality phases / optimization waves.
 * History lives in docs/plan/PROGRESS.md + worklog.md + git — not in fresh
 * contributors' comments.
 *
 * Rules:
 *   R1. Leading tag-chain (+ optional separator) at content start → drop tag, keep
 *       the sentence, capitalize it ("M85 weight diet: x" → "Weight diet: x").
 *   R2. Parenthetical groups containing ONLY tag refs → drop the whole parens
 *       ("Font slots (M03)" → "Font slots").
 *   R3. Tags inside sentences → remove ("the M76 tutor adapter" → "the tutor adapter"),
 *       incl. units like "pre-Q5.5", possessives "Q4.5's", sub-paths "M02/4.4",
 *       chains "Q3.6/Q3.7", and dead prepositions ("per S129 law" → "law").
 *   R4. Lines that are ONLY tags → drop the line; comment fully emptied → drop comment.
 *
 * Safety:
 *   - .ts/.tsx: comment ranges are collected from TOKEN-GAP trivia via the TypeScript
 *     compiler scanner (ts.createScanner) — string literals, template text, regex
 *     literals, JSX text and identifiers are structurally unreachable.
 *   - .css: string-aware block-comment scanner.
 *   - Excluded (untouched): src/generated/**, src/app/[locale]/page.tsx and
 *     src/stores/platform.ts (concurrent-agent files), tests/**, scripts/** (reported only).
 *
 * Usage: node scripts/q84-strip-milestones.mjs [--apply] [--report <path>]
 *        default is a dry run (writes preview to tool-results/q84-preview.txt).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const APPLY = process.argv.includes("--apply");
const reportIdx = process.argv.indexOf("--report");
const REPORT = reportIdx !== -1 ? process.argv[reportIdx + 1] : null;

/* ---------- tag grammar (comments only) ---------- */
// families: M84 / M12.4 / S219 / Q4.7 / R22.1 / D-004 / P03-B2 / P3.1-A / W3-P3.1-A
const TAG = String.raw`(?:M\d{2,3}(?:\.\d+)?|S\d{2,3}(?:\.\d+)?|Q\d(?:\.\d+)+|R\d+(?:\.\d+)+|D-Q\d+(?:\.\d+)?|D-\d+(?:\.\d+)?|(?:W\d+-)?P\d{1,2}(?:\.\d+)?-[A-Z]\d?)`;
const EL = String.raw`(?:pre-)?${TAG}(?:'s)?(?:\/\d+(?:\.\d+)?)?`;
const CHAIN = `${EL}(?:(?:\\s*,\\s*|\\s*\\/\\s*|\\s*\\+\\s*|\\s*&\\s*|\\s*[-—–]\\s*|\\s+and\\s+)${EL})*`;
const LEAD_RE = new RegExp(`^${CHAIN}(?![\\w.])(?:\\s*(?::+|[—–-]+|=>+|=+))?\\s*`);
const PAREN_RE = new RegExp(`\\s*\\(\\s*${CHAIN}(?:\\s*,\\s*${CHAIN})*\\s*\\)`, "g");
const PREP_RE = new RegExp(`\\b(?:per|see|cf\\.?)\\s+(?:pre-)?${CHAIN}(?![\\w.])`, "g");
const MID_RE = new RegExp(`(?<![\\w&])(?:pre-)?${CHAIN}(?![\\w.])`, "g");
const ANY_TAG_RE = new RegExp(TAG, "g");

const FAMILY = (tok) => {
  if (/^M/.test(tok)) return "M";
  if (/^S/.test(tok)) return "S";
  if (/^Q/.test(tok)) return "Q";
  if (/^R/.test(tok)) return "R";
  if (/^D-/.test(tok)) return "D";
  if (/^(?:W\d+-)?P/.test(tok)) return "P";
  return "?";
};

/* ---------- exclusions ---------- */
const EXCLUDED = (rel) =>
  rel.startsWith("src/generated/") ||
  rel === "src/app/[locale]/page.tsx" ||
  rel === "src/stores/platform.ts";

/* ---------- stats ---------- */
let fileTags = 0;
const stats = {
  filesScanned: 0,
  filesInScope: 0,
  filesChanged: 0,
  tagsRemoved: 0,
  byFamily: { M: 0, S: 0, Q: 0, R: 0, D: 0, P: 0 },
  commentsDropped: 0,
  linesDropped: 0,
  perFile: {},
  excludedLeftovers: {},
};
const preview = [];
let currentFile = "";

function countTags(text) {
  const m = text.match(ANY_TAG_RE);
  if (!m) return;
  for (const t of m) {
    stats.tagsRemoved++;
    fileTags++;
    stats.byFamily[FAMILY(t)]++;
  }
}

/* ---------- body transformer ---------- */
const capitalize = (s) => s.replace(/^([a-z])/, (c) => c.toUpperCase());

function transformBody(body) {
  const leadWs = (body.match(/^[ \t]*/) || [""])[0];
  const bannerMatch = body.slice(leadWs.length).match(/^[-—–=*_]{2,}[ \t]*/);
  const banner = bannerMatch ? bannerMatch[0] : "";
  const core = body.slice(leadWs.length + banner.length);
  if (!core || !new RegExp(TAG).test(core))
    return { body, changed: false, dropped: false };
  let b = core;
  let changed = false;
  let startHit = false; // a removal touched the very start → capitalize the result
  const mark = (off) => {
    if (off === 0) startHit = true;
  };

  // R2 — tag-only parenthetical groups: "Font slots (M03)" → "Font slots"
  b = b.replace(new RegExp(PAREN_RE.source, "g"), (m, off) => {
    countTags(m);
    changed = true;
    mark(off);
    return "";
  });

  // R1 — leading tag chain (+ optional separator): "M85 weight diet: x" → "Weight diet: x"
  let leadFired = false;
  const lead = b.match(LEAD_RE);
  if (lead && new RegExp(TAG).test(lead[0])) {
    countTags(lead[0]);
    const hadSep = /[:—–=>]/.test(lead[0]);
    b = b.slice(lead[0].length);
    if (!hadSep) b = b.replace(/^[\s]*[/+&][ \t]*/, ""); // "M15 / Phase F" → "Phase F"
    changed = true;
    leadFired = true;
    startHit = true;
  }

  // dead prepositions: "per S129 law" → "law"
  b = b.replace(PREP_RE, (m, off) => {
    countTags(m);
    changed = true;
    mark(off);
    return "";
  });

  // R3 — inline tags mid-sentence: "the M76 tutor adapter" → "the tutor adapter"
  const trailHit = new RegExp(`(?:,|—|–)\\s*${CHAIN}(?:'s)?\\s*$`).test(b);
  b = b.replace(MID_RE, (m, off) => {
    countTags(m);
    changed = true;
    mark(off);
    return "";
  });

  if (!changed) return { body, changed: false, dropped: false };

  b = b
    .replace(/[ \t]{2,}/g, " ") // double-space cleanup
    .replace(/[ \t]+([.,;:)\]])/g, "$1") // " ," → ","
    .replace(/[([][ \t]+/g, (m) => m.slice(0, 1)) // "( " → "("
    .replace(/[ \t]*,[ \t]*\)/g, ")") // trailing ",)" → ")"
    .replace(/([([])[ \t]*[,:;][ \t]*/g, "$1") // "(: x" / "(, x" → "(x"
    .replace(/[—–][ \t]*:[ \t]*/g, " — ") // "— TAG: rest" → "— rest"
    .replace(/[—–][ \t]*,[ \t]*/g, " — ") // "—, rest" → "— rest"
    .replace(/\s*—\s*—\s*/g, " — ") // "— —" → "—"
    .replace(/^[ \t]*[,:;][ \t]*/, ""); // dangling leading punctuation
  // parens a tag lived in may now be empty: "(S194/S236)" → "()" → drop
  if (new RegExp(`\\([^()\\n]*${TAG}[^()\\n]*\\)`).test(core))
    b = b.replace(/\([ \t]*\)/g, "");
  // ", S163" / "— S163" at a line end → strip the now-orphaned separator
  if (trailHit) b = b.replace(/[,—–][ \t]*$/, "");
  if (b.trim() === "")
    return { body: "", changed: true, dropped: true };
  if (leadFired || startHit) b = capitalize(b);
  const rebuilt = leadWs + banner + b;
  return rebuilt === body ? { body, changed: false, dropped: false } : { body: rebuilt, changed: true, dropped: false };
}

/* ---------- comment-shape-aware rebuild ---------- */
const splitDec = (line) => {
  const m = line.match(/^(\s*\*\s?)([\s\S]*)$/);
  return m ? { decPre: m[1], body: m[2] } : { decPre: "", body: line };
};
const parenBalance = (s) =>
  (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length;

function transformComment(raw) {
  if (raw.startsWith("//")) {
    const r = transformBody(raw.slice(2));
    if (r.dropped) return { text: "", dropped: true };
    return r.changed ? { text: "//" + r.body, dropped: false } : null;
  }
  const open = raw.match(/^\/\*+(?!\/)/);
  if (!open) return null;
  const openTxt = open[0];
  const rest = raw.slice(openTxt.length);
  const closeM = rest.match(/\*+\/$/);
  const closeTxt = closeM ? closeM[0] : "";
  const inner = closeM ? rest.slice(0, rest.length - closeTxt.length) : rest;
  const rawLines = inner.split("\n");
  // pre-merge lines carrying an unclosed "(" so tag chains spanning a wrapped
  // paren group are transformed as ONE body (e.g. "(M31.5, M32.5,\n   M48.5).")
  const groups = [];
  for (let i = 0; i < rawLines.length; i++) {
    const { decPre, body } = splitDec(rawLines[i]);
    const prev = groups[groups.length - 1];
    if (prev && prev.open > 0) {
      prev.body += " " + body.replace(/^[ \t]+/, "");
      prev.open += parenBalance(body);
      prev.lastIdx = i;
    } else {
      groups.push({ decPre, body, open: parenBalance(body), firstIdx: i, lastIdx: i });
    }
  }
  let changed = false;
  const out = [];
  for (const g of groups) {
    const interior =
      groups.length > 1 && g.firstIdx > 0 && g.lastIdx < rawLines.length - 1;
    const r = transformBody(g.body);
    if (r.changed) changed = true;
    if (r.dropped) {
      stats.linesDropped++;
      if (interior) continue; // drop the whole interior line
      out.push(g.decPre.trimEnd()); // keep the delimiter/decoration line
      continue;
    }
    out.push(g.decPre + r.body);
  }
  const rebuilt = openTxt + out.join("\n") + closeTxt;
  if (!changed) return null;
  if (rebuilt.replace(/[/*\s]/g, "") === "") {
    stats.commentsDropped++;
    return { text: "", dropped: true };
  }
  return { text: rebuilt, dropped: false };
}

/* ---------- source collection ---------- */
function listFiles(dir, exts, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === ".next") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) listFiles(p, exts, acc);
    else if (exts.has(path.extname(e.name))) acc.push(p);
  }
  return acc;
}

/* every comment lives in the trivia gap between two tokens (or head/EOF) —
 * the compiler scanner gives us those gaps with full string/regex/JSX awareness */
function tsCommentRanges(text, isTsx) {
  const scanner = ts.createScanner(
    isTsx ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    /*skipTrivia*/ false,
    ts.LanguageVariant.Standard,
    text
  );
  const map = new Map();
  const collect = (pos) => {
    for (const r of ts.getLeadingCommentRanges(text, pos) || [])
      if (!map.has(r.pos)) map.set(r.pos, r);
    for (const r of ts.getTrailingCommentRanges(text, pos) || [])
      if (!map.has(r.pos)) map.set(r.pos, r);
  };
  let prevEnd = 0;
  let tok = scanner.scan();
  while (tok !== ts.SyntaxKind.EndOfFileToken) {
    collect(prevEnd);
    prevEnd = scanner.getTokenEnd();
    tok = scanner.scan();
  }
  collect(prevEnd);
  return [...map.values()].sort((a, b) => a.pos - b.pos);
}

function cssCommentRanges(text) {
  const ranges = [];
  let i = 0;
  let inStr = null;
  while (i < text.length) {
    const c = text[i];
    if (inStr) {
      if (c === "\\") i += 2;
      else if (c === inStr) inStr = null;
      i++;
      continue;
    }
    if (c === '"' || c === "'") {
      inStr = c;
      i++;
      continue;
    }
    if (c === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2);
      const stop = end === -1 ? text.length : end + 2;
      ranges.push({ pos: i, end: stop });
      i = stop;
      continue;
    }
    i++;
  }
  return ranges;
}

/* ---------- edit application ---------- */
function applyEdits(text, ranges) {
  const edits = [];
  for (const r of ranges) {
    const raw = text.slice(r.pos, r.end);
    if (!new RegExp(TAG).test(raw)) continue;
    const res = transformComment(raw);
    if (!res) continue;
    preview.push({ file: currentFile, before: raw, after: res.dropped ? "⟨dropped⟩" : res.text });
    if (res.dropped) {
      const lineStart = text.lastIndexOf("\n", r.pos - 1) + 1;
      const nl = text.indexOf("\n", r.end);
      const lineEnd = nl === -1 ? text.length : nl;
      const before = text.slice(lineStart, r.pos);
      const after = text.slice(r.end, lineEnd);
      if (before.trim() === "" && after.trim() === "") {
        edits.push({ pos: lineStart, end: nl === -1 ? lineEnd : nl + 1, text: "" });
      } else {
        edits.push({
          pos: lineStart,
          end: lineEnd,
          text: before.replace(/[ \t]+$/, "") + after.replace(/^[ \t]+/, ""),
        });
      }
    } else {
      edits.push({ pos: r.pos, end: r.end, text: res.text });
    }
  }
  if (!edits.length) return text;
  edits.sort((a, b) => b.pos - a.pos);
  let out = text;
  for (const e of edits) out = out.slice(0, e.pos) + e.text + out.slice(e.end);
  return out;
}

/* ---------- main ---------- */
const probeIdx = process.argv.indexOf("--probe");
if (probeIdx !== -1) {
  const r = transformBody(process.argv[probeIdx + 1]);
  console.log(JSON.stringify(r, null, 2));
  process.exit(0);
}
const files = listFiles(path.join(root, "src"), new Set([".ts", ".tsx", ".css"]));
for (const abs of files) {
  const rel = path.relative(root, abs).split(path.sep).join("/");
  stats.filesScanned++;
  currentFile = rel;
  const text = fs.readFileSync(abs, "utf8");
  const ranges =
    rel.endsWith(".css") ? cssCommentRanges(text) : tsCommentRanges(text, rel.endsWith(".tsx"));
  if (!ranges.length) continue;

  if (EXCLUDED(rel)) {
    let n = 0;
    for (const r of ranges) n += (text.slice(r.pos, r.end).match(ANY_TAG_RE) || []).length;
    if (n) stats.excludedLeftovers[rel] = n;
    continue;
  }
  stats.filesInScope++;

  fileTags = 0;
  const after = applyEdits(text, ranges);
  if (after !== text) {
    stats.filesChanged++;
    stats.perFile[rel] = fileTags;
    if (APPLY) fs.writeFileSync(abs, after);
  }
}

/* leftovers after the codemod: excluded scopes (comments), string literals, untouched families */
function leftoversAfter() {
  // census-style regex (same universe as the task census) over final text
  const censusRe = String.raw`\b(?:M\d{2,3}|S\d{2,3}|Q\d\.\d+|R\d+\.\d+|D-Q\d+|D-\d+)\b`;
  const map = {};
  for (const abs of files) {
    const rel = path.relative(root, abs).split(path.sep).join("/");
    const n = (fs.readFileSync(abs, "utf8").match(new RegExp(censusRe, "g")) || []).length;
    if (n) map[rel] = n;
  }
  return map;
}

const summary = {
  apply: APPLY,
  ...stats,
  leftoversCensus: leftoversAfter(),
};
if (REPORT) fs.writeFileSync(REPORT, JSON.stringify(summary, null, 2));
console.log(APPLY ? "APPLIED" : "DRY RUN");
console.log(
  `files scanned ${stats.filesScanned} · in-scope w/ comments ${stats.filesInScope} · changed ${stats.filesChanged}`
);
console.log(`tags removed ${stats.tagsRemoved} · by family`, stats.byFamily);
console.log(`comments dropped ${stats.commentsDropped} · lines dropped ${stats.linesDropped}`);
if (!APPLY) {
  fs.mkdirSync(path.join(root, "tool-results"), { recursive: true });
  const lines = [];
  let cur = "";
  for (const d of preview) {
    if (d.file !== cur) {
      cur = d.file;
      lines.push(`### ${cur}`);
    }
    lines.push(
      `- ${d.before.replace(/\s+/g, " ").trim().slice(0, 160)}`
    );
    lines.push(`+ ${d.after.replace(/\s+/g, " ").trim().slice(0, 160)}`);
  }
  fs.writeFileSync(path.join(root, "tool-results", "q84-preview.txt"), lines.join("\n"));
  console.log("preview → tool-results/q84-preview.txt");
}
