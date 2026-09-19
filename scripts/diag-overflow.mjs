// Diagnose the two overflow classes with element-level precision
import { chromium } from "playwright";

const BASE = "http://localhost:3100";
const browser = await chromium.launch();

async function diagnose(name, url, init) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  if (init) await page.addInitScript(init);
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  if (name.includes("empty")) {
    await page.locator('header button[title="لوحة التقدّم"]').click();
    await page.waitForTimeout(800);
  }
  const report = await page.evaluate(() => {
    const docW = document.documentElement.clientWidth;
    const bad = [];
    document.querySelectorAll("*").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > docW + 1 || r.left < -1)) {
        bad.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className && typeof el.className === "string" ? el.className : "").slice(0, 70),
          left: Math.round(r.left),
          right: Math.round(r.right),
          w: Math.round(r.width),
          text: (el.textContent || "").trim().slice(0, 30),
        });
      }
    });
    return { docW, scrollW: document.documentElement.scrollWidth, bad: bad.slice(0, 8) };
  });
  console.log(`\n=== ${name} ===  clientW=${report.docW} scrollW=${report.scrollW}`);
  for (const b of report.bad) console.log(`  <${b.tag}> L${b.left} R${b.right} W${b.w} "${b.text}" :: ${b.cls}`);
  await ctx.close();
}

/* 1 — EN landing at 1280 (4px overflow) */
const enInit = `
  localStorage.setItem("deepwire-lang-v1", ${JSON.stringify(JSON.stringify({ state: { lang: "en" }, version: 1 }))});
`;
await diagnose("EN landing 1280", `${BASE}/?m=networking`, enInit);

/* 2 — AR landing 1280 (control — was 0) */
await diagnose("AR landing 1280 (control)", `${BASE}/?m=networking`, null);

await browser.close();
