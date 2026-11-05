/* D13 rb-vision + rb-safety (w8b, Director 16:58 queue) — the verification
   closure frames per concept:
     - guided 1440×900 AR+EN × s1..s5 at rest (the D13 §5 stage),
     - guided 390×844 AR × s1..s5 (DPR 2 — the phone composition),
     - the ambient loop strip: 8 frames evenly spaced in ONE 12 s SMIL cycle
       (pauseAnimations + setCurrentTime — no wall-clock capture), AR @1440.
   Consent seeded BEFORE paint (the 892d0a87 lesson), fonts capped at 6 s
   (fallback-is-the-truth), guided rest = 3.5 s settle (one-shot entrances end
   in quiescence). Every PNG is md5'd from the bytes ON DISK (re-read after
   write). A DOM probe dumps the served stage <text> inventory per frame into
   frames-report.json so the VIEWED can quote the served strings literally —
   including the AR Latin sweep (the D17 proof: no Latin gloss rides the AR
   stage; whitelist untouched).
   Env: DW_CONCEPTS (csv, default "rb-vision,rb-safety"), DW_OUT
   (default docs/evidence/D/D13/w8b), DW_SKIP_SERVER=1 to attach to DW_BASE.
   The standalone server is spawned in-process (tests/ci harness) and stopped
   at exit — no detached background process survives this sandbox. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer } from "../tests/ci/standalone-server.mjs";

const CONCEPTS = (process.env.DW_CONCEPTS ?? "rb-vision,rb-safety").split(",").map((s) => s.trim()).filter(Boolean);
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/D13/w8b");
const STEPS = [1, 2, 3, 4, 5];
const LOOP_SVG = 'svg[viewBox="0 0 480 270"]';
const LOOP_DUR = 12;

const TERMS = {
  version: "beta-1",
  hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
  acceptedAt: "2026-10-30T00:00:00.000Z",
};
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await chromium.launch({
  executablePath: process.env.DW_CHROME ?? undefined,
});
const ctxDesk = await browser.newContext({
  viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1,
  isMobile: false, hasTouch: false, serviceWorkers: "block",
});
const ctxPhone = await browser.newContext({
  viewport: { width: 390, height: 844 }, deviceScaleFactor: 2,
  isMobile: true, hasTouch: true, serviceWorkers: "block",
});
await ctxDesk.addInitScript(SEED);
await ctxPhone.addInitScript(SEED);

let server = null, BASE = process.env.DW_BASE ?? "";
if (!process.env.DW_SKIP_SERVER) {
  server = await ensureStandaloneServer();
  BASE = server.base;
  if (!server.up) { console.error("✗ standalone server did not come up"); process.exit(1); }
}
console.log(`base ${BASE}`);

const fontsSettled = (page) => page.evaluate(() => Promise.race([
  document.fonts ? document.fonts.ready.then(() => "loaded") : Promise.resolve("none"),
  new Promise((r) => setTimeout(() => r("capped"), 6000)),
])).catch(() => "err");

/* guided: stage text inventory (quotes into the report; AR latin sweep) */
async function shootGuided(ctx, lang, vw, concept, step) {
  const page = await ctx.newPage();
  const url = `${BASE}/${lang}/robotics/${concept}?step=${step}`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
  const fonts = await fontsSettled(page);
  await page.waitForTimeout(3500); /* rest */
  const probe = await page.evaluate(() => {
    const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame")
      ?? document.querySelector(".dw-stage-frame");
    const svg = frame ? frame.querySelector("svg") : document.querySelector("svg");
    const texts = [];
    if (svg) for (const t of svg.querySelectorAll("text")) {
      const s = (t.textContent || "").replace(/\s+/g, " ").trim();
      if (s) texts.push(s.slice(0, 60));
    }
    const brief = [...document.querySelectorAll("article.concept-seo p")]
      .map((el) => (el.textContent || "").replace(/\s+/g, " ").trim())
      .filter(Boolean).slice(0, 12);
    return { stage: !!svg, texts: texts.slice(0, 80), brief };
  }).catch(() => ({ stage: false, texts: [], brief: [], err: "probe failed" }));
  const name = `d13-${concept}-s${step}-${lang}-${vw}.png`;
  const f = resolve(OUT, name);
  await page.screenshot({ path: f });
  await page.close();
  return { name, url, fonts, probe };
}

/* loop strip: seek the SMIL clock, 8 frames in one cycle */
async function shootLoop(ctx, concept) {
  const page = await ctx.newPage();
  const url = `${BASE}/ar/robotics/${concept}?mode=loop`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector(LOOP_SVG, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
  await page.waitForTimeout(1200);
  const fonts = await fontsSettled(page);
  const svg = page.locator(LOOP_SVG).first();
  const box = await svg.boundingBox().catch(() => null);
  const texts = await page.evaluate(`
    (() => { const el = document.querySelector('${LOOP_SVG}'); if (!el) return [];
      return [...el.querySelectorAll("text")].map((t) => (t.textContent || "").replace(/\\s+/g, " ").trim()).filter(Boolean).slice(0, 60); })()
  `).catch(() => []);
  const frames = [];
  for (let i = 0; i < 8; i++) {
    const t = (i * LOOP_DUR) / 8 + 0.35;
    await page.evaluate(({ tt, sel }) => {
      const el = document.querySelector(sel);
      el.pauseAnimations?.();
      el.setCurrentTime?.(tt);
    }, { tt: t, sel: LOOP_SVG });
    await page.waitForTimeout(140);
    const name = `d13-${concept}-loop-${i}-ar-1440.png`;
    const f = resolve(OUT, name);
    await svg.screenshot({ path: f }).catch(() => { throw new Error(`loop shot ${i} failed`); });
    frames.push({ name, t: Number(t.toFixed(2)) });
  }
  await page.close();
  return { url, fonts, box: box ? { w: Number(box.width.toFixed(1)), h: Number(box.height.toFixed(1)) } : null, texts, frames };
}

mkdirSync(OUT, { recursive: true });
const report = { generatedAt: new Date().toISOString(), base: BASE, concepts: {} };
const LATIN = /[A-Za-z]/;
const md5 = [];
let failed = 0;

for (const concept of CONCEPTS) {
  const entry = { guided: [], loop: null };
  for (const lang of ["ar", "en"]) {
    for (const step of STEPS) {
      try {
        const r = await shootGuided(ctxDesk, lang, 1440, concept, step);
        entry.guided.push({ vw: 1440, lang, step, ...r });
        const latin = r.probe.texts.filter((s) => LATIN.test(s));
        if (lang === "ar" && latin.length) entry.arLatin1440 ??= [];
        if (lang === "ar") entry.arLatin1440 = (entry.arLatin1440 ?? []).concat(latin);
      } catch (e) { failed++; entry.guided.push({ vw: 1440, lang, step, error: String(e).slice(0, 120) }); }
      console.log(`  ${concept} s${step} ${lang}@1440 done`);
    }
  }
  for (const step of STEPS) {
    try {
      const r = await shootGuided(ctxPhone, "ar", 390, concept, step);
      entry.guided.push({ vw: 390, lang: "ar", step, ...r });
      const latin = r.probe.texts.filter((s) => LATIN.test(s));
      entry.arLatin390 = (entry.arLatin390 ?? []).concat(latin);
    } catch (e) { failed++; entry.guided.push({ vw: 390, lang: "ar", step, error: String(e).slice(0, 120) }); }
    console.log(`  ${concept} s${step} ar@390 done`);
  }
  try { entry.loop = await shootLoop(ctxDesk, concept); console.log(`  ${concept} loop strip done`); }
  catch (e) { failed++; entry.loop = { error: String(e).slice(0, 200) }; }
  entry.arLatin1440 = [...new Set(entry.arLatin1440 ?? [])];
  entry.arLatin390 = [...new Set(entry.arLatin390 ?? [])];
  report.concepts[concept] = entry;
}

writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify(report, null, 1));
for (const c of Object.values(report.concepts)) {
  for (const g of c.guided) if (g.name) md5.push(g.name);
  if (c.loop) for (const f of c.loop.frames ?? []) md5.push(f.name);
}
const lines = md5.map((name) => {
  const buf = readFileSync(resolve(OUT, name));
  return `${createHash("md5").update(buf).digest("hex")}  ${name}`;
});
writeFileSync(resolve(OUT, "MD5SUMS.txt"), lines.join("\n") + "\n");
console.log(`frames ${md5.length}, failed ${failed}, report + MD5SUMS written`);
await server?.stop?.().catch(() => {});
await browser.close();
process.exit(failed > 0 ? 1 : 0);
