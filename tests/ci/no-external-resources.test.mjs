/**
 * LAW — FINISH-LINE §8: "No Google products, fonts or APIs, no trackers,
 * and no external CDNs" (DIRECTOR.md §10; the repo's R10).
 *
 * Owner: w8 (docs/team/claims/CODE-w8.md). Never weaken: the only allowed
 * future edits are ADDING strictness.
 *
 * Honest red-first note: the REAL tree was already clean here — the team
 * vendored all fonts as OFL .woff2 (src/app/fonts/**, R10 comment in
 * src/app/[locale]/layout.tsx:44), self-hosts pyodide + monaco under
 * public/, and fetches only relative /api/* paths. The red state for this
 * law existed on the reset SCAFFOLD (next/font/google + z-cdn icon), which
 * the Director rejected as not-DeepWire; evidence docs/evidence/D/CODE/
 * law-b-scaffold-red.txt records it. On the real tree this law lands GREEN
 * as a permanent gate: any future Google font, tracker or CDN load fails
 * test:ci immediately. Verified independently by a sub-agent census
 * (docs/evidence/D/CODE/subagent-verification.md).
 *
 * Scope and rules:
 *   A. src/ — nothing may reference Google fonts/products/APIs, trackers,
 *      or public CDNs (token bans, case-insensitive);
 *   B. load-context URLs: src= / href= / url( / @import / fetch(" / CSS
 *      @font-face src pointing at absolute http(s):// or protocol-relative
 *      //host — banned except:
 *        - our own site origin (metadataBase fallback deepwire.vercel.app,
 *          localhost dev defaults in src/lib/env.ts) — our origin is not a
 *          CDN;
 *        - w3.org XML namespace identifiers (names, never fetched);
 *      prose that TEACHES about URLs (http-https lessons) is not load
 *      context and is not scanned;
 *   C. public/ first-party files (sw.js, manifest, robots, svg, ledger):
 *      same load-context rule; the VENDORED THIRD-PARTY BUILDS
 *      public/monaco/** and public/pyodide/** are exempt by path — their
 *      internals carry inert upstream strings (pyodide's jsdelivr fallback
 *      is overridden by the local indexURL in src/lib/playground/python/
 *      runtime.ts:246) and editing vendored builds would break them;
 *      the LOADERS that pull them stay local and are asserted in B;
 *   D. *.txt OFL license files are exempt (license texts name their hosts).
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = import.meta.dirname;
const ROOT = join(HERE, "..", "..");
const SCOPES = [join(ROOT, "src"), join(ROOT, "public")];

const TEXT = /\.(ts|tsx|js|jsx|mjs|cjs|css|scss|html?|svg|txt|json|webmanifest|xml|csv)$/i;
const SKIP_DIR = new Set(["node_modules", ".next", ".git"]);
/* vendored third-party build internals — exempt from token scanning (rule C) */
const VENDORED = /(^|\/)(public\/)?(monaco|pyodide)\//;

const TOKENS = [
  [/next\/font\/google/i, "A Google Fonts (next/font/google)"],
  [/fonts\.googleapis\.com/i, "A Google Fonts API"],
  [/fonts\.gstatic\.com/i, "A Google Fonts static host"],
  [/googleapis\.com/i, "A Google API host"],
  [/gstatic\.com/i, "A Google static host"],
  [/googletagmanager/i, "B tracker (googletagmanager)"],
  [/google-analytics/i, "B tracker (google-analytics)"],
  [/\bgtag\s*\(/i, "B tracker (gtag)"],
  [/\bfbq\s*\(/i, "B tracker (fbq)"],
  [/connect\.facebook\.net/i, "B tracker (facebook.net)"],
  [/\bhotjar\b/i, "B tracker (hotjar)"],
  [/clarity\.ms/i, "B tracker (clarity.ms)"],
  [/\bmixpanel\b/i, "B tracker (mixpanel)"],
  [/segment\.(io|com)\//i, "B tracker (segment)"],
  [/jsdelivr/i, "C external CDN (jsdelivr)"],
  [/unpkg\.com/i, "C external CDN (unpkg)"],
  [/cdnjs\.cloudflare\.com/i, "C external CDN (cdnjs)"],
  [/\besm\.sh\b/i, "C external CDN (esm.sh)"],
  [/skypack\.dev/i, "C external CDN (skypack)"],
];

/* load-context absolute/protocol-relative URLs only (rule B) — prose that
 * merely mentions a URL is not a resource load */
const LOAD_ABS = /(?:\bsrc\s*=|\bhref\s*=|\bsrcset\s*=|url\s*\(|@import\s+["']|@font-face|fetch\s*\(\s*["']|loadScript[A-Za-z]*\(\s*["'])\s*["']?(https?:)?\/\//i;
const SITE_ORIGIN = /https?:\/\/(www\.)?(deepwire\.vercel\.app|localhost(?::\d+)?)([/"'\s)]|$)/i;
const W3_OK = /https?:\/\/www\.w3\.org\//i;

function listFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIR.has(e.name)) continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) listFiles(p, acc);
    else if (TEXT.test(e.name)) acc.push(p);
  }
  return acc;
}

const files = SCOPES.flatMap((s) => listFiles(s));
strictEq("scope not empty (src/ + public/)", files.length > 0, true);
let scanned = 0;

for (const f of files) {
  const rel = relative(ROOT, f).replaceAll("\\", "/");
  const vendored = VENDORED.test(rel) || /(^|\/)monaco\/|(^|\/)pyodide\//.test(rel);
  const isTxt = /\.txt$/i.test(rel);
  const src = readFileSync(f, "utf8");

  if (!vendored) {
    scanned++;
    for (const [re, label] of TOKENS) {
      ok(`${rel}: references ${label} — the app must ship without it (§8/R10)`, !re.test(src));
    }
  }
  // load-context URL rule: first-party everywhere (vendored too — their LOADERS live in src/)
  const lines = src.split("\n");
  lines.forEach((line, i) => {
    if (isTxt) return; // OFL license texts name their hosts; not loads
    if (LOAD_ABS.test(line) && !SITE_ORIGIN.test(line) && !W3_OK.test(line)) {
      ok(`${rel}:${i + 1}: loads an absolute/protocol-relative external URL (§8/R10): ${line.trim().slice(0, 110)}`, false);
    }
  });
}

ok("§B positive: fonts are vendored OFL, not fetched (R10 layout comment present)",
   readFileSync(join(ROOT, "src/app/[locale]/layout.tsx"), "utf8").includes("no font fetch happens at build time"));
ok("§B positive: pyodide is loaded from the local /pyodide/ indexURL",
   /indexURL[^]*?["']\/pyodide\/["']/.test(readFileSync(join(ROOT, "src/lib/playground/python/runtime.ts"), "utf8")));
ok("§B positive: monaco is loaded from the local /monaco/vs (loader.config paths)",
   /loader\.config\(\{[^]*?paths:[^]*?["']\/monaco\/vs["']/.test(readFileSync(join(ROOT, "src/components/playground/python-lab.tsx"), "utf8")));

/* ---------- verdict ---------- */
const n = failures();
console.log(`no-external-resources: ${scanned} first-party files token-scanned (+ vendored builds load-checked)`);
if (n > 0) {
  console.error(`no-external-resources: ✗ ${n} failure(s) — external resources in the shipped app`);
  process.exit(1);
}
console.log("no-external-resources: ✓ no Google products/fonts/APIs, no trackers, no external CDNs");
process.exit(0);
