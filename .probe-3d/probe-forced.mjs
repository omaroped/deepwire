/* 3-d verification probe: py-functions is still phoneHidden (parent owns
   the flip), so the overlay wraps the scene in .max-md:hidden at 390.
   Force-show it and element-screenshot the 390×680 scene svg per step. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const OUT = resolve(".probe-3d");
mkdirSync(OUT, { recursive: true });
const SHOTS = [
  { lang: "en", step: 1 }, { lang: "en", step: 2 }, { lang: "en", step: 3 },
  { lang: "en", step: 4 }, { lang: "en", step: 5 }, { lang: "ar", step: 1 },
];
const b = await chromium.launch();
const report = [];
for (const { lang, step } of SHOTS) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e).slice(0, 120)));
  await p.goto(`http://localhost:3100/${lang}/python/py-functions?step=${step}`, { waitUntil: "domcontentloaded", timeout: 60000 });
  await p.waitForTimeout(1500);
  const acc = p.locator(".terms-accept");
  if (await acc.isVisible().catch(() => false)) { await acc.click(); await p.waitForTimeout(300); }
  /* force-show the phoneHidden wrapper (parent will flip the manifest later) */
  await p.evaluate(() => {
    document.querySelectorAll("div").forEach((el) => { if (!el.classList.contains("max-md:hidden")) return; el.style.display = "block"; el.style.height = "auto"; el.style.width = "100%"; });
  });
  await p.waitForTimeout(5200); /* narrow flip + framer settle (~5.6 s) */
  const vb = await p.evaluate(() => {
    const svgs = [...document.querySelectorAll("svg[viewBox='0 0 390 680']")].filter((s) => s.getBoundingClientRect().width > 10);
    const s = svgs[0];
    if (!s) return null;
    s.scrollIntoView({ block: "start", behavior: "instant" });
    return s.getAttribute("viewBox");
  });
  await p.waitForTimeout(400);
  const file = resolve(OUT, `forced-py-functions-s${step}-${lang}.png`);
  const svg = p.locator("svg[viewBox='0 0 390 680']").filter({ hasNot: p.locator("xpath=self::*[contains(@style,'display: none')]") });
  await p.locator("svg[viewBox='0 0 390 680']:visible").first().screenshot({ path: file, timeout: 30000 }).catch(async () => {
    await p.screenshot({ path: file, timeout: 30000 });
  });
  report.push({ lang, step, viewBox: vb, pageerrors: errs, file });
  console.log(`s${step} ${lang} viewBox=${vb} errors=${errs.length}`);
  await p.close();
}
await b.close();
writeFileSync(resolve(OUT, "forced-probe-report.json"), JSON.stringify(report, null, 2));
console.log("FORCED PROBE DONE");
