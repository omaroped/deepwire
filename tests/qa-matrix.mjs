/**
 * M93 — Cross-viewport QA matrix against the production build (:3100)
 * Captures the platform at 390 / 768 / 1280 px in both themes and
 * both languages, runs programmatic horizontal-scroll + overflow
 * checks, and saves shots for VLM review.
 */
import { chromium } from "playwright";
import fs from "node:fs";

const BASE = "http://localhost:3100";
const OUT = "tests/visual/shots/qa-matrix";
fs.mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: "m390", width: 390, height: 844 },
  { name: "t768", width: 768, height: 1024 },
  { name: "d1280", width: 1280, height: 900 },
];

let failures = 0;
const issues = [];

const browser = await chromium.launch();

async function prepare(page, { theme = "paper", lang = "ar" } = {}) {
  await page.addInitScript(
    ({ theme, lang }) => {
      localStorage.setItem("deepwire-theme-v1", JSON.stringify({ state: { theme }, version: 1 }));
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang }, version: 1 }));
    },
    { theme, lang }
  );
}

async function checkOverflow(page, label) {
  const r = await page.evaluate(() => {
    const doc = document.documentElement;
    const sw = doc.scrollWidth;
    const iw = window.innerWidth;
    /* find offenders wider than viewport */
    const offenders = [];
    if (sw > iw + 1) {
      for (const el of document.querySelectorAll("body *")) {
        const b = el.getBoundingClientRect();
        if (b.width > 1 && (b.right > iw + 6 || b.left < -6) && !el.closest("[dir='ltr'].lat-token")) {
          const cls = (el.className && typeof el.className === "string") ? el.className.slice(0, 60) : el.tagName;
          offenders.push(`${el.tagName.toLowerCase()}.${cls} [${Math.round(b.left)}..${Math.round(b.right)}]`);
          if (offenders.length >= 4) break;
        }
      }
    }
    return { sw, iw, offenders };
  });
  if (r.sw > r.iw + 1) {
    failures++;
    issues.push(`HORIZONTAL SCROLL ${label}: ${r.sw}px > ${r.iw}px — offenders: ${r.offenders.join(" | ") || "n/a"}`);
  }
  return r;
}

/* ---------- 1. landing matrix (3 viewports × 2 themes × ar) + en spot ---------- */
for (const vp of VIEWPORTS) {
  for (const theme of ["paper", "terminal"]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    await prepare(page, { theme, lang: "ar" });
    await page.goto(BASE + "/", { waitUntil: "load" });
    await page.waitForTimeout(2200);
    await checkOverflow(page, `landing ${vp.name}/${theme}/ar`);
    await page.screenshot({ path: `${OUT}/landing-${vp.name}-${theme}-ar.png` });
    /* journey mid-scroll */
    await page.evaluate(() => window.scrollTo({ top: 900 }));
    await page.waitForTimeout(900);
    await checkOverflow(page, `journey ${vp.name}/${theme}/ar`);
    await page.screenshot({ path: `${OUT}/journey-${vp.name}-${theme}-ar.png` });
    await ctx.close();
  }
}
console.log("✓ landing matrix captured (18 shots)");

/* ---------- 2. concept overlay (mobile + desktop, both themes) ---------- */
for (const vp of [VIEWPORTS[0], VIEWPORTS[2]]) {
  for (const theme of ["paper", "terminal"]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await ctx.newPage();
    await prepare(page, { theme, lang: "ar" });
    await page.goto(BASE + "/?c=ip-address&mode=guided", { waitUntil: "load" });
    await page.waitForTimeout(3500);
    await checkOverflow(page, `overlay ${vp.name}/${theme}`);
    await page.screenshot({ path: `${OUT}/overlay-${vp.name}-${theme}-ar.png` });
    /* deep-dive scroll (quiz + sections) */
    await page.evaluate(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (dlg) dlg.scrollTop = 1600;
    });
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${OUT}/overlay-deep-${vp.name}-${theme}-ar.png` });
    await ctx.close();
  }
}
console.log("✓ overlay matrix captured (8 shots)");

/* ---------- 3. labs (all 3 viewports, paper/ar) ---------- */
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  await prepare(page, { theme: "paper", lang: "ar" });
  await page.goto(BASE + "/?lab=network", { waitUntil: "load" });
  await page.waitForTimeout(2500);
  await checkOverflow(page, `network-lab ${vp.name}`);
  await page.screenshot({ path: `${OUT}/lab-network-${vp.name}-ar.png` });
  await ctx.close();
}
console.log("✓ network lab captured (3 shots)");

/* ---------- 4. palette + glossary (mobile + desktop) ---------- */
for (const vp of [VIEWPORTS[0], VIEWPORTS[2]]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  await prepare(page, { theme: "paper", lang: "ar" });
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(1500);
  await page.keyboard.press("Control+k");
  await page.waitForTimeout(1400);
  await page.keyboard.type("tls");
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/palette-${vp.name}-ar.png` });
  await checkOverflow(page, `palette ${vp.name}`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  /* glossary via header button */
  await page.locator('button[aria-label="قائمة المصطلحات"]').first().click();
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/glossary-${vp.name}-ar.png` });
  await checkOverflow(page, `glossary ${vp.name}`);
  await ctx.close();
}
console.log("✓ palette + glossary captured (4 shots)");

/* ---------- 5. EN mode spot checks ---------- */
for (const vp of [VIEWPORTS[0], VIEWPORTS[2]]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  await prepare(page, { theme: "paper", lang: "en" });
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await checkOverflow(page, `landing ${vp.name}/paper/en`);
  await page.screenshot({ path: `${OUT}/landing-${vp.name}-paper-en.png` });
  await ctx.close();
}
console.log("✓ EN spot checks captured (2 shots)");

await browser.close();

console.log("\n──────── PROGRAMMATIC RESULTS ────────");
if (issues.length) {
  console.log("ISSUES (" + issues.length + "):");
  for (const i of issues) console.log("  ✗ " + i);
} else {
  console.log("✓ ZERO horizontal scrolls across the entire matrix");
}
console.log("shots in " + OUT);
process.exit(issues.length ? 1 : 0);
