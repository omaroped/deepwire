/* D15-py TITLE-AIR frames — py-variables s3 at 390 AND 360, AR+EN
   (ORDERS 20:58 item 4: "the py-variables s3 AR title «تستبدل فقط»
   sits under the x = 7 card" — the fixed composition, shot in the
   FIRST VIEW: the unfocused stage card, zero interaction, the exact
   surface the born-RED law measured — tests/ci/py-phone-title-card-air).
   Per frame: settle 2.5 s, pause the pinned player, then assert the
   hint line 2's bottom clears the x = 7 PyCodePanel's top by >= 4 px
   (page px, measured live) or the shot FAILS loudly; rects saved to
   crops/rects-title-air.json and a 4× hint+card crop is emitted.
   Output docs/evidence/D/D15/py-variables/py-variables-s3-<lang>-<w>-title-air-after.png
   Run: bun scripts/d15-pyv-title-air-shots.mjs
   ============================================================ */
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT = resolve("docs/evidence/D/D15/py-variables");
mkdirSync(resolve(OUT, "crops"), { recursive: true });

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

for (const lang of ["ar", "en"]) {
  for (const w of [390, 360]) {
    const name = `py-variables-s3-${lang}-${w}-title-air-after.png`;
    const ctx = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 740 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    try {
      await page.goto(`${server.base}/${lang}/python/py-variables?step=3`, { waitUntil: "load", timeout: 120000 });
      await page.waitForSelector("svg.dw-stage-svg", { timeout: 60000 });
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(300); }
      await page.waitForTimeout(2500); // settle — the FIRST VIEW, zero interaction
      await page.evaluate(() => {
        const toggle = document.querySelector('button[aria-label="إيقاف مؤقت"], button[aria-label="Pause"], button[aria-label*="pause" i]');
        if (toggle) toggle.click();
      });
      await page.waitForTimeout(250);
      /* the guided svg + the hint line 2 + the x = 7 panel, measured live */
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
      rects[name] = { gap: Math.round(m.gap * 10) / 10, card: m.card, hint: m.hint };
      await page.screenshot({ path: resolve(OUT, name), timeout: 30000 });
      /* 4× crop: the hint lane + the code card (svg top band) */
      const cR = m.card;
      const sx = clamp(Math.round(cR.x - 10), 0, w), sy = clamp(Math.round(cR.y - 46), 0, 844);
      const sw = clamp(Math.round(cR.w + 20), 1, w - sx), sh = clamp(Math.round(cR.h + 56), 1, 844 - sy);
      await cropPng(resolve(OUT, name), resolve(OUT, "crops", name.replace(/\.png$/, "-4x.png")), sx, sy, sw, sh, 4);
      console.log("ok", name, `gap ${m.gap.toFixed(1)}px hint "${m.hint}"`);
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
