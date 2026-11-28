/* D13-w3e rb-ros evidence shooter (ORDERS c58ed614 16:50, the D13 rb-ros
   re-close): AR+EN 1440 x s1..s5 (10) + AR 390x844 DPR2 x s1..s5 (5) on ONE
   standalone build of the tip, consent seeded BEFORE paint (the 892d0a87
   lesson), deep-linked ?step=N, full-viewport shots. A DOM probe dumps the
   consent attrs + the bounded .dw-stage-frame clip metrics + the stage svg
   texts per frame into frames-report.json so the VIEWED quotes the served
   state literally. Then the §6 loop strip: 8 frames at EVENLY spaced times
   (12 s / 8 = 1.5 s) of the ambient loop (?mode=loop, AR), the SMIL clock
   paused + sought (the test hook §6 asks for), montaged in one row with an
   Arabic caption under each frame -> rb-ros-loop-strip.png.
   Env: DW_OUT (default docs/evidence/D/D13/w3e/frames-ros).
   Output: rbros-<lang>-<vw>-s<n>.png + rb-ros-loop-strip.png + MD5SUMS.txt
   + frames-report.json. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer } from "../tests/ci/standalone-server.mjs";

const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/D13/w3e/frames-ros");
const COURSE = "robotics";
const CONCEPT = "rb-ros";
const SETTLE_MS = Number(process.env.DW_SETTLE ?? 2500);

mkdirSync(OUT, { recursive: true });

const TERMS = {
  version: "beta-1",
  hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
  acceptedAt: "2026-10-30T00:00:00.000Z",
};
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

const server = await ensureStandaloneServer();
if (!server.up) {
  console.log("✗ the standalone server never came up — aborting (no frames shot)");
  await server.stop();
  process.exit(1);
}
console.log(`server up at ${server.base}`);

const browser = await chromium.launch({ timeout: 30_000 });
const report = { generatedAt: new Date().toISOString(), base: server.base, concept: CONCEPT, settleMs: SETTLE_MS, frames: [], strip: null };
const md5 = [];
let failed = 0;

async function probe(page) {
  return page.evaluate(() => {
    const frame = document.querySelector(".concept-overlay-dialog .dw-stage-frame")
      ?? document.querySelector(".dw-stage-frame");
    const svg = frame ? frame.querySelector("svg") : document.querySelector("svg");
    const out = { texts: [], terms: null };
    if (svg) {
      for (const t of svg.querySelectorAll("text")) {
        const s = (t.textContent ?? "").trim();
        if (s) out.texts.push(s);
      }
    }
    if (frame) {
      const fr = frame.getBoundingClientRect();
      const sr = svg ? svg.getBoundingClientRect() : null;
      out.terms = {
        frame: { t: +fr.top.toFixed(1), b: +fr.bottom.toFixed(1), ch: frame.clientHeight, sh: frame.scrollHeight },
        clipPx: +(frame.scrollHeight - frame.clientHeight).toFixed(1),
        svg: sr ? { t: +sr.top.toFixed(1), b: +sr.bottom.toFixed(1), h: +sr.height.toFixed(1) } : null,
        svgOver: sr ? +(sr.bottom - fr.bottom).toFixed(1) : null,
      };
    }
    return out;
  }).catch(() => null);
}

async function shoot(ctx, lang, vw, steps, tag) {
  for (const step of steps) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${server.base}/${lang}/${COURSE}/${CONCEPT}?step=${step}`, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      await page.waitForSelector('[role="dialog"]', { timeout: 180000 });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(SETTLE_MS);
      const bar = await page.evaluate(() => ({
        seededTerms: document.documentElement.getAttribute("data-terms") ?? null,
        seededAccepted: document.documentElement.hasAttribute("data-terms-accepted"),
        barVisible: !!document.querySelector("[data-terms-bar]"),
      }));
      if (bar.barVisible) {
        console.log(`FAIL consent s${step} ${lang}-${vw}: ${JSON.stringify(bar)}`);
        failed++;
        report.frames.push({ lang, vw, step, error: `consent ${JSON.stringify(bar)}` });
        continue;
      }
      const texts = await probe(page);
      const name = `rbros-${lang}-${vw}-s${step}.png`;
      const buf = await page.screenshot({ path: resolve(OUT, name) });
      md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
      report.frames.push({ lang, vw, step, file: name, consent: bar, probe: texts });
      console.log(`OK ${name} (texts ${texts ? texts.texts.length : 0}, clipPx ${texts && texts.terms ? texts.terms.terms ?? texts.terms.clipPx : "?"})`);
    } catch (e) {
      failed++;
      report.frames.push({ lang, vw, step, error: String(e).slice(0, 300) });
      console.log(`FAIL s${step} ${lang}-${vw}: ${String(e).slice(0, 120)}`);
    } finally {
      await page.close().catch(() => {});
    }
  }
}

/* desktop 1440x900 DPR1 — AR+EN x s1..s5 */
const deskCtx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  serviceWorkers: "block",
});
await deskCtx.addInitScript(SEED);
await shoot(deskCtx, "ar", 1440, [1, 2, 3, 4, 5], "d");
await shoot(deskCtx, "en", 1440, [1, 2, 3, 4, 5], "d");
await deskCtx.close();

/* phone 390x844 DPR2 — AR x s1..s5 */
const phCtx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  serviceWorkers: "block",
});
await phCtx.addInitScript(SEED);
await shoot(phCtx, "ar", 390, [1, 2, 3, 4, 5], "p");
await phCtx.close();

/* ---------- the §6 loop strip: 8 even frames of the 12 s AR loop ---------- */
try {
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block" });
  await ctx2.addInitScript(SEED);
  const page = await ctx2.newPage();
  await page.goto(`${server.base}/ar/${COURSE}/${CONCEPT}?mode=loop`, { waitUntil: "domcontentloaded", timeout: 180000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1500);
  const svgLoc = page.locator("svg").filter({ has: page.locator("animateTransform, animate, animateMotion").first() }).first();
  await svgLoc.waitFor({ state: "visible", timeout: 30000 });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animateTransform, animate, animateMotion"));
    if (s && s.pauseAnimations) s.pauseAnimations();
  });
  const DUR = 12;
  const frames = [0, 1.5, 3, 4.5, 6, 7.5, 9, 10.5];
  const stripFrames = [];
  for (let i = 0; i < frames.length; i++) {
    await page.evaluate((t) => {
      const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animateTransform, animate, animateMotion"));
      if (s && s.setCurrentTime) s.setCurrentTime(t);
    }, frames[i]);
    await page.waitForTimeout(350);
    const texts = await page.evaluate(() => {
      const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animateTransform, animate, animateMotion"));
      return s ? [...s.querySelectorAll("text")].map((t) => (t.textContent ?? "").trim()).filter(Boolean) : [];
    });
    const f = `strip-f${i}.png`;
    await svgLoc.screenshot({ path: resolve(OUT, f) });
    stripFrames.push({ t: frames[i], file: f, texts });
    console.log(`strip frame ${i} @ ${frames[i]}s (texts ${texts.length})`);
  }
  /* montage: one row, Arabic caption under each frame (the served texts quoted in the caption) */
  const capFor = (fr) => {
    const bare = (s) => s.replace(/[\u200e\u200f\u2066-\u2069]/g, "");
    const nodes = fr.texts.filter((x) => /camera|planner|driver/.test(bare(x)));
    const hz = fr.texts.find((x) => /heretz|Hz|\u0647\u0631\u062a\u0632/.test(x)) ?? "";
    return `t=${fr.t}s — ${nodes.length} \u0639\u0642\u062f \u0639\u0644\u0649 \u0627\u0644\u062e\u0637${hz ? ` \u00b7 ${hz}` : ""}`;
  };
  const rows = stripFrames
    .map((fr) => `<figure><img src="${fr.file}"><figcaption>${capFor(fr)}</figcaption></figure>`)
    .join("");
  writeFileSync(resolve(OUT, "strip.html"),
    `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#fff;font-family:sans-serif}
main{display:flex;gap:2px}figure{margin:0}img{width:179px;display:block}
figcaption{font-size:9px;padding:2px;text-align:center;direction:rtl}</style>
<main>${rows}</main>`);
  const b2 = await browser.newContext({ viewport: { width: 1456, height: 220 } });
  const p2 = await b2.newPage();
  await p2.goto(`file://${resolve(OUT, "strip.html")}`);
  await p2.waitForTimeout(600);
  await p2.screenshot({ path: resolve(OUT, "rb-ros-loop-strip.png"), fullPage: true });
  const stripBuf = await (await import("node:fs/promises")).readFile(resolve(OUT, "rb-ros-loop-strip.png"));
  md5.push(`${createHash("md5").update(stripBuf).digest("hex")}  rb-ros-loop-strip.png`);
  await b2.close();
  for (const fr of stripFrames) unlinkSync(resolve(OUT, fr.file));
  unlinkSync(resolve(OUT, "strip.html"));
  report.strip = { period: DUR, frames: stripFrames, file: "rb-ros-loop-strip.png" };
} catch (e) {
  failed++;
  report.strip = { error: String(e).slice(0, 300) };
  console.log(`FAIL strip: ${String(e).slice(0, 200)}`);
}

await browser.close();
writeFileSync(resolve(OUT, "frames-report.json"), JSON.stringify(report, null, 2));
if (md5.length) writeFileSync(resolve(OUT, "MD5SUMS.txt"), md5.join("\n") + "\n");
await server.stop();
console.log(`done: ${report.frames.length - failed}/${report.frames.length} frames + strip, ${failed} failed`);
process.exit(failed ? 1 : 0);
