/*
 * PY-D15A-PANEL — D15 package d15a: py-variables, py-types, py-operators,
 * py-conditions, py-loops show, at EVERY guided step, the code panel with
 * ONE highlighted line matching the step AND the variables table with
 * the step's real values — desktop 1440 and phone 390, AR and EN.
 *
 *   Run: bun tests/ci/py-d15a-panel.test.mjs   (browser law; env-skip without chromium)
 *   Env: D15A_BASE=http://127.0.0.1:3111  serve from a running dev server
 *        (default: the repo standalone build harness)
 *        D15A_ONLY=py-loops,...  narrow a local run; D15A_SHOTS=dir  save every state's frame (2x DPR)
 *
 * The oracle is the D15 census (py-code-line.test.mjs CENSUS rows for these
 * five concepts, read from its source so there is ONE truth), and the DOM
 * contract + settled-state extractor are the same. Laws of its own:
 *   · exactly ONE highlight bar per state (not zero, not two);
 *   · the highlighted line's code text is the census line (matches the step);
 *   · the variables table is present (non-null census) with exact rows.
 */
import { readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ok } from "./assert.mjs";
import { ensureStandaloneServer, launchChromium } from "./standalone-server.mjs";
import { getContentRecord } from "../../src/content/index.ts";

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, "py-code-line.test.mjs"), "utf8");
const grab = (from, to) => {
  const a = src.indexOf(from);
  const b = src.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error(`census source marker missing: ${from}`);
  return src.slice(a, b);
};
const ALL = new Function(`${grab("const CENSUS = {", "\nconst VIEWPORTS")}; return CENSUS;`)();
const extractInPage = new Function(`${grab("const extractInPage = () => {", "\n/* ---------- main")} return extractInPage;`)();

const PKG = ["py-variables", "py-types", "py-operators", "py-conditions", "py-loops"];
const only = (process.env.D15A_ONLY || "").split(",").map((s) => s.trim()).filter(Boolean);
const CONCEPTS = only.length ? only : PKG;
const VIEWPORTS = [{ w: 1440, h: 900, mobile: false }, { w: 390, h: 844, mobile: true }];
const LOCALES = ["ar", "en"];
const STEPS = 5;
const shots = process.env.D15A_SHOTS || "";
if (shots) mkdirSync(shots, { recursive: true });

const DUR = {};
for (const c of CONCEPTS) {
  const rec = getContentRecord(c);
  DUR[c] = { ar: rec.steps.ar.map((s) => s.duration), en: rec.steps.en.map((s) => s.duration) };
}

let server;
if (process.env.D15A_BASE) {
  const base = process.env.D15A_BASE;
  let up = false;
  try { up = (await fetch(`${base}/ar`, { signal: AbortSignal.timeout(120000) })).status === 200; } catch (e) { console.log(`✗ base unreachable: ${e}`); }
  server = { base, up, stop: async () => {} };
} else server = await ensureStandaloneServer();

const rows = [];
let browser = null, skipped = false;
try {
  browser = await launchChromium();
  if (!browser) { skipped = true; console.log("⊘ chromium unavailable — env-skipped"); }
  ok("the server is up", server.up || skipped);
  if (!server.up) skipped = true;
  if (!skipped) {
    for (const { w, h, mobile } of VIEWPORTS) for (const lang of LOCALES) for (const concept of CONCEPTS) {
      for (let s = 0; s < STEPS; s++) {
        const spec = ALL[concept][s];
        const pl = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] : v);
        const lineSpec = pl(spec.line), varsSpec = pl(spec.vars);
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile });
        const page = await ctx.newPage();
        const R = (check, detail) => rows.push({ concept, step: s + 1, w, lang, check, detail });
        try { await page.goto(`${server.base}/${lang}/python/${concept}?step=${s + 1}`, { waitUntil: "load", timeout: 120_000 }); }
        catch { R("load", "navigation timeout"); await ctx.close(); continue; }
        await page.waitForSelector('g[data-dw-code="true"], g[data-dw-vars="true"]', { timeout: 60_000 }).catch(() => {});
        await page.waitForTimeout(3800);
        const label = (i) => (lang === "ar" ? `الخطوة ${i + 1} من 5` : `Step ${i + 1} of 5`);
        const counter = () => page.evaluate(() => {
          const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
          return el ? Number(el.textContent.trim().split("/")[0]) : -1;
        });
        const seek = async (f) => {
          const fi = f * STEPS, i = Math.min(Math.floor(fi), STEPS - 1), local = Math.min(0.995, Math.max(0.005, fi - i));
          const btn = page.locator(`button[aria-label="${label(i)}"]`).first();
          const box = await btn.boundingBox().catch(() => null);
          if (!box) return;
          const dir = await page.evaluate(() => document.documentElement.dir);
          const raw = dir === "rtl" ? 1 - local : local;
          await btn.click({ position: { x: Math.max(2, Math.round(box.width * raw)), y: Math.round(box.height / 2) }, timeout: 5000 }).catch(() => {});
          await page.waitForTimeout(150);
        };
        const durs = DUR[concept][lang], total = durs.reduce((a, b) => a + b, 0), pre = durs.slice(0, s).reduce((a, b) => a + b, 0);
        await seek((pre + 0.99 * durs[s]) / total);
        if ((await counter()) !== s + 1) { await seek((pre + 0.965 * durs[s]) / total); if ((await counter()) !== s + 1) R("seek", "transport missed the step"); }
        await page.waitForTimeout(450);
        const judge = (m) => {
          const out = [];
          for (const f of spec.cap[lang]) if (!m.page.includes(f)) out.push(["cap", `caption fragment «${f}» missing`]);
          if (m.lines.length === 0) out.push(["bar", "no highlighted code line"]);
          else if (m.lines.length > 1) out.push(["bar", `${m.lines.length} highlighted lines [${m.lines.join(" ; ")}] — must be ONE`]);
          else if (m.lines[0] !== lineSpec) out.push(["line", `highlighted «${m.lines[0]}» ≠ step line «${lineSpec}»`]);
          if (varsSpec === null) { if (m.tables.length) out.push(["vars", "table on a step with no variable state"]); }
          else if (!m.tables.length) out.push(["vars", "no variables table"]);
          else if (JSON.stringify(m.tables) !== JSON.stringify(varsSpec)) out.push(["vars", `${JSON.stringify(m.tables)} ≠ ${JSON.stringify(varsSpec)}`]);
          return out;
        };
        const a = judge(await page.evaluate(extractInPage));
        await page.waitForTimeout(1200);
        const b = judge(await page.evaluate(extractInPage));
        const bk = new Set(b.map((x) => x.join("|")));
        for (const x of a) if (bk.has(x.join("|"))) R(x[0], x[1]);
        if (shots) await page.screenshot({ path: join(shots, `${concept}-s${s + 1}-${lang}-${w}.png`) }).catch(() => {});
        await ctx.close();
      }
    }
    const per = {};
    for (const r of rows) per[r.concept] = (per[r.concept] || 0) + 1;
    console.log(`D15a: ${rows.length} red rows`, JSON.stringify(per));
    for (const r of rows.slice(0, 100)) console.log(`   ✗ ${r.concept} s${r.step} ${r.lang}@${r.w} ${r.check}: ${r.detail}`);
  }
} finally {
  if (browser) await browser.close().catch(() => {});
  await server.stop();
}
ok(`D15a panel+vars at every step (1440+390, AR+EN, ${CONCEPTS.length} concepts)${skipped ? " (env-skip)" : ""}`, rows.length === 0);
process.exit(skipped || rows.length === 0 ? 0 : 1);
