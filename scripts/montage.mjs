#!/usr/bin/env node

/* ============================================================
   S110/S112/S113 — The ONE montage engine.

   Composes reviewable contact sheets from frame directories.
   Used by capture review (first-capture contact sheets), by
   regression evidence (drift walls) and by --base --head review
   (before|after pairs). Capture and regress import the SAME
   engine — divergence in evidence tooling is how evidence stops
   being trusted.

   Implementation: writes a temporary HTML grid (file:// images)
   and screenshots it through the PINNED renderer (render-env.mjs)
   — no new image dependencies, deterministic layout.

   Modes:
     montage.mjs --dir <frames-dir> --out <sheet-dir> [--module=…]
         one sheet per concept: all frames as labeled thumbnails
     montage.mjs --base <dir> --head <dir> --out <sheet-dir> [--module=…]
         one sheet per concept: base|head pairs per frame

   Sheets land in tests/visual/sheets/ by default; each PNG is a
   review artifact, never a golden.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`));
const val = (name, dflt) => (flag(name) ? flag(name).split("=").slice(1).join("=") : dflt);
const OUT = path.resolve(__dirname, "..", val("out", "tests/visual/sheets"));
const MODULE = flag("module") ? val("module") : null;
/* S112 triptych mode: golden | current | diff per drifted frame */
const TRIPTYCH = argv.includes("--triptych");
const DIFFS_DIR = flag("diffs") ? path.resolve(__dirname, "..", val("diffs")) : null;
const FRAMES = flag("frames") ? val("frames").split(",") : null;

const { loadManifest, selectConcepts, buildFrames } = await import("./visual-matrix.mjs");
const MANIFEST = loadManifest();

let BASE = flag("base") ? path.resolve(__dirname, "..", val("base")) : null;
let HEAD = flag("head") ? path.resolve(__dirname, "..", val("head")) : null;
if (!BASE && !HEAD) BASE = path.resolve(__dirname, "..", val("dir", "tests/visual/goldens"));
if (!BASE && !HEAD) {
  console.error("✗ nothing to montage — pass --dir <dir> or --base <dir> --head <dir>");
  process.exit(2);
}
const PAIRED = BASE && HEAD;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const fileUrl = (p) => "file://" + p;

/* S112: one triptych sheet per concept — golden | current | heatmap,
   per-frame indices kept (a 50 MB scroll is a wall nobody reads) */
function triptychHtml(concept, names) {
  const rows = [];
  for (const name of names) {
    const g = path.join(BASE, name + ".png");
    const h = path.join(HEAD, name + ".png");
    const d = DIFFS_DIR ? path.join(DIFFS_DIR, name + ".png") : null;
    if (!fs.existsSync(g) || !fs.existsSync(h)) continue;
    rows.push(`<div class="cell"><div class="pair tri">
      <figure><img src="${fileUrl(g)}"/><figcaption>golden</figcaption></figure>
      <figure><img src="${fileUrl(h)}"/><figcaption>current</figcaption></figure>
      <figure><img src="${d && fs.existsSync(d) ? fileUrl(d) : ""}"/><figcaption>diff${d && fs.existsSync(d) ? "" : " (n/a)"}</figcaption></figure>
    </div><div class="lbl">${esc(name.split("/").slice(1).join(" · "))}</div></div>`);
  }
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    body { margin: 0; background: #fff; font: 11px/1.3 monospace; color: #000; }
    h1 { font: bold 14px monospace; margin: 6px 10px; }
    .grid { display: grid; grid-template-columns: 1fr; gap: 10px; padding: 0 10px 10px; max-width: 1200px; }
    .cell { break-inside: avoid; }
    img { width: 100%; display: block; border: 1px solid #999; background: #eee; }
    figure { margin: 0; }
    .pair.tri { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 4px; }
    .lbl { padding: 1px 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; }
    figcaption { text-align: center; color: #555; }
  </style></head><body>
  <h1>${esc(concept)} · drift triptychs (golden | current | diff)</h1>
  <div class="grid">${rows.join("\n")}</div>
  </body></html>`;
}

/* ---------- build the HTML for one concept ---------- */
function conceptHtml(concept, names) {
  if (TRIPTYCH) return triptychHtml(concept, names);
  const cells = [];
  names.forEach((name, i) => {
    const b = BASE && fs.existsSync(path.join(BASE, name + ".png")) ? path.join(BASE, name + ".png") : null;
    const h = HEAD && fs.existsSync(path.join(HEAD, name + ".png")) ? path.join(HEAD, name + ".png") : null;
    if (!b && !h) return;
    /* S113: per-frame INDEX in every label — a reviewer cites "sheet 12, frame 3",
       not a 60-character path; the index maps 1:1 to the regress report rows */
    const idx = `<span class="idx">${String(i + 1).padStart(2, "0")}</span>`;
    const imgs = PAIRED
      ? `<div class="pair"><figure><img src="${fileUrl(b ?? h)}"/><figcaption>base${b ? "" : " (absent)"}</figcaption></figure><figure><img src="${fileUrl(h ?? b)}"/><figcaption>head${h ? "" : " (absent)"}</figcaption></figure></div>`
      : `<figure><img src="${fileUrl(b ?? h)}"/></figure>`;
    cells.push(`<div class="cell">${imgs}<div class="lbl">${idx} ${esc(name.split("/").slice(1).join(" · "))}</div></div>`);
  });
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    body { margin: 0; background: #fff; font: 11px/1.3 monospace; color: #000; }
    h1 { font: bold 14px monospace; margin: 6px 10px; }
    .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; padding: 0 10px 10px; }
    .cell { break-inside: avoid; }
    img { width: 100%; display: block; border: 1px solid #999; background: #eee; }
    figure { margin: 0; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; }
    .lbl { padding: 1px 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: ltr; }
    .idx { font-weight: bold; color: #fff; background: #333; padding: 0 3px; margin-right: 2px; }
    figcaption { text-align: center; color: #555; }
  </style></head><body>
  <h1>${esc(concept)}${MODULE ? " · " + esc(MODULE) : ""}${PAIRED ? " · base vs head" : " · contact sheet"}</h1>
  <div class="grid">${cells.join("\n")}</div>
  </body></html>`;
}

fs.mkdirSync(OUT, { recursive: true });
const tmpHtml = path.join(OUT, "_montage_tmp.html");

/* frame universe (names only; presence checked per directory) */
let CONCEPTS;
let byConcept;
if (TRIPTYCH) {
  byConcept = new Map();
  for (const f of FRAMES ?? []) {
    const concept = f.split("/")[0];
    const list = byConcept.get(concept) ?? [];
    list.push(f);
    byConcept.set(concept, list);
  }
  CONCEPTS = [...byConcept.keys()];
  BASE = path.resolve(BASE ?? "");
} else {
  const sel = flag("module") || flag("only") || flag("concepts") ? selectConcepts(MANIFEST) : { MODULE: null, EXPLICIT: null, CONCEPTS: MANIFEST.concepts.map((c) => c.id) };
  CONCEPTS = sel.CONCEPTS;
  const { frames } = buildFrames(MANIFEST, CONCEPTS);
  byConcept = new Map();
  for (const f of frames) {
    const list = byConcept.get(f.concept) ?? [];
    list.push(f.name);
    byConcept.set(f.concept, list);
  }
}

/* ---------- render every sheet through the pinned renderer ---------- */
const browser = await chromium.launch((await import("./render-env.mjs")).launchOptions());
const ctx = await browser.newContext({ viewport: { width: 1500, height: 1200 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

let done = 0, empty = 0;
for (const concept of CONCEPTS) {
  const names = byConcept.get(concept) ?? [];
  const html = conceptHtml(concept, names);
  if (!html.includes("<img")) {
    empty++;
    console.log(`  ⚠ ${concept}: no frames present in the given directory(ies) — no sheet`);
    continue;
  }
  fs.writeFileSync(tmpHtml, html);
  await page.goto(fileUrl(tmpHtml), { waitUntil: "networkidle", timeout: 60000 });
  const outPath = path.join(OUT, (TRIPTYCH ? "triptych-" : MODULE ? MODULE + "-" : "") + concept + ".png");
  await page.screenshot({ path: outPath, fullPage: true, type: "png" });
  done++;
  process.stdout.write(`  sheets ${done}/${CONCEPTS.length}\r`);
}
fs.rmSync(tmpHtml, { force: true });
await ctx.close();
await browser.close();

console.log(`\n✓ ${done} sheet(s) → ${path.relative(process.cwd(), OUT)}${empty ? ` (${empty} concepts had no frames)` : ""}`);
