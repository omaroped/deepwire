/**
 * M83/M84 — Brand asset generator (PWA icons + OG image)
 * Renders the assets inside Chromium with the platform's own webfonts
 * (Tajawal / IBM Plex Sans Arabic / JetBrains Mono via next/font), so the
 * Arabic text is shaped exactly like the product. Screenshots land in public/.
 *
 * Run: node scripts/gen-brand-assets.mjs   (needs dev server on :3000)
 */
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = process.env.ASSET_BASE_URL || "http://localhost:3100";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1 });
await page.goto(BASE + "/audit", { waitUntil: "domcontentloaded" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);

/* ---------- shared brand styles ---------- */
const style = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: transparent; }
  .dw-icon {
    width: 512px; height: 512px;
    background: #17140F;
    border-radius: 96px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px;
    position: relative; overflow: hidden;
  }
  .dw-icon .mark { font-family: var(--font-mono-latin), monospace; font-weight: 700; font-size: 150px; color: #F7F3EC; letter-spacing: -6px; }
  .dw-icon .wire { display: flex; gap: 18px; }
  .dw-icon .wire span { width: 54px; height: 12px; border-radius: 999px; }
  .dw-icon .aura {
    position: absolute; width: 420px; height: 420px; border-radius: 50%;
    filter: blur(90px); opacity: 0.35;
  }
  .dw-maskable { border-radius: 0; }
  .dw-maskable .inner { transform: scale(0.78); }

  .dw-og {
    width: 1200px; height: 630px;
    background: #F7F3EC;
    position: relative; overflow: hidden;
    display: flex; flex-direction: row-reverse; align-items: center; justify-content: space-between;
    padding: 72px 88px;
  }
  .dw-og .aura-a { position: absolute; top: -160px; left: -120px; width: 520px; height: 520px; border-radius: 50%; background: rgba(62,124,177,0.16); filter: blur(70px); }
  .dw-og .aura-b { position: absolute; bottom: -180px; right: -100px; width: 560px; height: 560px; border-radius: 50%; background: rgba(140,109,70,0.14); filter: blur(70px); }
  .dw-og .copy { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 26px; max-width: 760px; }
  .dw-og .brand { display: flex; align-items: center; gap: 16px; flex-direction: row-reverse; }
  .dw-og .badge { width: 72px; height: 72px; background: #17140F; border-radius: 20px; display: grid; place-items: center;
    font-family: var(--font-mono-latin), monospace; font-weight: 700; font-size: 30px; color: #F7F3EC; }
  .dw-og .brand-name { font-family: var(--font-arabic-serif), serif; font-weight: 800; font-size: 44px; color: #17140F; }
  .dw-og h1 { font-family: var(--font-arabic-serif), serif; font-weight: 800; font-size: 78px; line-height: 1.28; color: #17140F; }
  .dw-og p { font-family: var(--font-arabic), sans-serif; font-weight: 500; font-size: 32px; line-height: 1.7; color: #5A5347; }
  .dw-og .modules { display: flex; gap: 14px; margin-top: 8px; }
  .dw-og .modules span { font-family: var(--font-arabic), sans-serif; font-weight: 700; font-size: 24px; padding: 10px 26px; border-radius: 999px; color: #fff; }
  .dw-og .stage { position: relative; width: 380px; height: 380px; display: grid; place-items: center; }
  .dw-og .node { position: absolute; border-radius: 999px; }
`;

const html = `
<style>${style}</style>

<div class="dw-icon" id="icon">
  <div class="inner" style="display:flex;flex-direction:column;align-items:center;gap:28px;transform:scale(0.82);">
    <svg width="380" height="380" viewBox="0 0 512 512"><path d="M84 196 H168 L212 356 L256 244 L300 356 L344 196 H428" fill="none" stroke="#F7F3EC" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="196" r="26" fill="#4f9a66"/><circle cx="256" cy="244" r="26" fill="#d97757"/><circle cx="428" cy="196" r="26" fill="#3a78b5"/></svg>
  </div>
</div>

<div class="dw-icon dw-maskable" id="maskable">
  <div class="inner" style="display:flex;flex-direction:column;align-items:center;gap:28px;">
    <svg width="380" height="380" viewBox="0 0 512 512"><path d="M84 196 H168 L212 356 L256 244 L300 356 L344 196 H428" fill="none" stroke="#F7F3EC" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="196" r="26" fill="#4f9a66"/><circle cx="256" cy="244" r="26" fill="#d97757"/><circle cx="428" cy="196" r="26" fill="#3a78b5"/></svg>
  </div>
</div>

<div class="dw-og" id="og">
  <div class="aura-a"></div><div class="aura-b"></div>
  <div class="copy">
    <div class="brand"><span class="badge"><svg width="56" height="56" viewBox="0 0 512 512"><path d="M84 196 H168 L212 356 L256 244 L300 356 L344 196 H428" fill="none" stroke="#F7F3EC" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="196" r="26" fill="#4f9a66"/><circle cx="256" cy="244" r="26" fill="#d97757"/><circle cx="428" cy="196" r="26" fill="#3a78b5"/></svg></span><span class="brand-name">ديب وير</span></div>
    <h1>تقنية تُرى، لا تُقرأ فحسب</h1>
    <p>منصة تفاعلية عربية تُعلّم الشبكات والروبوتات وبايثون عبر رسوم متحركة دقيقة ومختبرات حيّة.</p>
    <div class="modules">
      <span style="background:#3E7CB1">الشبكات</span>
      <span style="background:#8C6D46">الروبوتات</span>
      <span style="background:#4F7A52">بايثون</span>
    </div>
  </div>
  <div class="stage">
    <svg width="380" height="380" viewBox="0 0 380 380" fill="none">
      <circle cx="190" cy="60" r="26" fill="#3E7CB1"/>
      <circle cx="70" cy="190" r="26" fill="#8C6D46"/>
      <circle cx="310" cy="190" r="26" fill="#4F7A52"/>
      <circle cx="190" cy="320" r="26" fill="#17140F"/>
      <path d="M190 60 L70 190 L190 320 L310 190 Z" stroke="#17140F" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round" opacity="0.5"/>
      <path d="M190 60 L310 190" stroke="#17140F" stroke-width="5" stroke-dasharray="14 10" stroke-linecap="round" opacity="0.5"/>
      <circle cx="190" cy="190" r="14" fill="#17140F"/>
      <text x="190" y="46" text-anchor="middle" font-family="monospace" font-size="20" fill="#17140F" direction="ltr">DNS</text>
      <text x="70" y="248" text-anchor="middle" font-family="monospace" font-size="20" fill="#17140F" direction="ltr">IK</text>
      <text x="310" y="248" text-anchor="middle" font-family="monospace" font-size="20" fill="#17140F" direction="ltr">Py</text>
    </svg>
  </div>
</div>
`;

await page.evaluate((h) => {
  const host = document.createElement("div");
  host.id = "__brand_assets__";
  host.setAttribute("style", "position:fixed;top:0;left:0;z-index:2147483647;opacity:1;pointer-events:none;background:transparent;");
  host.innerHTML = h;
  document.body.appendChild(host);
}, html);
await page.waitForTimeout(400);

fs.mkdirSync("public/brand", { recursive: true });

/* element screenshots — show ONE asset at a time so siblings never overlap */
const shoot = async (sel, path) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  await page.evaluate((s) => {
    const host = document.getElementById("__brand_assets__");
    host.querySelectorAll(".dw-icon, .dw-og").forEach((el) => {
      el.style.display = el.id === s.slice(1) ? "block" : "none";
    });
  }, sel);
  await page.waitForTimeout(150);
  const el = page.locator(sel);
  await el.screenshot({ path });
  console.log("✓ " + path);
};

await shoot("#icon", "public/brand/icon-512.png");
/* icon-192 + apple-touch: re-shoot scaled via deviceScaleFactor trick — simpler: clip resize with sharp */
await shoot("#maskable", "public/brand/icon-maskable-512.png");
await shoot("#og", "public/brand/og-image.png");

await browser.close();

/* resize pass with sharp */
const sharp = (await import("sharp")).default;
await sharp("public/brand/icon-512.png").resize(192, 192).png().toFile("public/brand/icon-192.png");
await sharp("public/brand/icon-512.png").resize(512, 512).png().toFile("public/brand/icon-512-r.png");
await sharp("public/brand/icon-512.png").resize(180, 180).png().toFile("public/brand/apple-touch-icon.png");
fs.renameSync("public/brand/icon-512-r.png", "public/brand/icon-512.png");
console.log("✓ resized: icon-192, apple-touch-icon (180)");
console.log("brand assets generated in public/brand/");
