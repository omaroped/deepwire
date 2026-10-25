#!/usr/bin/env node
/**
 * live-verify.mjs — S194–S198: the truth mirror's architecture.
 *
 * Pure-node fetch (NO browser): the page a crawler sees and the headers a
 * CDN applies are the PUBLIC truth — Playwright cannot certify them, only
 * the wire can. Checks (each maps to a plan step):
 *   S195  all 62 concept URLs + home, fetched with NO JS execution —
 *         a page that only works after hydration is invisible to the crawler
 *   S196  sitemap set-equality vs the manifest; robots.txt disallows /api/ /audit
 *   S197  heavy assets (.wasm/.zip/.png) immutable cache-control; sw.js no-store
 *   S198  evidence per build ID (.next/BUILD_ID) + per-URL latency, free
 *
 * BASE: AUDIT_BASE_URL (default http://localhost:3100) — the same :3100 law.
 * On production (S284) the same script IS live-verify: BASE flips, checks identical.
 * Output: deploy-evidence/<buildId>.json + .md (committed per S198).
 * Exit 0 = all checks pass; 1 = any check red (never silent).
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url"; /* L17: fileURLToPath, not .pathname — %20-safe */

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3100";
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "audit", "concept-manifest.json"), "utf8"));
const OUT = path.join(ROOT, "deploy-evidence");

/* buildId: .next/BUILD_ID (production build); fallback "no-build-id" */
let buildId = "no-build-id";
try { buildId = fs.readFileSync(path.join(ROOT, ".next", "BUILD_ID"), "utf8").trim(); } catch {}

const results = [];
async function head(url) {
  const t0 = Date.now();
  try {
    const res = await fetch(url, { redirect: "manual" });
    return { status: res.status, ms: Date.now() - t0, headers: Object.fromEntries(res.headers) };
  } catch (e) {
    return { status: 0, ms: Date.now() - t0, error: String(e).split("\n")[0], headers: {} };
  }
}

/* ---- S195: the crawler's view — home + every concept, no JS ---- */
const home = await head(`${BASE}/`);
results.push({ step: "S195", check: "home 200 no-JS", url: "/", pass: home.status === 200, detail: `${home.status} · ${home.ms}ms` });

const conceptResults = [];
for (const c of manifest.concepts) {
  const url = `${BASE}/?m=${c.module}&c=${c.id}`;
  const r = await head(url);
  conceptResults.push({ id: c.id, status: r.status, ms: r.ms });
}
const conceptFails = conceptResults.filter((r) => r.status !== 200);
results.push({
  step: "S195",
  check: `all ${manifest.concepts.length} concept URLs 200 no-JS`,
  pass: conceptFails.length === 0,
  detail: `${conceptResults.length - conceptFails.length}/${conceptResults.length} ok${conceptFails.length ? ` · FAILS: ${conceptFails.slice(0, 5).map((f) => f.id).join(",")}` : ""} · p50 ${median(conceptResults.map((r) => r.ms))}ms · max ${Math.max(...conceptResults.map((r) => r.ms))}ms`,
  latency: conceptResults,
});

/* deep-link render test: the overlay route with query params must return the shell */
const deep = await head(`${BASE}/?m=networking&c=ip-address&mode=guided`);
results.push({ step: "S195", check: "guided deep-link 200", url: "/?m=networking&c=ip-address&mode=guided", pass: deep.status === 200, detail: `${deep.status} · ${deep.ms}ms` });

/* ---- S196: sitemap set-equality + robots ---- */
const sm = await head(`${BASE}/sitemap.xml`);
const smText = sm.status === 200 ? await (await fetch(`${BASE}/sitemap.xml`)).text() : "";
const smUrls = [...smText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expectedPaths = new Set(["/"]);
for (const c of manifest.concepts) expectedPaths.add(`/?m=${c.module}&c=${c.id}`);
/* the sitemap may serialize concept pages as real paths or query forms — compare by concept coverage */
const smCover = new Set();
const idToModule = new Map(manifest.concepts.map((c) => [c.id, c.module]));
for (const u of smUrls) {
  const q = u.includes("?m=") ? u.slice(u.indexOf("?")) : null;
  if (q) {
    const mm = q.match(/m=([\w-]+)&c=([\w-]+)/);
    if (mm) smCover.add(`${mm[1]}:${mm[2]}`);
    continue;
  }
  const pm = u.match(/\/concept\/([\w-]+)\/?$/);
  if (pm && idToModule.has(pm[1])) { smCover.add(`${idToModule.get(pm[1])}:${pm[1]}`); continue; }
  smCover.add(u.replace(/^https?:\/\/[^/]+/, ""));
}
const missing = [...manifest.concepts].filter((c) => !smCover.has(`${c.module}:${c.id}`));
results.push({
  step: "S196",
  check: "sitemap covers the manifest",
  pass: sm.status === 200 && missing.length === 0,
  detail: `${sm.status} · ${smUrls.length} locs · manifest coverage ${manifest.concepts.length - missing.length}/${manifest.concepts.length}${missing.length ? ` · MISSING: ${missing.slice(0, 5).map((c) => c.id).join(",")}` : ""}`,
});

const robots = await head(`${BASE}/robots.txt`);
const robotsText = robots.status === 200 ? await (await fetch(`${BASE}/robots.txt`)).text() : "";
const robotsOk = robots.status === 200 && /disallow:\s*\/?api/i.test(robotsText) && /disallow:\s*\/audit/i.test(robotsText);
results.push({ step: "S196", check: "robots.txt disallows /api/ and /audit", pass: robotsOk, detail: `${robots.status} · ${robotsText ? "rules present" : "EMPTY"}` });

/* ---- S197: heavy assets + sw cache laws ---- */
const isProdSurface = /vercel\.app|https:\/\/[^/]*deepwire/i.test(BASE) && !/localhost|127\.0\.0\.1/.test(BASE);
const vercelHeaders = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8")).headers ?? [];
function declaredHeader(p, key) {
  for (const h of vercelHeaders) {
    const re = new RegExp("^" + h.source.replace(/\(\.\*\)/g, ".*").replace(/\//g, "\\/") + "$");
    if (re.test(p)) {
      const row = h.headers.find((x) => x.key.toLowerCase() === key);
      if (row) return row.value;
    }
  }
  return null;
}
for (const [label, p, law] of [
  ["pyodide wasm immutable", "/pyodide/pyodide.asm.wasm", "immutable"],
  ["monaco immutable", "/monaco/vs/loader.js", "immutable"],
  ["sw.js must-revalidate", "/sw.js", "max-age=0"],
]) {
  const r = await head(`${BASE}${p}`);
  const cc = r.headers["cache-control"] ?? "";
  let ok, detail;
  if (isProdSurface) {
    ok = r.status === 200 && cc.includes(law);
    detail = `${r.status} · served cache-control="${cc || "ABSENT"}" (want ${law})`;
  } else {
    const declared = declaredHeader(p, "cache-control");
    ok = r.status === 200 && declared !== null && declared.includes(law);
    detail = `${r.status} · standalone surface (vercel.json not applied by node) · DECLARED "${declared ?? "ABSENT"}" (want ${law}) — served header verified at S284`;
  }
  results.push({ step: "S197", check: label, url: p, pass: ok, detail });
}

/* offline page */
const off = await head(`${BASE}/offline`);
results.push({ step: "S196", check: "/offline 200", pass: off.status === 200, detail: `${off.status} · ${off.ms}ms` });

/* ---- S214: headers as a permanent gate — the full declared/served matrix ---- */
const HEADER_MATRIX = [
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Permissions-Policy", "camera=()"],
  ["Strict-Transport-Security", "max-age="],
];
{
  const isProd = /localhost|127\.0\.0\.1/.test(BASE) ? false : true;
  const vj = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  const g = (vj.headers ?? []).find((h) => h.source === "/(.*)");
  for (const [key, want] of HEADER_MATRIX) {
    const declaredRow = g?.headers.find((x) => x.key === key);
    if (isProd) {
      const homeH = (await head(`${BASE}/`)).headers;
      const served = homeH[key.toLowerCase()] ?? "";
      results.push({ step: "S214", check: `served ${key}`, pass: served.includes(want), detail: `served="${served || "ABSENT"}" (want *${want}*)` });
    } else {
      const ok = declaredRow && declaredRow.value.includes(want);
      results.push({ step: "S214", check: `declared ${key}`, pass: Boolean(ok), detail: `vercel.json="${declaredRow?.value ?? "ABSENT"}" (want *${want}*) — served assertion at S284` });
    }
  }
}

/* ---- verdict ---- */
const red = results.filter((r) => !r.pass);
const verdict = red.length === 0 ? "GREEN" : `RED (${red.length})`;
const rec = {
  generatedAt: new Date().toISOString(),
  base: BASE,
  buildId,
  sha: fs.existsSync(path.join(ROOT, ".git")) ? execSync("git rev-parse HEAD", { cwd: ROOT, encoding: "utf8" }).trim() : "nogit",
  verdict,
  checks: results,
};
function median(a) { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; }

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, `${buildId}.json`), JSON.stringify(rec, null, 2) + "\n");
const md = ["# live-verify — the wire truth", "", `> base \`${BASE}\` · buildId \`${buildId}\` · verdict **${verdict}** · ${new Date().toISOString()}`, "", "| step | check | verdict | detail |", "|---|---|---|---|"];
for (const r of results) md.push(`| ${r.step} | ${r.check} | ${r.pass ? "green" : "RED"} | ${r.detail} |`);
fs.writeFileSync(path.join(OUT, `${buildId}.md`), md.join("\n") + "\n");

console.log(`live-verify: ${verdict} — ${results.filter((r) => r.pass).length}/${results.length} checks pass (evidence: deploy-evidence/${buildId}.{json,md})`);
if (red.length) { for (const r of red) console.error(`  ✗ [${r.step}] ${r.check}: ${r.detail}`); process.exit(1); }
