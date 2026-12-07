/**
 * Brand asset generator — app icons, per-locale share cards, README banner.
 *
 * Renders every raster inside Chromium with the platform's own webfonts
 * (Tajawal / IBM Plex Sans Arabic / IBM Plex Sans / JetBrains Mono via
 * next/font), so Arabic is shaped exactly like the product. The mark itself
 * is ONE source: public/logo.svg (read below, never retyped).
 *
 * Outputs
 *   public/brand/icon-512.png, icon-192.png, apple-touch-icon.png (180),
 *   public/brand/icon-maskable-512.png
 *   public/brand/og-ar.png, og-en.png (1200x630) + og-image.png (= og-ar,
 *     kept for old links and the service-worker precache)
 *   docs/brand/banner.png (1280x320 @2x, README header)
 *
 * Fit law: every text box of every asset must sit inside its canvas with a
 * safe margin; the script FAILS instead of writing a cropped card
 * (the 2025 card cut its module chips off the bottom edge).
 *
 * Run: dev or prod server on ASSET_BASE_URL (default :3100), then
 *      node scripts/gen-brand-assets.mjs
 */
import { chromium } from "playwright";
import fs from "node:fs";
import sharp from "sharp";

const BASE = process.env.ASSET_BASE_URL || "http://localhost:3100";
const MARK = fs.readFileSync("public/logo.svg", "utf8").replace(/<\?xml[^>]*>/, "");
/* the mark's glyph only (no tile): reused on the dark tile at any size */
const GLYPH = MARK.replace(/<rect[^>]*\/>/, "").replace(/role="img"[^>]*?aria-label="[^"]*"/, 'aria-hidden="true"');

const INK = "#17140F";
const PAPER = "#F7F3EC";
const MUTED = "#5A5347";
const MODULES = {
  en: [["Networking", "#3E7CB1"], ["Robotics", "#8C6D46"], ["Python", "#4F7A52"]],
  ar: [["الشبكات", "#3E7CB1"], ["الروبوتات", "#8C6D46"], ["بايثون", "#4F7A52"]],
};
const COPY = {
  en: {
    h1: "Technology you can see, not just read",
    sub: "Networking, robotics and Python, step by step in precise animation. Arabic and English.",
  },
  ar: {
    h1: "تقنية تُرى، لا تُقرأ فحسب",
    sub: "الشبكات والروبوتات وبايثون، خطوة بخطوة برسوم متحركة دقيقة. بالعربية والإنجليزية.",
  },
};

const style = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  .asset { position: relative; overflow: hidden; }
  .tile { background: ${INK}; display: grid; place-items: center; flex: none; }
  .tile svg { display: block; }
  .icon { width: 512px; height: 512px; border-radius: 112px; }
  .icon.maskable { border-radius: 0; }
  .icon.maskable svg { transform: scale(0.72); }

  .og { width: 1200px; height: 630px; background: ${PAPER}; padding: 64px 80px;
        display: flex; align-items: center; justify-content: space-between; gap: 56px; }
  .og[dir="rtl"] { font-family: var(--font-arabic), sans-serif; }
  .og[dir="ltr"] { font-family: var(--font-latin), sans-serif; }
  .og .aura { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
  .og .copy { position: relative; display: flex; flex-direction: column; gap: 24px; max-width: 690px; }
  .lockup { display: flex; align-items: center; gap: 16px; }
  .lockup .tile { width: 60px; height: 60px; border-radius: 16px; }
  .lockup .name { font-family: var(--font-arabic-serif), sans-serif; font-weight: 700; font-size: 38px; color: ${INK}; line-height: 1; }
  .lockup .alt { font-family: var(--font-arabic-serif), sans-serif; font-weight: 700; font-size: 26px; color: ${MUTED}; line-height: 1; }
  .og h1 { font-family: var(--font-arabic-serif), sans-serif; font-weight: 700; font-size: 64px; line-height: 1.22; color: ${INK}; }
  .og[dir="rtl"] h1 { font-size: 70px; line-height: 1.35; }
  .og p { font-weight: 500; font-size: 27px; line-height: 1.55; color: ${MUTED}; }
  .og[dir="rtl"] p { line-height: 1.75; }
  .chips { display: flex; gap: 12px; flex-wrap: wrap; }
  .chips span { font-weight: 600; font-size: 22px; line-height: 1; padding: 12px 22px; border-radius: 999px; color: #fff; }
  .og .art { position: relative; flex: none; }
  .og .art .tile { width: 300px; height: 300px; border-radius: 66px; box-shadow: 0 30px 60px rgba(23,20,15,0.18); }
  .og .url { position: absolute; bottom: 30px; font-family: var(--font-mono-latin), monospace; font-size: 20px; color: ${MUTED}; direction: ltr; }
  .og[dir="ltr"] .url { left: 80px; }
  .og[dir="rtl"] .url { right: 80px; }

  .banner { width: 1280px; height: 320px; background: ${PAPER}; display: flex; flex-direction: column;
            align-items: center; justify-content: center; gap: 22px; }
  .banner .lockup { gap: 22px; }
  .banner .lockup .tile { width: 96px; height: 96px; border-radius: 24px; }
  .banner .lockup .name { font-size: 64px; }
  .banner .lockup .alt { font-size: 46px; }
  .banner .sep { width: 2px; height: 56px; background: rgba(23,20,15,0.18); }
  .banner .tag { display: flex; gap: 28px; align-items: baseline; font-size: 24px; color: ${MUTED}; }
  .banner .tag .en { font-family: var(--font-latin), sans-serif; font-weight: 500; }
  .banner .tag .ar { font-family: var(--font-arabic), sans-serif; font-weight: 500; }
`;

const tile = (px) => `<span class="tile">${GLYPH.replace("<svg ", `<svg width="${px}" height="${px}" `)}</span>`;

function og(locale) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const c = COPY[locale];
  const [name, alt] = locale === "ar" ? ["ديب وير", "DeepWire"] : ["DeepWire", "ديب وير"];
  /* auras sit on the art side so the copy always reads on flat paper */
  const auraSide = dir === "ltr" ? "right" : "left";
  return `
  <div class="asset og" id="og-${locale}" dir="${dir}" lang="${locale}">
    <div class="aura" style="${auraSide}:-140px;top:-180px;width:560px;height:560px;background:rgba(62,124,177,0.16)"></div>
    <div class="aura" style="${auraSide}:120px;bottom:-240px;width:520px;height:520px;background:rgba(217,119,87,0.14)"></div>
    <div class="copy">
      <div class="lockup fit">${tile(46)}<span class="name">${name}</span><span class="alt" lang="${locale === "ar" ? "en" : "ar"}">${alt}</span></div>
      <h1 class="fit">${c.h1}</h1>
      <p class="fit">${c.sub}</p>
      <div class="chips fit">${MODULES[locale].map(([t, bg]) => `<span style="background:${bg}">${t}</span>`).join("")}</div>
    </div>
    <div class="art fit">${tile(230)}</div>
    <div class="url fit">deepwire.vercel.app</div>
  </div>`;
}

const html = `
<style>${style}</style>
<div class="asset tile icon" id="icon">${GLYPH.replace("<svg ", '<svg width="512" height="512" ')}</div>
<div class="asset tile icon maskable" id="maskable">${GLYPH.replace("<svg ", '<svg width="512" height="512" ')}</div>
${og("en")}
${og("ar")}
<div class="asset banner" id="banner" dir="ltr">
  <div class="lockup fit">${tile(74)}<span class="name" lang="en">DeepWire</span><span class="sep"></span><span class="alt" lang="ar" dir="rtl">ديب وير</span></div>
  <div class="tag fit"><span class="en">Technology you can see, not just read</span><span class="ar" dir="rtl" lang="ar">تقنية تُرى، لا تُقرأ فحسب</span></div>
</div>
`;

const browser = await chromium.launch(process.env.DW_CHROME ? { executablePath: process.env.DW_CHROME } : {});
async function open(scale) {
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: scale });
  const pg = await ctx.newPage();
  await pg.goto(BASE + "/en/audit", { waitUntil: "domcontentloaded" });
  await pg.evaluate((h) => {
    const host = document.createElement("div");
    host.id = "__brand_assets__";
    host.setAttribute("style", "position:fixed;top:0;left:0;z-index:2147483647;background:transparent;");
    host.innerHTML = h;
    document.body.appendChild(host);
    /* nothing of the host page may show through the icon's rounded corners */
    for (const el of document.body.children) if (el !== host) el.style.setProperty("display", "none", "important");
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
  }, html);
  /* every face the assets use must be loaded before the first screenshot */
  await pg.evaluate(async () => {
    const cs = getComputedStyle(document.body);
    const fam = (v) => cs.getPropertyValue(v).trim();
    await Promise.all([
      `700 40px ${fam("--font-arabic-serif")}`,
      `500 20px ${fam("--font-arabic")}`,
      `600 20px ${fam("--font-arabic")}`,
      `500 20px ${fam("--font-latin")}`,
      `600 20px ${fam("--font-latin")}`,
      `400 20px ${fam("--font-mono-latin")}`,
    ].map((f) => document.fonts.load(f, "Aaديب").catch(() => [])));
    await document.fonts.ready;
  });
  const missing = await pg.evaluate(() => {
    const cs = getComputedStyle(document.body);
    return ["--font-arabic-serif", "--font-arabic", "--font-latin"].filter((v) => {
      const first = cs.getPropertyValue(v).split(",")[0].trim();
      return ![...document.fonts].some((f) => f.family.replace(/['"]/g, "") === first.replace(/['"]/g, "") && f.status === "loaded");
    });
  });
  if (missing.length) throw new Error("fonts not loaded: " + missing.join(", "));
  await pg.waitForTimeout(400);
  return pg;
}
const pages = { 1: await open(1), 2: await open(2) };

fs.mkdirSync("public/brand", { recursive: true });
fs.mkdirSync("docs/brand", { recursive: true });

const SAFE = 24;
async function shoot(id, path, scale = 1) {
  const page = pages[scale];
  const bad = await page.evaluate(({ id, SAFE }) => {
    const host = document.getElementById("__brand_assets__");
    host.querySelectorAll(".asset").forEach((el) => { el.style.display = el.id === id ? "" : "none"; });
    const root = document.getElementById(id).getBoundingClientRect();
    const out = [];
    document.getElementById(id).querySelectorAll(".fit").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.left < root.left + SAFE || r.top < root.top + SAFE || r.right > root.right - SAFE || r.bottom > root.bottom - SAFE)
        out.push(`${el.className} ${Math.round(r.left - root.left)},${Math.round(r.top - root.top)} ${Math.round(r.width)}x${Math.round(r.height)}`);
    });
    /* copy column and art must never touch */
    const copy = document.getElementById(id).querySelector(".copy")?.getBoundingClientRect();
    const art = document.getElementById(id).querySelector(".art")?.getBoundingClientRect();
    if (copy && art && copy.left < art.right && art.left < copy.right) out.push("copy overlaps art");
    return out;
  }, { id, SAFE });
  if (bad.length) throw new Error(`fit law: ${id} has boxes outside the ${SAFE}px safe area: ${bad.join(" | ")}`);
  await page.waitForTimeout(150);
  await page.locator("#" + id).screenshot({ path, omitBackground: id === "icon" });
  console.log("✓ " + path);
}

await shoot("icon", "public/brand/icon-512.png");
await shoot("maskable", "public/brand/icon-maskable-512.png");
await shoot("og-en", "public/brand/og-en.png");
await shoot("og-ar", "public/brand/og-ar.png");
fs.copyFileSync("public/brand/og-ar.png", "public/brand/og-image.png");
await shoot("banner", "docs/brand/banner.png", 2);
await browser.close();

const icon = fs.readFileSync("public/brand/icon-512.png");
await sharp(icon).resize(192, 192).png().toFile("public/brand/icon-192.png");
/* iOS masks the touch icon itself and paints transparent corners black,
   so it is cut from the full-bleed maskable square */
await sharp(fs.readFileSync("public/brand/icon-maskable-512.png")).resize(180, 180).png().toFile("public/brand/apple-touch-icon.png");
console.log("✓ resized: icon-192, apple-touch-icon (180)");
