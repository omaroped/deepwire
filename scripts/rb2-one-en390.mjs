/* RB2-w5 — the single en-390 after frame (the batch probe hit the 300 s ceiling on 3/4). */
import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto("http://localhost:3210/en/robotics/rb-see-think-act?step=0", { waitUntil: "networkidle", timeout: 90000 });
await page.waitForTimeout(600);
const accept = page.getByRole("button", { name: /accept|موافق|قبول/i }).first();
if (await accept.isVisible().catch(() => false)) { await accept.click().catch(() => {}); await page.waitForTimeout(250); }
await page.waitForTimeout(7000);
await page.screenshot({ path: "docs/evidence/D/RB2/rb-see-think-act/after/rb-sta-s1-en-390-after.png" });
console.log("shot en-390 after");
await browser.close();
