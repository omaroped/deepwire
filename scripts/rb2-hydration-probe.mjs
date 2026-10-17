/* Probe: capture the FULL hydration console error on the audit probe
 * for rb-actuators (dev :3000). One-shot diagnostic — RB2. */
import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage();
const logs = [];
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") logs.push(`[${m.type()}] ${m.text()}`);
});
page.on("pageerror", (e) => logs.push(`[pageerror] ${e.message}`));
await page.goto(`${BASE}/audit?scene=rb-sensors&lang=ar&mode=guided&step=1&theme=paper`, { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(2500);
console.log(logs.join("\n---\n").slice(0, 4000) || "NO CONSOLE ERRORS");
await browser.close();
