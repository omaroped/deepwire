#!/usr/bin/env node
/* ============================================================
   Q7.8 — numeric plausibility gate (content engine)
   Consumes scripts/content-bounds.json ($law documents the six
   attribution rules). Scans courses/** YAML for numbers; FAIL
   (impossible) only when attributed and fitting NO matched
   metric; WARN (conversation owed) when unattributed; --strict
   turns warns into failures. Zero deps beyond the yaml pkg.
   Run: node scripts/scan-content-plausibility.mjs [--strict]
   ============================================================ */
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const REPO = path.resolve(import.meta.dirname, "..");
const BOUNDS = JSON.parse(fs.readFileSync(path.join(REPO, "scripts/content-bounds.json"), "utf8"));
const STRICT = process.argv.includes("--strict");
const ENGINE = BOUNDS.$engine;

/* ---------- number regexes ---------- */
const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const NUM_RE = /\d+(?:[.,]\d+)?/g; // Latin digits (3.7, 2,4 handled below? keep dot only)
const NUM_RE_AR = new RegExp(`[0-9${AR_DIGITS}]+(?:\\.[0-9${AR_DIGITS}]+)?`, "g");
const toNum = (s: string) => parseFloat(String(s).replace(/[٠-٩]/g, (d: string) => String(AR_DIGITS.indexOf(d))));
const IPV4 = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/;
const HEXCOLOR = /#[0-9a-fA-F]{3,8}\b/;
const MAC = /\b[0-9A-Fa-f]{2}(:[0-9A-Fa-f]{2}){5}\b/;
const PAGE = /(?:\bp|صفحة?\s?)(\d{1,3})\b/g;

/* ---------- token tables (precompiled) ---------- */
interface CompiledMetric { id: string; domain: string; min: number; max: number; latin: RegExp[]; arabic: string[]; attach: { re: RegExp; m: number }[]; keys: string[]; unit: string; requireFourDigit?: boolean; maxAttributable?: number }
type BoundsToken = string | { t: string; m?: number };
type BoundsSpec = { min: number; max: number; unit?: string; keys?: string[]; tokens?: BoundsToken[]; requireFourDigit?: boolean; maxAttributable?: number };
function compile(domain: string, id: string, spec: BoundsSpec): CompiledMetric {
  const latin: RegExp[] = [], arabic: string[] = [], attach: { re: RegExp; m: number }[] = [];
  for (const t of spec.tokens ?? []) {
    /* µ/μ-prefixed tokens (µs) cannot carry a LEADING \b — µ is a
       non-word char, so the boundary never fires after a space or a
       digit ("1500 µs"). Drop the leading \b for them; the trailing
       one still keeps them off longer Latin words. */
    const microPrefix = typeof t === "string" ? /^[µμ]/.test(t) : /^[µμ]/.test(t.t);
    const lead = microPrefix ? "" : "\\b";
    if (typeof t === "string") {
      if (/[a-zA-Z]/.test(t)) latin.push(new RegExp(`${lead}${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i"));
      else arabic.push(t);
    } else {
      const pat = t.t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = /[a-zA-Z]/.test(t.t) ? new RegExp(`${lead}${pat}\\b`, "i") : new RegExp(pat);
      attach.push({ re, m: t.m ?? 1 });
    }
  }
  return { id, domain, min: spec.min, max: spec.max, latin, arabic, attach, keys: spec.keys ?? [], unit: spec.unit ?? "",
    requireFourDigit: spec.requireFourDigit === true, maxAttributable: spec.maxAttributable };
}
/* Arabic token match: affix-friendly substring, BUT a token shorter than
   3 letters must not fire mid-word ("سي" inside "سيبدّلها" is the letter
   C, not a C-rating — Q7.8 false-positive fix) */
function arabicHit(tok: string, text: string): boolean {
  let i = text.indexOf(tok);
  while (i >= 0) {
    if (tok.length < 3) {
      /* embedded mid-word only counts after an actual ARABIC LETTER —
         U+060C (،) U+061B (؛) U+061F (؟) are punctuation, not letters */
      const next = text[i + tok.length];
      if (next && /[\u0621-\u064A\u0671-\u06D3]/.test(next)) { i = text.indexOf(tok, i + 1); continue; }
    }
    return true;
  }
  return false;
}
const METRICS: CompiledMetric[] = [];
for (const [domain, table] of Object.entries(BOUNDS)) {
  if (domain.startsWith("$")) continue;
  for (const [id, spec] of Object.entries(table as Record<string, BoundsSpec>)) METRICS.push(compile(domain, `${domain}.${id}`, spec));
}
const SHARED = METRICS.filter((m) => m.domain === "shared");
const DOMAINS = [...new Set(METRICS.map((m) => m.domain))].filter((d) => d !== "shared");

/* domain of a course = its folder id */
const domainOf = (courseId: string) => (DOMAINS.includes(courseId) ? courseId : null);

/* ---------- attribution ---------- */
function fits(m: CompiledMetric, v: number, isInterval: boolean, v2: number | null): boolean {
  if (!isInterval) return v >= m.min && v <= m.max;
  return !(v2! < m.min || v > m.max); // interval [v, v2] overlaps [min,max]
}

function attribute(numStr: string, left: string, right: string, leafKey: string, courseId: string):
  { kind: "ok" | "warn" | "fail"; metric?: string; value: number } | null {
  const v = toNum(numStr);
  if (!Number.isFinite(v)) return null;
  const isFourDigitInt = /^\d{4}$/.test(numStr);
  /* candidate = metric + unit multiplier (rule 3: Ah→mAh, g→kg, kHz→Hz) */
  const candidates: { m: CompiledMetric; mult: number }[] = [];

  /* domain scoping: shared + the course's own domain only (W9 fix — a
     networking "1960s" must never consult drones.cell_count) */
  const dom = domainOf(courseId);
  const scope = METRICS.filter((m) => m.domain === "shared" || m.domain === dom);

  /* rule 1 — leaf key */
  for (const m of scope) if (m.keys.includes(leafKey)) candidates.push({ m, mult: 1 });

  /* rule 2/3 — unit tokens in windows */
  if (candidates.length === 0) {
    for (const m of scope) {
      let mult = 0; // 0 = no hit yet
      for (const re of m.latin) if (re.test(left) || re.test(right)) mult = 1;
      for (const a of m.arabic) if (arabicHit(a, left) || arabicHit(a, right)) mult = 1;
      for (const at of m.attach) {
        const mm = right.match(at.re);
        /* battery "6S" vs decade "1960s": S attach is case-sensitive and
           never matches when a lowercase letter follows (cell_count only) */
        if (m.id === "drones.cell_count") {
          const mS = right.match(/^([Ss])(?![a-z])/);
          if (mS && mS[1] === "S") mult = 1;
        } else if (mm && mm.index !== undefined && mm.index <= 1) mult = Math.max(mult, at.m);
      }
      if (!mult) continue;
      /* metric-attribution guards (data-encoded in content-bounds.json) */
      if (m.requireFourDigit && !isFourDigitInt) continue;
      if (m.maxAttributable !== undefined && v > m.maxAttributable) continue;
      candidates.push({ m, mult });
    }
  }
  if (candidates.length === 0) return { kind: "warn", value: v };

  /* rule 5 — growth verbs flip percent_share → percent_change */
  const isPercent = candidates.some((c) => c.m.id === "shared.percent_share");
  if (isPercent && ENGINE.growthVerbs.some((g: string) => left.includes(g))) {
    const pc = METRICS.find((m) => m.id === "shared.percent_change");
    if (pc && !candidates.some((c) => c.m.id === pc!.id)) candidates.push({ m: pc, mult: 1 });
  }

  /* rule 4 — range statements become intervals */
  const rangeConn = new RegExp(`^\\s*(?:[-–—ـ]|(?:${ENGINE.rangeConnectors.join("|")}))\\s*(\\d+(?:\\.\\d+)?)`, "i");
  const rm = right.match(rangeConn);
  const isInterval = !!rm;
  const v2 = isInterval ? toNum(rm![1]) : null;

  if (candidates.some((c) => fits(c.m, v * c.mult, isInterval, v2 !== null ? v2 * c.mult : null)))
    return { kind: "ok", metric: candidates.map((c) => c.m.id).join("|"), value: v };
  return { kind: "fail", metric: candidates.map((c) => c.m.id).join("|"), value: v };
}

/* ---------- walk YAML ---------- */
const findings: { file: string; path: string; kind: string; value: number; metric?: string }[] = [];
let numbers = 0;
function scanNode(node: unknown, courseId: string, file: string, keyPath: string) {
  if (node === null || node === undefined) return;
  if (typeof node === "number") {
    const leaf = keyPath.split(".").pop() ?? "";
    const res = attribute(String(node), "", "", leaf, courseId);
    numbers++;
    if (res && res.kind !== "ok") findings.push({ file, path: keyPath, kind: res.kind, value: res.value, metric: res.metric });
    return;
  }
  if (typeof node === "string") {
    /* per-octet check on any IPv4 quad (then strip so octets don't re-scan) */
    const ipMatch = node.match(IPV4);
    for (const ip of ipMatch ? [ipMatch[0]] : []) {
      for (const oct of ip.split(".")) {
        const v = toNum(oct); numbers++;
        const m = METRICS.find((x) => x.id === "shared.ipv4_octet")!;
        if (v < m.min || v > m.max) findings.push({ file, path: keyPath, kind: "fail", value: v, metric: m.id });
      }
    }
    /* strip IPs from the string so octets don't re-scan as standalone numbers */
    const s = node.replace(HEXCOLOR, "").replace(MAC, "").replace(IPV4, "");
    for (const nm of s.matchAll(NUM_RE_AR)) {
      const idx = nm.index ?? 0;
      /* arithmetic factors (10×25) are not magnitude claims — the RESULT
         (250 A) carries the check; skip either operand of a ×/x expression */
      const isFactor =
        /^[×x·÷]\s*[0-9A-Za-z\u0600-\u06FF]/.test(s.slice(idx + nm[0].length, idx + nm[0].length + 5)) ||
        /[×x·÷]$/.test(s.slice(idx - 1, idx));
      if (isFactor) { numbers++; continue; }
      const left = s.slice(Math.max(0, idx - ENGINE.windows.left), idx);
      const right = s.slice(idx + nm[0].length, idx + nm[0].length + ENGINE.windows.right);
      /* complexity: n^k / n² / O(n log n) style */
      if (/n\s*[\^²]\s*$|n\s*log\s*n\s*$|O\(/.test(left) && /²|\^\d/.test(nm[0] + right)) {
        const v = toNum((nm[0] + right).match(/\d+/)![0]); numbers++;
        const m = METRICS.find((x) => x.id === "python.complexity_exponent")!;
        if (v < m.min || v > m.max) findings.push({ file, path: keyPath, kind: "fail", value: v, metric: m.id });
        continue;
      }
      const leaf = keyPath.split(".").pop() ?? "";
      const res = attribute(nm[0], left, right, leaf, courseId);
      numbers++;
      if (res && res.kind !== "ok") findings.push({ file, path: keyPath, kind: res.kind, value: res.value, metric: res.metric });
    }
    return;
  }
  if (Array.isArray(node)) node.forEach((c: unknown, i: number) => scanNode(c, courseId, file, `${keyPath}.${i}`));
  else if (typeof node === "object")
    for (const [k, c] of Object.entries(node as Record<string, unknown>)) scanNode(c, courseId, file, `${keyPath}.${k}`);
}

/* ---------- run over courses/** ---------- */
/* PLAUS_ROOT — test override (tests/ci/plausibility.test.mjs runs the
   gate against temp fixture courses without touching courses/**) */
const coursesDir = fs.existsSync(process.env.PLAUS_ROOT ?? "")
  ? path.resolve(process.env.PLAUS_ROOT!)
  : path.join(REPO, "courses");
const files: string[] = [];
for (const course of fs.readdirSync(coursesDir)) {
  const cp = path.join(coursesDir, course);
  if (!fs.statSync(cp).isDirectory()) continue;
  const cy = path.join(cp, "course.yaml"); if (fs.existsSync(cy)) files.push(cy);
  const concepts = path.join(cp, "concepts");
  if (!fs.existsSync(concepts)) continue;
  for (const cid of fs.readdirSync(concepts)) {
    for (const f of ["meta.yaml", "content.yaml", "quiz.yaml", "citations.yaml"]) {
      const p = path.join(concepts, cid, f); if (fs.existsSync(p)) files.push(p);
    }
  }
}

let filesScanned = 0;
for (const f of files) {
  const courseId = path.relative(coursesDir, f).split(path.sep)[0];
  let doc; try { doc = YAML.parse(fs.readFileSync(f, "utf8")); } catch { findings.push({ file: path.relative(REPO, f), path: "$", kind: "fail", value: NaN, metric: "yaml-parse" }); continue; }
  filesScanned++;
  scanNode(doc, courseId, path.relative(REPO, f), path.parse(f).name);
}

const fails = findings.filter((f) => f.kind === "fail");
const warns = findings.filter((f) => f.kind === "warn");
console.log(`plausibility: ${numbers} numbers across ${filesScanned} files — ${fails.length} impossible, ${warns.length} unattributed`);
for (const f of [...fails, ...warns].slice(0, 40))
  console.log(`  ${f.kind === "fail" ? "✗ FAIL" : "⚠ warn"}  ${f.value}  ${f.metric ?? "?"}  ${f.file} :: ${f.path}`);
if (warns.length && !STRICT) console.log(`plausibility: ${warns.length} conversation(s) owed (unattributed numbers — extend content-bounds.json, never hand-wave)`);
if (fails.length || (STRICT && warns.length)) { console.error("plausibility: FAIL"); process.exit(1); }
console.log("plausibility: OK");
