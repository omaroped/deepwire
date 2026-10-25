import { chromium } from "playwright";
import sharp from "sharp";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:3100/en/python/py-functions?step=4", { waitUntil: "domcontentloaded", timeout: 45000 });
await p.waitForTimeout(1500);
const acc = p.locator(".terms-accept");
if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(300); }
await p.waitForTimeout(2100);
const shot = await p.screenshot();
await sharp(shot).extract({ left: 700, top: 100, width: 700, height: 560 }).resize({ width: 840 }).toFile(".probe/desk4-mid.png");
await b.close();
