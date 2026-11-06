/* FL65-RBFIT rb-ros phone-fit closure frames (w0b, the born-RED 50a8efdd fix):
   the GREEN band composition — guided 390×844 + 360×740, AR+EN, s1..s5,
   DPR 2, at rest. Consent seeded BEFORE paint (the 892d0a87 lesson), fonts
   capped 6 s (fallback-is-the-truth), rest 3.5 s (one-shot entrances end in
   quiescence). Every PNG is md5'd from the bytes ON DISK (re-read after
   write). A DOM probe dumps per-frame the stage frame/svg boxes + the svg
   text inventory into frames-report.json so the VIEWED quotes the served
   strings and the measured fit literally.
   Env: DW_OUT (default docs/evidence/D/FL65-RBFIT), DW_SKIP_SERVER=1 +
   DW_BASE to attach. The standalone server is spawned in-process and
   stopped at exit — no detached background process survives. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer } from "../tests/ci/standalone-server.mjs";

const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/FL65-RBFIT");
const FRAMES = resolve(OUT, "frames");
mkdirSync(FRAMES, { recursive: true });
const VWS = [[390, 844], [360, 740]];
const LANGS = ["ar", "en"];
const STEPS = [1, 2, 3, 4, 5];
/* fix-round slice knobs (driver-only; unset = the full 20-frame matrix):
   DW_VWS=390,360 DW_LOCS=ar,en DW_STEPS=3 */
const pick = (env, all) => { const v = (process.env[env] ?? "").split(",").map((s) => s.trim()).filter(Boolean); return v.length ? all.filter((x) => v.includes(String(Array.isArray(x) ? x[0] : x))) : all; };
const VWS_F = pick("DW_VWS", VWS);
const LANGS_F = pick("DW_LOCS", LANGS);
const STEPS_F = pick("DW_STEPS", STEPS);

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const browser = await chromium.launch({ executablePath: process.env.DW_CHROME ?? undefined });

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

const PROBE = () => {
  const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame") ?? document.querySelector(".dw-stage-frame");
  const svg = frame?.querySelector("svg");
  const fr = frame?.getBoundingClientRect();
  const sr = svg?.getBoundingClientRect();
  const texts = [];
  if (svg) for (const t of svg.querySelectorAll("text")) {
    const s = (t.textContent || "").replace(/\s+/g, " ").trim();
    if (s) texts.push(s.slice(0, 70));
  }
  const panel = document.querySelector(".dw-narr-card .dw-scene-cap");
  return {
    frame: fr ? { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), ch: frame.clientHeight, sh: frame.scrollHeight } : null,
    svg: sr ? { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), h: +sr.height.toFixed(1), w: +sr.width.toFixed(1) } : null,
    clipPx: frame ? +(frame.scrollHeight - frame.clientHeight).toFixed(1) : null,
    panelDocked: !!panel,
    panelTexts: panel ? [...panel.querySelectorAll("h3,span,p,button")].map((e) => (e.textContent || "").replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, 14) : [],
    texts,
  };
};

const report = [];
for (const [w, h] of VWS_F) {
  for (const lang of LANGS_F) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    for (const step of STEPS_F) {
      const name = `rbros-fit-${w}-${lang}-s${step}.png`;
      await page.goto(`${BASE}/${lang}/robotics/rb-ros?step=${step}`, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForSelector("svg", { timeout: 20000 }).catch(() => {});
      const fonts = await fontsSettled(page);
      await page.waitForTimeout(3500);
      const probe = await page.evaluate(PROBE);
      await page.screenshot({ path: resolve(FRAMES, name), fullPage: false });
      const md5 = createHash("md5").update(readFileSync(resolve(FRAMES, name))).digest("hex");
      report.push({ name, lang, w, h, step, fonts, md5, probe });
      console.log(`shot ${name} md5 ${md5.slice(0, 12)} clip ${probe.clipPx} svg ${probe.svg?.t}..${probe.svg?.b}`);
    }
    await ctx.close();
  }
}
writeFileSync(resolve(OUT, "frames-report-ros.json"), JSON.stringify(report, null, 1) + "\n");
console.log(`report → ${resolve(OUT, "frames-report-ros.json")} (${report.length} frames)`);
if (server) await server.stop();
await browser.close();
