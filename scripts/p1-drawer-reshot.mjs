#!/usr/bin/env node
/* re-shoot ONLY the drawer shot (selector fix — logo and hamburger share
   the home aria-label; the hamburger is last in DOM order). */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const OUT = "docs/evidence/D/P1";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
await page.goto(`${BASE}/ar`, { waitUntil: "networkidle", timeout: 90_000 });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => {
  const b = [...document.querySelectorAll("button")].find((x) =>
    /^(موافق|OK|Accept)/i.test((x.textContent || "").trim())
  );
  if (b) b.click();
});
await page.waitForTimeout(600);
await page.getByRole("button", { name: /الرئيسية|Home/i }).last().click();
await page.waitForTimeout(1200);
await page.evaluate(() => {
  document.getAnimations().forEach((a) => { try { a.pause(); } catch {} });
});
await page.waitForTimeout(300);
await page.screenshot({ path: `${OUT}/p1-drawer-ar-390.png` });
console.log("shot p1-drawer-ar-390.png");
await ctx.close();
await browser.close();
