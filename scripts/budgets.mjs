#!/usr/bin/env node
/**
 * budgets.mjs — the resource-budget gate (ratcheted; campaign wins cannot
 * silently regress).
 *
 * Measures the landing route against budgets.json (repo root) and judges four
 * budgets. Verdict semantics are the S129 lib's exactly: value > fail → FAIL
 * (exit 1), value > warn → WARN (exit 0, budget conversation owed), else PASS.
 * "warn 18" therefore means "18 is the line, 19+ warns".
 *
 *   initialJsKb      gzipped initial-route JS — measured by the ONE S129
 *                    definition (scripts/lib/measure-initial-js.mjs); a third
 *                    copy is forbidden. The lib enters via / and follows the
 *                    307 to /ar (locale routing, Q5.5 — verified empirically).
 *   htmlKb           raw (uncompressed) body bytes of GET /ar, /1024.
 *   fontPreloadFiles <link rel="preload" as="font"> tag count in the served
 *                    /ar HTML — a duplicated preload counts (it IS a
 *                    regression), while KB is summed over UNIQUE URLs (what
 *                    the browser actually transfers).
 *   fontPreloadKb    Σ Content-Length of the unique preload URLs (HEAD;
 *                    GET-body fallback when HEAD omits the header).
 *
 * KB = 1024 bytes everywhere (S129 lib convention).
 *
 * budgets.json contract:
 *   - shape: { <metric>: { warn, fail } } for all four metrics, fail >= warn.
 *   - initialJsKb mirrors S129 LAW (WARN_KB / FAIL_KB in the lib). This gate
 *     refuses to run if budgets.json drifts from the law — tighten the law in
 *     scripts/lib/measure-initial-js.mjs first, budgets.json follows.
 *   - ratchet policy: numbers only move DOWN at a wave exit, never up.
 *
 * Usage:  node scripts/budgets.mjs            (a server must be RUNNING)
 * Env:    AUDIT_BASE_URL  default http://localhost:3100 (same env as the
 *         measure-initial-js CLI)
 * Exit:   0 pass/warn · 1 any FAIL, unreadable/drifting budgets.json, or
 *         unreachable server (a gate that cannot measure fails closed)
 *
 * Wired: bun run budgets · in gates:full after smoke:prod (the :3100 server
 * is guaranteed up there) and before repo-size-check.
 */
import fs from "node:fs";
import path from "node:path";
import { measureInitialJS, WARN_KB, FAIL_KB } from "./lib/measure-initial-js.mjs";

/* ---- config ---- */
const ROOT = path.join(import.meta.dirname, "..");
const BUDGETS_FILE = path.join(ROOT, "budgets.json");
const BASE = (process.env.AUDIT_BASE_URL || "http://localhost:3100").replace(/\/+$/, "");
const ROUTE = "/ar"; // measured directly — no redirect ambiguity (S129 lib still enters via /)

/* ---- budgets table (fail closed on any drift) ---- */
let budgets;
try {
  budgets = JSON.parse(fs.readFileSync(BUDGETS_FILE, "utf8"));
} catch (e) {
  console.error(`budgets: ERROR — cannot read budgets.json (${e.message}) — gate fails closed`);
  process.exit(1);
}
const METRICS = ["initialJsKb", "htmlKb", "fontPreloadFiles", "fontPreloadKb"];
const badShape = METRICS.filter((k) => {
  const b = budgets[k];
  return !b || !Number.isFinite(b.warn) || !Number.isFinite(b.fail) || b.fail < b.warn;
});
if (badShape.length) {
  console.error(`budgets: ERROR — malformed budgets.json rows: ${badShape.join(", ")} (need { warn, fail }, fail >= warn)`);
  process.exit(1);
}
if (budgets.initialJsKb.warn !== WARN_KB || budgets.initialJsKb.fail !== FAIL_KB) {
  console.error(
    `budgets: ERROR — initialJsKb ${budgets.initialJsKb.warn}/${budgets.initialJsKb.fail} drifts from ` +
      `S129 law (${WARN_KB}/${FAIL_KB}) — tighten the law in scripts/lib/measure-initial-js.mjs first`
  );
  process.exit(1);
}

/* ---- measurement ---- */

/* font preload parsing — attribute-order-independent (<link> tag string tests) */
function fontPreloadLinks(html) {
  const tags = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map((m) => m[0])
    .filter((t) => /rel=["']preload["']/i.test(t) && /as=["']font["']/i.test(t));
  const hrefs = [...new Set(tags.map((t) => (t.match(/href=["']([^"']+)["']/i) || [])[1]).filter(Boolean))];
  return { tags: tags.length, hrefs };
}

/* HEAD each unique preload URL; GET-body fallback when content-length is absent */
async function sumFontBytes(hrefs) {
  let total = 0;
  for (const href of hrefs) {
    const url = /^https?:\/\//i.test(href) ? href : `${BASE}${href}`;
    let bytes = null;
    try {
      const cl = (await fetch(url, { method: "HEAD" })).headers.get("content-length");
      if (cl != null) bytes = parseInt(cl, 10);
    } catch {
      /* HEAD failed — GET-body fallback below */
    }
    if (bytes == null) bytes = Buffer.from(await (await fetch(url)).arrayBuffer()).length;
    total += bytes;
  }
  return total;
}

let js, htmlBytes, fonts, fontBytes;
try {
  js = await measureInitialJS(BASE); // S129 one-definition measurement (/ → 307 → /ar)

  const res = await fetch(`${BASE}${ROUTE}`);
  if (!res.ok) throw new Error(`GET ${ROUTE} → HTTP ${res.status}`);
  const landed = new URL(res.url).pathname.replace(/\/+$/, "") || "/";
  if (landed !== ROUTE) throw new Error(`GET ${ROUTE} landed on ${landed} — refusing to budget the wrong page`);
  const buf = Buffer.from(await res.arrayBuffer());
  htmlBytes = buf.length;

  fonts = fontPreloadLinks(buf.toString("utf8"));
  fontBytes = await sumFontBytes(fonts.hrefs);
} catch (e) {
  console.error(`budgets: ERROR — measurement failed (${e.message}) — is the server up on ${BASE}?`);
  process.exit(1);
}

/* ---- judging (S129 verdict semantics: strict >, warn exits 0) ---- */
function judge(value, { warn, fail }) {
  if (value > fail) return { mark: "✗", label: "FAIL", exit: 1 };
  if (value > warn) return { mark: "⚠️", label: "warn", exit: 0 };
  return { mark: "✓", label: "pass", exit: 0 };
}

const rows = [
  { key: "initialJsKb", value: js.kb, fmt: (v) => `${v.toFixed(1)} KB`, detail: `${js.chunks} chunks gz` },
  { key: "htmlKb", value: htmlBytes / 1024, fmt: (v) => `${v.toFixed(1)} KB`, detail: `${htmlBytes} B raw` },
  { key: "fontPreloadFiles", value: fonts.tags, fmt: (v) => `${v}`, detail: `${fonts.hrefs.length} unique URLs` },
  { key: "fontPreloadKb", value: fontBytes / 1024, fmt: (v) => `${v.toFixed(1)} KB`, detail: "Σ Content-Length (HEAD)" },
].map((r) => ({ ...r, result: judge(r.value, budgets[r.key]) }));

/* ---- report ---- */
console.log(`budgets: ${BASE} · route ${ROUTE} · ${path.relative(ROOT, BUDGETS_FILE)}`);
console.log("  metric              measured    warn   fail  verdict");
for (const r of rows) {
  const b = budgets[r.key];
  const unit = r.key.endsWith("Files") ? "file(s)" : "KB";
  const over = r.value > b.fail ? `— over FAIL by ${(r.value - b.fail).toFixed(1)} ${unit}` : r.value > b.warn ? `— over warn by ${(r.value - b.warn).toFixed(1)} ${unit}` : "";
  const line =
    "  " +
    r.key.padEnd(18) +
    r.fmt(r.value).padStart(11) +
    String(b.warn).padStart(7) +
    String(b.fail).padStart(7) +
    `  ${r.result.mark} ${r.result.label} ${over}`.trimEnd();
  console.log(line);
}
console.log(`  (${rows[0].detail} · ${rows[1].detail} · fonts: ${rows[2].detail}, ${rows[3].detail})`);

const fails = rows.filter((r) => r.result.label === "FAIL");
const warns = rows.filter((r) => r.result.label === "warn");
if (fails.length) {
  console.log(`BUDGETS: FAIL — ${fails.length}/${rows.length} budgets violated: ${fails.map((r) => r.key).join(", ")}`);
  process.exit(1);
}
if (warns.length) {
  console.log(`BUDGETS: PASS with warnings — over warn line: ${warns.map((r) => r.key).join(", ")} (budget conversation owed)`);
} else {
  console.log(`BUDGETS: PASS — ${rows.length}/${rows.length} within budget`);
}
process.exit(0);
