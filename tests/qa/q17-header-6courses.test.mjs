/*
 * Q1.7 — Header: nav never wraps at >=1024 px with 6 courses injected;
 * search placeholder fully visible; header height stays 64.
 * Run: node tests/qa/q17-header-6courses.test.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.7");
mkdirSync(EVIDENCE, { recursive: true });

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

const FAKE_TABS = {
  ar: ["الطائرات المسيرة", "الذكاء الاصطناعي"],
  en: ["Autonomous Drones", "Artificial Intelligence"],
};

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (const width of [1024, 1280, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    if (lang === "en") {
      await page.addInitScript(() => {
        localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
      });
    }
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(600);

    /* inject a fake 5th and 6th course tab (stress the layout, ship nothing) */
    await page.evaluate((labels) => {
      const nav = document.querySelector("header nav");
      const tab = nav?.querySelector("button");
      if (!nav || !tab) return;
      for (const label of labels) {
        const clone = tab.cloneNode(true);
        clone.querySelector("span:last-child, svg:last-of-type")?.remove();
        clone.setAttribute("data-fake-course", "true");
        // keep icon + set the label text: rebuild text content after the svg
        const svg = clone.querySelector("svg");
        clone.textContent = "";
        if (svg) clone.appendChild(svg);
        clone.appendChild(document.createTextNode(label));
        nav.appendChild(clone);
      }
    }, FAKE_TABS[lang]);
    await page.waitForTimeout(300);

    const m = await page.evaluate(() => {
      const header = document.querySelector("header");
      const nav = header?.querySelector("nav");
      const tabs = [...(nav?.querySelectorAll("button") ?? [])];
      const searchBtn = header?.querySelector('button[aria-keyshortcuts*="Meta+K"], button[aria-keyshortcuts*="Control+K"]');
      const searchSpan = searchBtn?.querySelector("span");
      const fakeCount = nav?.querySelectorAll("[data-fake-course]").length ?? 0;
      return {
        fakeCount,
        headerH: header?.getBoundingClientRect().height ?? 0,
        navH: nav?.getBoundingClientRect().height ?? 0,
        tabHeights: tabs.map((t) => Math.round(t.getBoundingClientRect().height)),
        searchVisible: searchSpan
          ? { text: searchSpan.textContent?.slice(0, 20), w: searchSpan.getBoundingClientRect().width, sw: searchSpan.scrollWidth, cw: searchSpan.clientWidth }
          : null,
      };
    });

    check(`${lang}@${width}: fake courses present in nav`, m.fakeCount === 2, String(m.fakeCount));
    const singleLine = m.headerH <= 66 && m.navH <= 48 && Math.max(...m.tabHeights) <= 44;
    check(`${lang}@${width}: nav single-line with 6 courses`, singleLine, `header=${m.headerH} nav=${m.navH} maxTab=${Math.max(...m.tabHeights)}`);
    const noClip = m.searchVisible === null || m.searchVisible.sw <= m.searchVisible.cw + 1;
    check(`${lang}@${width}: search placeholder not truncated`, noClip, JSON.stringify(m.searchVisible));
    await page.screenshot({ path: resolve(EVIDENCE, `header-${lang}-${width}.png`) });
    await page.close();
  }
}
await browser.close();
console.log(failures === 0 ? "\nALL Q1.7 CHECKS GREEN" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
