/* D15-py TITLE-AIR frames — py-variables s3 at 390 AND 360, AR+EN
   (ORDERS 20:58 item 4: "the py-variables s3 AR title «تستبدل فقط»
   sits under the x = 7 card" — the fixed composition, shot against the
   born-RED law tests/ci/py-phone-title-card-air; ORDERS 23:24 item 2:
   the AR-360 frame missed the ✓ — s3's alias verdict is a TIME-based
   framer one-shot (delay 3.3 s + 0.25 s pop from step mount) and the
   old shooter paused ~2.75 s after load, BEFORE the pop; the player's
   pause freezes the pending entrance so the stamp never appears. The
   shooter now POLLS for the verdict — the tick path at viewBox
   (145,168) with effective opacity >= 0.99, the pop COMPLETED — and
   only then pauses, asserts, and shoots: the capture is the settled
   mid-step state (old 5 gone, new 7 landed, ✓ stamped) on every
   width and locale, no race. The hint-vs-card air assert (>= 4 px,
   page px, live) rides every shot.
   Output docs/evidence/D/D15/py-variables/py-variables-s3-<lang>-<w>-title-air-after.png
   Run: bun scripts/d15-pyv-title-air-shots.mjs
   Slice: DW_LANG=ar DW_W=360
   ============================================================ */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT = resolve("docs/evidence/D/D15/py-variables");
mkdirSync(resolve(OUT, "crops"), { recursive: true });

const LANGS = process.env.DW_LANG ? process.env.DW_LANG.split(",") : ["ar", "en"];
const WS = process.env.DW_W ? process.env.DW_W.split(",").map(Number) : [390, 360];
const STEP = 3; /* 1-based */

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

const rects = {};
let fail = 0;

async function cropPng(srcAbs, outAbs, sx, sy, sw, sh, scale) {
  const cctx = await browser.newContext();
  const cpage = await cctx.newPage();
  try {
    const dataUrl = "data:image/png;base64," + readFileSync(srcAbs).toString("base64");
    const outB64 = await cpage.evaluate(async ({ dataUrl, sx, sy, sw, sh, scale }) => {
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error("img load")); img.src = dataUrl; });
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(sw * scale)); c.height = Math.max(1, Math.round(sh * scale));
      const g = c.getContext("2d");
      g.imageSmoothingEnabled = false;
      g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
      return c.toDataURL("image/png");
    }, { dataUrl, sx, sy, sw, sh, scale });
    writeFileSync(outAbs, Buffer.from(outB64.split(",")[1], "base64"));
  } finally { await cctx.close(); }
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* the in-page verdict probe: the s3 ✓ tick at viewBox (145,168) —
   the pop is COMPLETE only at effective opacity >= 0.99 */
const VERDICT = `(() => {
  const svgs = [...document.querySelectorAll("svg.dw-stage-svg")];
  const svg = svgs.find((s) => !s.classList.contains("amb-anim")) ?? svgs[0];
  if (!svg) return { why: "no guided svg" };
  const vb = svg.viewBox.baseVal;
  const sr = svg.getBoundingClientRect();
  const sc = sr.width / vb.width;
  const effOp = (el) => {
    let op = 1, e = el;
    while (e && e !== svg) {
      /* getAttribute returns NULL when absent — Number(null) === 0,
         so a null MUST coalesce out, never multiply */
      const a = e.getAttribute?.("opacity");
      const s = e.style?.opacity;
      if (a !== null && a !== undefined && a !== "") op *= Number(a);
      if (s !== null && s !== undefined && s !== "") op *= Number(s);
      e = e.parentElement;
    }
    return op;
  };
  const tick = [...svg.querySelectorAll('path[d="M -5 0 L -1.5 4 L 6 -4"]')]
    .map((p) => ({ p, r: p.getBoundingClientRect() }))
    .find(({ p, r }) => r.width > 2
      && Math.abs((r.x + r.width / 2 - sr.x) / sc - 145) < 12
      && Math.abs((r.y + r.height / 2 - sr.y) / sc - 168) < 12);
  if (!tick) return { on: false, why: "tick not mounted" };
  return { on: effOp(tick.p) >= 0.99, op: effOp(tick.p) };
})()`;

for (const lang of LANGS) {
  for (const w of WS) {
    const name = `py-variables-s3-${lang}-${w}-title-air-after.png`;
    const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    try {
      await page.goto(`${server.base}/${lang}/python/py-variables?step=${STEP}`, { waitUntil: "load", timeout: 120000 });
      await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
      await page.waitForTimeout(2500); // settle — fonts + framer entrance
      /* WAIT FOR THE VERDICT — the 3.3 s + 0.25 s one-shot must have
         COMPLETED (op >= 0.99) before the pause freezes the clock;
         polling replaces the 22:18 race with a measurement */
      let verdict = { on: false };
      for (let i = 0; i < 40 && !verdict.on; i++) {
        verdict = await page.evaluate(VERDICT);
        if (verdict.on) break;
        await page.waitForTimeout(250);
      }
      if (!verdict.on) throw new Error(`the ✓ verdict never completed: ${JSON.stringify(verdict).slice(0, 120)}`);
      /* pause AFTER the pop — the toggle's aria-label says what
         clicking DOES: «إيقاف مؤقت»/pause means currently playing */
      await page.evaluate(() => {
        const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
        if (toggle) toggle.click();
      });
      await page.waitForTimeout(250);
      /* the counter must still read this step (no drift past the end) */
      const counter = await page.evaluate(() => {
        const el = [...document.querySelectorAll("span")].find((sp) => /^\d+\/\d+$/.test((sp.textContent || "").trim()));
        return el ? Number(el.textContent.trim().split("/")[0]) : -1;
      });
      if (counter !== STEP) throw new Error(`counter ${counter} != step ${STEP} after the verdict pause`);
      /* the guided svg + the hint line 2 + the x = 7 panel + the ✓,
         all measured live */
      const m = await page.evaluate(() => {
        const svgs = [...document.querySelectorAll("svg.dw-stage-svg")];
        const svg = svgs.find((s) => !s.classList.contains("amb-anim")) ?? svgs[0];
        if (!svg) return { why: "no guided svg" };
        const card = [...svg.querySelectorAll('g[data-dw-code="true"]')].map((g) => g.querySelector("rect")).find(Boolean);
        if (!card) return { why: "no code card rect" };
        const cr = card.getBoundingClientRect();
        /* the hint lane: texts above the card, contiguous top block */
        const texts = [...svg.querySelectorAll("text")]
          .map((t) => ({ t, r: t.getBoundingClientRect() }))
          .filter((x) => x.r.height > 2 && x.t.textContent.trim() !== "" && x.r.top < cr.top - 0.5)
          .sort((a, b) => a.r.top - b.r.top);
        const lane = [];
        for (const x of texts) {
          if (!lane.length || x.r.top - lane[lane.length - 1].r.bottom <= 14) lane.push(x);
          else break;
        }
        const last = lane[lane.length - 1];
        if (!last) return { why: "empty hint lane" };
        return {
          hint: last.t.textContent.trim().slice(0, 30),
          gap: cr.top - last.r.bottom,
          card: { x: cr.x, y: cr.y, w: cr.width, h: cr.height },
          laneBottom: last.r.bottom,
        };
      });
      if (m.why) throw new Error(m.why);
      if (m.gap < 3.99) throw new Error(`hint line 2 does not clear the card: gap ${m.gap.toFixed(1)}px`);
      rects[name] = { gap: Math.round(m.gap * 10) / 10, check: "on", card: m.card, hint: m.hint };
      await page.screenshot({ path: resolve(OUT, name), timeout: 30000 });
      /* 4× crop: the hint lane + the code card (svg top band) */
      const cR = m.card;
      const sx = clamp(Math.round(cR.x - 10), 0, w), sy = clamp(Math.round(cR.y - 46), 0, 844);
      const sw = clamp(Math.round(cR.w + 20), 1, w - sx), sh = clamp(Math.round(cR.h + 56), 1, 844 - sy);
      await cropPng(resolve(OUT, name), resolve(OUT, "crops", name.replace(/\.png$/, "-4x.png")), sx, sy, sw, sh, 4);
      console.log("ok", name, `gap ${m.gap.toFixed(1)}px ✓ on hint "${m.hint}"`);
    } catch (e) {
      fail++;
      console.log("FAIL", name, String(e).slice(0, 160));
    }
    await ctx.close();
  }
}
writeFileSync(resolve(OUT, "crops", "rects-title-air.json"), JSON.stringify(rects, null, 1));
await browser.close();
await server.stop();
console.log(fail === 0 ? "all title-air shots ok" : `${fail} shots FAILED`);
process.exit(fail === 0 ? 0 : 1);
