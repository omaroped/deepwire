#!/usr/bin/env node
/* ============================================================
   W2-P2.1-A — FONT WEIGHT CENSUS (preload diet evidence)
   ------------------------------------------------------------
   Scans src/**\/*.{ts,tsx,css} for every font-weight RENDER SITE:
     · Tailwind weight classes      (font-bold, font-semibold, …)
     · React inline weights         (fontWeight={700} / "bold" / style objs)
     · SVG-primitive weight props   (Lbl/MixedLbl/Anchor/SceneText weight={N},
                                     SCENE_TYPOGRAPHY role specs)
     · CSS rules                    (font-weight: N in .css blocks)

   And attributes each site to the families that actually serve
   glyphs for it, via the M03 stack map (globals.css):

     --font-sans  = var(--font-arabic), var(--font-latin)        → body default
     --font-serif = var(--font-arabic-serif), var(--font-latin)  → headings
     --font-mono  = var(--font-mono-latin), var(--font-arabic)   → code/kbd
     .svg-lbl     = var(--font-latin), var(--font-arabic)        → SVG scene text
     .lat-token / .dwg-title / .dw-kbd / Code("mono")            → mono stacks

   Family attribution per context (Arabic-first law — Arabic glyphs
   always fall through to the Arabic family):
     sans    → IBM Plex Sans Arabic + IBM Plex Sans
     serif   → Tajawal + IBM Plex Sans
     mono    → JetBrains Mono + IBM Plex Sans Arabic
     svg-lbl → IBM Plex Sans + IBM Plex Sans Arabic

   Verdict rule (W2-P2.1-A, conservative): a weight DECLARED in
   next/font is a DROP candidate ONLY when zero sites attribute to
   that family at that weight. SVG fontWeight="800" style attrs and
   primitive weight={800} props count as usage (of the families in
   the site's stack — which for .svg-lbl is Plex Sans/Plex Arabic,
   NOT Tajawal).

   Usage: node scripts/font-weight-census.mjs
   ============================================================ */
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, extname } from "node:path";
import { fileURLToPath } from "node:url"; /* L17: fileURLToPath, not .pathname — %20-safe */

const ROOT = fileURLToPath(new URL("..", import.meta.url));

/* ---------- family model ---------- */
const FAMILIES = {
  TAJAWAL: { label: "Tajawal", cssVar: "--font-arabic-serif" },
  PLEX_AR: { label: "IBM Plex Sans Arabic", cssVar: "--font-arabic" },
  PLEX_EN: { label: "IBM Plex Sans", cssVar: "--font-latin" },
  JBM: { label: "JetBrains Mono", cssVar: "--font-mono-latin" },
};

/* families served per stack context (glyph fall-through order) */
const CONTEXT_FAMILIES = {
  sans: ["PLEX_AR", "PLEX_EN"], // body: Arabic first, Latin fall-through
  serif: ["TAJAWAL", "PLEX_EN"], // headings: Tajawal first, Latin fall-through
  mono: ["JBM", "PLEX_AR"], // code: Latin mono, Arabic fall-through
  "svg-lbl": ["PLEX_EN", "PLEX_AR"], // scene text: Latin first, Arabic fall-through
};

const NAMED = { light: 300, normal: 400, medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900 };

/* ---------- file walking ---------- */
function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|css)$/.test(e.name)) out.push(p);
  }
  return out;
}
const files = walk(join(ROOT, "src"));

/* ---------- context resolution (nearest marker within ±4 lines) ---------- */
const MARKERS = [
  { re: /svg-lbl/, ctx: "svg-lbl" },
  { re: /font-serif|--font-arabic-serif|gr-arh/, ctx: "serif" },
  { re: /font-mono|--font-mono-latin|lat-token|dwg-title|dw-kbd|MONO_STACK|family:\s*"mono"/, ctx: "mono" },
];

function lineContext(lines, idx, isComment) {
  for (let d = 0; d <= 4; d++) {
    const cand = d === 0 ? [idx] : [idx - d, idx + d];
    for (const i of cand) {
      if (i < 0 || i >= lines.length || isComment[i]) continue;
      if (i === idx && d !== 0) continue;
      for (const m of MARKERS) if (m.re.test(lines[i])) return m.ctx;
    }
  }
  return "sans";
}

/* CSS: nearest enclosing font-family or selector above the weight line */
const CSS_SELECTOR_MAP = [
  { re: /\.lat-token|\.dwg-title|\.dw-kbd/, ctx: "mono" },
  { re: /\.svg-lbl/, ctx: "svg-lbl" },
  { re: /\.gr-arh/, ctx: "serif" },
];
function cssContext(lines, idx, isComment) {
  for (let i = idx; i >= Math.max(0, idx - 40); i--) {
    if (isComment[i]) continue;
    const L = lines[i];
    if (/font-family\s*:/.test(L)) {
      if (/--font-mono-latin/.test(L)) return "mono";
      if (/--font-arabic-serif/.test(L)) return "serif";
      if (/--font-latin/.test(L)) return "svg-lbl"; // .svg-lbl's latin-first stack
      if (/--font-arabic/.test(L)) return "sans";
    }
    for (const m of CSS_SELECTOR_MAP) if (m.re.test(L)) return m.ctx;
    if (/\{\s*$/.test(L)) return "sans"; // rule with no family → inherits body stack
  }
  return "sans";
}

/* ---------- scan patterns ---------- */
const PATTERNS = [
  { re: /(?:^|[\s"'`])font-(light|normal|medium|semibold|bold|extrabold|black)(?![\w-])/g, css: false },
  { re: /font-\[(\d{3})\]/g, css: false }, // tailwind arbitrary font-[700]
  { re: /fontWeight\s*=\s*\{?\s*["']?(\d{3})/g, css: false },
  { re: /fontWeight\s*:\s*["']?(\d{3})["']?/g, css: false },
  { re: /fontWeight\s*[:=]\s*["'](light|normal|medium|semibold|bold|extrabold|black)["']/g, css: false },
  { re: /(?:^|[^\w.])weight\s*=\s*\{\s*(\d{3})\s*\}/g, css: false }, // Lbl/Anchor weight={N}
  { re: /(?:^|[^\w.])weight\s*=\s*(\d{3})\s*,/g, css: false }, // default param  weight = 400,
  { re: /(?:^|[^\w.])weight\s*:\s*(\d{3})\s*[,}]/g, css: false }, // object spec  weight: 700,
  { re: /font-weight\s*:\s*(\d{3}|bold|normal|medium|semibold|extrabold|light)\b/gi, css: true },
];

/* usage[famKey][weight] = [{ file, line, ctx, raw }] */
const usage = {};
for (const k of Object.keys(FAMILIES)) usage[k] = {};
const sites = [];

function record(famKey, weight, file, line, ctx, raw) {
  (usage[famKey][weight] ||= []).push({ file, line, ctx, raw });
}

/* Implicit-weight pass: a serif/mono site with NO explicit weight token
   still renders at weight 400 (CSS default) — that is a REAL 400 usage
   of the family serving the stack (e.g. .gr-arh rows → Tajawal 400,
   .lat-token / .dwg-title / .dw-kbd → JetBrains Mono 400). The explicit
   patterns above cannot see these; skipping them would wrongly DROP 400s. */
const IMPLICIT_SERIF = /font-serif|--font-arabic-serif|gr-arh/;
const IMPLICIT_MONO = /lat-token|dwg-title|dw-kbd|--font-mono-latin|MONO_STACK/;
const HAS_EXPLICIT_WEIGHT = (L) => {
  const pats = [
    /(?:^|[\s"'`])font-(light|normal|medium|semibold|bold|extrabold|black)(?![\w-])/,
    /font-\[\d{3}\]/,
    /fontWeight\s*[:=]/,
    /(?:^|[^\w.])weight\s*[:=]/,
  ];
  return pats.some((re) => re.test(L));
};

for (const file of files) {
  const rel = relative(ROOT, file);
  const ext = extname(file);
  const src = readFileSync(file, "utf8");
  const lines = src.split("\n");
  /* comment lines are PROSE, not render sites — the census must not
     count its own documentation banners (learned W2-P2.1-A: the layout
     diet banner mentions font-serif/500/800 and self-counted). State
     machine, because the house banner style does not prefix `*`. */
  const isComment = [];
  let inBlock = false;
  for (const rawLine of lines) {
    const t = rawLine.trim();
    let comment = inBlock;
    if (inBlock) {
      if (t.includes("*/")) inBlock = false;
    } else if (t.startsWith("/*")) {
      comment = true;
      if (!t.includes("*/")) inBlock = true;
    } else if (t.startsWith("//")) {
      comment = true;
    }
    isComment.push(comment);
  }

  /* implicit 400 on serif/mono sites (tsx/js: className or style markers) */
  if (ext !== ".css") {
    for (let i = 0; i < lines.length; i++) {
      if (isComment[i]) continue;
      const L = lines[i];
      const serifSite = IMPLICIT_SERIF.test(L);
      const monoSite = IMPLICIT_MONO.test(L) && !IMPLICIT_SERIF.test(L);
      if (!serifSite && !monoSite) continue;
      /* skip the var-declaration/stack-definition lines themselves */
      if (/font-family\s*=|const\s+MONO_STACK|--font-arabic-serif"\s*,|--font-mono-latin"\s*,/.test(L)) continue;
      if (HAS_EXPLICIT_WEIGHT(L)) continue;
      const ctx = serifSite ? "serif" : "mono";
      for (const famKey of CONTEXT_FAMILIES[ctx]) {
        record(famKey, 400, rel, i + 1, ctx, `(implicit 400) ${L.trim().slice(0, 78)}`);
      }
      sites.push({ weight: 400, ctx, file: rel, line: i + 1, raw: `(implicit 400) ${L.trim().slice(0, 60)}` });
    }
  }

  /* implicit 400 for CSS rules on serif/mono selectors without a font-weight */
  if (ext === ".css") {
    for (let i = 0; i < lines.length; i++) {
      if (isComment[i]) continue;
      const L = lines[i];
      const m = L.match(/\.([a-z][\w-]+)\s*\{/);
      if (!m) continue;
      const sel = `.${m[1]}`;
      const serifSite = /gr-arh/.test(sel);
      const monoSite = /\.lat-token|\.dwg-title|\.dw-kbd/.test(sel);
      if (!serifSite && !monoSite) continue;
      const block = [];
      for (let j = i + 1; j < lines.length && !/^\s*\}/.test(lines[j]); j++) block.push(lines[j]);
      if (block.some((bl) => /font-weight|font\s*:/.test(bl))) continue;
      const ctx = serifSite ? "serif" : "mono";
      for (const famKey of CONTEXT_FAMILIES[ctx]) record(famKey, 400, rel, i + 1, ctx, `(implicit 400) ${sel}`);
      sites.push({ weight: 400, ctx, file: rel, line: i + 1, raw: `(implicit 400) ${sel}` });
    }
  }

  for (const pat of PATTERNS) {
    if (pat.css && ext !== ".css") continue;
    if (!pat.css && ext === ".css") continue;
    // line-by-line so context stays local
    for (let i = 0; i < lines.length; i++) {
      if (isComment[i]) continue;
      const L = lines[i];
      pat.re.lastIndex = 0;
      let m;
      while ((m = pat.re.exec(L)) !== null) {
        const rawTok = m[1];
        const weight = NAMED[rawTok?.toLowerCase()] ?? parseInt(rawTok, 10);
        if (!Number.isFinite(weight)) continue;
        const ctx = pat.css ? cssContext(lines, i, isComment) : lineContext(lines, i, isComment);
        for (const famKey of CONTEXT_FAMILIES[ctx]) record(famKey, weight, rel, i + 1, ctx, L.trim().slice(0, 90));
        sites.push({ weight, ctx, file: rel, line: i + 1, raw: L.trim().slice(0, 70) });
      }
    }
  }
}

/* ---------- declared weights (next/font in [locale]/layout.tsx) ---------- */
const VAR_TO_KEY = {
  "--font-arabic-serif": "TAJAWAL",
  "--font-arabic": "PLEX_AR",
  "--font-latin": "PLEX_EN",
  "--font-mono-latin": "JBM",
};
const declRe = /const\s+(\w+)\s*=\s*(\w+)\(\{([\s\S]*?)\}\);/g;
const declared = {};
let layoutSrc = "";
try {
  layoutSrc = readFileSync(join(ROOT, "src/app/[locale]/layout.tsx"), "utf8");
  let d;
  while ((d = declRe.exec(layoutSrc)) !== null) {
    const body = d[3];
    const varMatch = body.match(/variable:\s*"([^"]+)"/);
    const wMatch = body.match(/weight:\s*\[([^\]]*)\]/);
    const sMatch = body.match(/subsets:\s*\[([^\]]*)\]/);
    if (!varMatch || !VAR_TO_KEY[varMatch[1]]) continue;
    const key = VAR_TO_KEY[varMatch[1]];
    declared[key] = {
      fn: d[2],
      weights: wMatch ? wMatch[1].match(/\d{3}/g)?.map(Number) ?? [] : [],
      subsets: sMatch ? sMatch[1].match(/"[^"]+"/g)?.map((s) => s.slice(1, -1)) ?? [] : [],
      preloadExplicit: /preload\s*:/.test(body),
    };
  }
} catch {
  /* layout missing — report declared-less census */
}

/* ---------- report ---------- */
const pad = (s, n) => String(s).padEnd(n);
console.log("════════════════════════════════════════════════════════════════════");
console.log(" FONT WEIGHT CENSUS — src/**/*.{ts,tsx,css}");
console.log("════════════════════════════════════════════════════════════════════");
console.log(` files scanned: ${files.length} · render sites found: ${sites.length}\n`);

console.log("── DECLARED (next/font, src/app/[locale]/layout.tsx) ──────────────");
for (const [k, v] of Object.entries(declared)) {
  console.log(` ${pad(FAMILIES[k].label, 24)} weights=[${v.weights.join(", ")}] subsets=[${v.subsets.join(",")}] preload=${v.preloadExplicit ? "explicit" : "default(true)"}`);
}
console.log("");

console.log("── PER-FAMILY × PER-WEIGHT USAGE TABLE ─────────────────────────────");
console.log(` ${pad("family", 24)} ${pad("wght", 5)} ${pad("sites", 6)} ${pad("sans", 6)} ${pad("serif", 6)} ${pad("mono", 6)} ${pad("svg-lbl", 8)} verdict`);
let dropCandidates = [];
for (const key of Object.keys(FAMILIES)) {
  const famWeights = [...new Set([...(declared[key]?.weights ?? []), ...Object.keys(usage[key]).map(Number)])].sort((a, b) => a - b);
  for (const w of famWeights) {
    const perCtx = { sans: 0, serif: 0, mono: 0, "svg-lbl": 0 };
    for (const s of usage[key][w] ?? []) perCtx[s.ctx]++;
    const total = Object.values(perCtx).reduce((a, b) => a + b, 0);
    const isDeclared = declared[key]?.weights.includes(w) ?? false;
    const verdict = !isDeclared ? "not declared" : total === 0 ? "DROP (zero usage)" : "KEEP";
    if (verdict.startsWith("DROP")) dropCandidates.push(`${FAMILIES[key].label} ${w}`);
    console.log(` ${pad(FAMILIES[key].label, 24)} ${pad(w, 5)} ${pad(total, 6)} ${pad(perCtx.sans, 6)} ${pad(perCtx.serif, 6)} ${pad(perCtx.mono, 6)} ${pad(perCtx["svg-lbl"], 8)} ${verdict}`);
  }
}
console.log("");

/* evidence dump: every site behind a KEEP verdict that rests on ≤4 sites,
   plus the sites of any weight neighbouring a DROP — auditable trail */
console.log("── EVIDENCE — low-count / implicit sites (auditable trail) ─────────");
for (const key of Object.keys(FAMILIES)) {
  for (const w of Object.keys(usage[key]).map(Number).sort((a, b) => a - b)) {
    const list = usage[key][w] ?? [];
    if (list.length === 0 || list.length > 6) continue;
    for (const s of list.slice(0, 6)) {
      console.log(` ${pad(FAMILIES[key].label, 22)} w=${pad(w, 3)} ${pad(s.ctx, 8)} ${s.file}:${s.line}  ${s.raw}`);
    }
  }
}
console.log("");

console.log("── CSS VARIABLE REFERENCES (stack evidence) ────────────────────────");
for (const [k, v] of Object.entries(FAMILIES)) {
  let refs = 0;
  for (const file of files) {
    if (readFileSync(file, "utf8").includes(v.cssVar)) refs++;
  }
  console.log(` ${pad(v.cssVar, 22)} → ${pad(v.label, 24)} referenced in ${refs} files`);
}
console.log("");

console.log("── PRELOAD MODEL (declared weights × subsets per family) ───────────");
/* W2-P2.1-A preload plan: Tajawal + Plex Arabic stay preloaded (AR first
   paint); IBM Plex Sans (EN prose) + JetBrains Mono (code islands) are
   never first-paint in AR mode → preload:false. */
const PRELOAD_PLAN = { TAJAWAL: true, PLEX_AR: true, PLEX_EN: false, JBM: false };
let before = 0, afterDrops = 0, afterPlan = 0;
for (const [k, v] of Object.entries(declared)) {
  const kept = v.weights.filter((w) => (usage[k][w]?.length ?? 0) > 0);
  const perWeight = v.subsets.length;
  const beforeFam = v.weights.length * perWeight;
  const afterFam = kept.length * perWeight;
  const planFam = PRELOAD_PLAN[k] ? afterFam : 0;
  before += beforeFam;
  afterDrops += afterFam;
  afterPlan += planFam;
  console.log(` ${pad(v.fn, 22)} preload→${PRELOAD_PLAN[k] ? "true" : "false"} · before=${beforeFam} files · after-drops=${afterFam} files (kept [${kept.join(", ")}]) · after-plan=${planFam}`);
}
console.log(` ${pad("(model)", 22)} per-weight×subset files: before=${before} · after-drops=${afterDrops} · after-plan=${afterPlan}`);
console.log(`        (variable families share one file across weights — real HTML
         baseline measured on the previous prod build: 18 preloads / 337.2 KB;
         see worklog W2-P2.1-A for the measured cross-reference.)`);
console.log("");
console.log(dropCandidates.length
  ? `── DROP VERDICTS ──\n · ${dropCandidates.join("\n · ")}\n`
  : "── DROP VERDICTS ── none (every declared weight has ≥1 render site)\n");
