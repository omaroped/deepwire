/* Q1.6 — capture the four audited states (AR+EN) for pixel inspection */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.6");
mkdirSync(EVIDENCE, { recursive: true });

const STATES = [
  ["robotics", "rb-origins", 3],
  ["python", "py-lists", 3],
  ["networking", "ports", 5],
  ["drones", "dr-sky-conditions", 5],
];

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  if (lang === "en") {
    await page.addInitScript(() => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
    });
  }
  for (const [m, c, step] of STATES) {
    await page.goto(`${BASE}/?m=${m}&c=${c}&mode=guided&step=${step}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(2800);
    await page.screenshot({ path: resolve(EVIDENCE, `${c}-s${step + 1}-${lang}-1440.png`) });
    console.log(`${c}-s${step + 1}-${lang}-1440.png`);
  }
  await page.close();
}
await browser.close();
