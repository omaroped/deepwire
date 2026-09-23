/*
 * Q2.1 — review:sheet — the human/Inspector review surface for visual changes.
 *
 *   bun scripts/review-sheet.mjs <conceptId|all> [--lang ar,en] [--vp 390,1440] [--out DIR]
 *
 * For every concept it captures the guided stage at each step × language ×
 * viewport, composes one contact-sheet PNG per concept (rendered by the
 * browser itself from a generated grid page — no pixel plumbing), and writes
 * an HTML index linking every sheet.
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve, basename } from "node:path";
import { MODULES, moduleOfConcept } from "../src/content/modules.ts";
import { CONTENT_CONCEPT_IDS } from "../src/content/index.ts";

/* ---------- args ---------- */
const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("--")) ?? "all";
const flag = (name, dflt) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.split("=")[1].split(",") : dflt;
};
const LANGS = flag("lang", ["ar", "en"]);
const VPS = flag("vp", ["390", "1440"]).map(Number);
/* Q3.8 — --mode=loop captures the ambient loop stage (one frame per
   lang × viewport — loops have no steps) for review evidence. */
const MODE = flag("mode", ["guided"])[0];
const OUT = resolve(process.env.DW_SHEET_OUT ?? "docs/evidence/sheets");
const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const CONCEPTS = target === "all" ? CONTENT_CONCEPT_IDS : [target];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

for (const conceptId of CONCEPTS) {
  const mod = moduleOfConcept(conceptId);
  if (!mod) {
    console.error(`skip ${conceptId}: no module`);
    continue;
  }
  const cells = []; // {lang, vp, step, file}

  /* ---------- capture ---------- */
  for (const vp of VPS) {
    const isPhone = vp <= 500;
    for (const lang of LANGS) {
      const ctx = await browser.newContext({
        viewport: { width: vp, height: isPhone ? 844 : 900 },
        hasTouch: isPhone,
        isMobile: isPhone,
      });
      const page = await ctx.newPage();
      if (lang === "en") {
        await page.addInitScript(() => {
          localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
        });
      }
      const steps = MODE === "loop" ? [1] : [1, 2, 3, 4, 5];
      for (const step of steps) {
        const file = `${conceptId}-${lang}-${vp}-${MODE === "loop" ? "loop" : `s${step}`}.png`;
        const url =
          MODE === "loop"
            ? `${BASE}/?m=${mod.id}&c=${conceptId}&mode=loop`
            : `${BASE}/?m=${mod.id}&c=${conceptId}&mode=guided&step=${step}`;
        await page.goto(url, {
          waitUntil: "networkidle",
          timeout: 60_000,
        });
        await page.waitForTimeout(2200);
        await page.screenshot({ path: resolve(OUT, file) });
        cells.push({ lang, vp, step, file });
      }
      await ctx.close();
    }
  }

  /* ---------- compose the grid (browser renders it; no pixel code) ---------- */
  const CELL_W = 420;
  const byStep = {};
  for (const c of cells) (byStep[c.step] ??= []).push(c);
  const rows = Object.keys(byStep).sort((a, b) => a - b);
  const cell = (c) => {
    const h = Math.round((CELL_W * (c.vp <= 500 ? 844 : 900)) / c.vp);
    const stepTag = MODE === "loop" ? "loop frame" : `step ${c.step}`;
    return `<td class="cell"><div class="tag">${c.lang.toUpperCase()} · ${c.vp}px · ${stepTag}</div><img src="${c.file}" width="${CELL_W}" height="${h}"></td>`;
  };
  const grid = rows
    .map(
      (s) =>
        `<tr><td class="rowhead">step<br>${s}</td>${byStep[s]
          .sort((a, b) => a.vp - b.vp || a.lang.localeCompare(b.lang))
          .map(cell)
          .join("")}</tr>`
    )
    .join("");

  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:8px;font:12px monospace;background:#fff}
    table{border-collapse:collapse}
    td{border:1px solid #ccc;padding:2px;vertical-align:top}
    .rowhead{font-weight:bold;text-align:center;background:#f4f4f4}
    .tag{padding:2px 0;color:#555}
    img{display:block}
  </style><h2>${conceptId} — ${mod.id}</h2>
  <table><tr><td></td>${LANGS.map((l) => VPS.map((v) => `<td>${l.toUpperCase()} ${v}px</td>`).join("")).join("")}</tr>${grid}</table>`;

  const gridPage = resolve(OUT, `__grid-${conceptId}.html`);
  writeFileSync(gridPage, html);

  const compose = await browser.newPage({ viewport: { width: 60 + (CELL_W + 6) * LANGS.length * VPS.length, height: 400 } });
  await compose.goto(`file://${gridPage}`);
  await compose.waitForTimeout(700);
  const sheetFile = `sheet-${conceptId}.png`;
  await compose.screenshot({ path: resolve(OUT, sheetFile), fullPage: true });
  await compose.close();
  rmSync(gridPage);

  console.log(`sheet: ${sheetFile} (${cells.length} cells)`);
}

/* ---------- HTML index ---------- */
const sheets = CONCEPTS.map((c) => `sheet-${c}.png`).filter(Boolean);
const index = `<!doctype html><meta charset="utf-8"><title>DeepWire review sheets</title>
<style>body{font:14px monospace;margin:24px}li{margin:4px 0}a{color:#0a66c2}</style>
<h1>DeepWire — review sheets (${new Date().toISOString()})</h1><ul>
${sheets.map((f) => `<li><a href="${f}">${basename(f, ".png")}</a></li>`).join("")}
</ul>`;
writeFileSync(resolve(OUT, "index.html"), index);
console.log(`index: ${resolve(OUT, "index.html")} (${sheets.length} sheets)`);

await browser.close();
