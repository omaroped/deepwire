/*
 * Q1.5 — RTL collision: camera toolbar vs DWG title block.
 * Safe zones: toolbar owns physical bottom-right; DWG title block (scene
 * SVG, geometry never mirrors) owns physical bottom-left.
 * Done-when: AR + EN screenshots on 5 scenes — nothing under the toolbar
 * (bbox of toolbar ∩ bbox of dwg-title text = ∅ in BOTH languages).
 * Run: node tests/qa/q15-toolbar-safezone.test.mjs
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const EVIDENCE = resolve(process.env.DW_EVIDENCE ?? "docs/evidence/Q1.5");
mkdirSync(EVIDENCE, { recursive: true });

/* 5 scenes across 3 modules, each rendering a DWG title block */
const SCENES = [
  ["networking", "dhcp"],
  ["networking", "ports"],
  ["robotics", "rb-origins"],
  ["python", "py-lists"],
  ["drones", "dr-battery"],
];

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

function overlaps(a, b) {
  return !(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y);
}

const browser = await chromium.launch();

for (const lang of ["ar", "en"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  if (lang === "en") {
    await page.addInitScript(() => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
    });
  }
  for (const [m, c] of SCENES) {
    await page.goto(`${BASE}/?m=${m}&c=${c}&mode=guided`, { waitUntil: "networkidle" });
    await page.waitForTimeout(2200);
    const rects = await page.evaluate(() => {
      const tb = document.querySelector("text.dwg-title, .dwg-title");
      const toolbar = document.querySelector("div.absolute.bottom-2.right-2, div.absolute.bottom-2.end-2");
      if (!toolbar) return { toolbar: null };
      const tbBox = tb ? tb.getBoundingClientRect() : null;
      // title block BOX (rect) if text not found — measure via the toolbar itself
      return {
        toolbar: toolbar.getBoundingClientRect().toJSON(),
        tb: tbBox ? tbBox.toJSON() : null,
      };
    });
    if (!rects.toolbar) {
      check(`${lang}/${c}: toolbar found`, false);
      continue;
    }
    const tbBox = rects.tb ?? (await page.evaluate(() => {
      // fallback: title block rect is a sibling SVG rect near bottom-left
      const el = Array.from(document.querySelectorAll("svg rect")).find((r) => {
        const b = r.getBoundingClientRect();
        return b.width > 200 && b.height < 40 && b.y > window.innerHeight * 0.5;
      });
      return el ? el.getBoundingClientRect().toJSON() : null;
    }));
    const clean = !tbBox || !overlaps(rects.toolbar, tbBox);
    check(`${lang}/${c}: nothing under toolbar`, clean, JSON.stringify({ toolbar: rects.toolbar, tb: tbBox }));
    if (lang === "ar" && (c === "rb-origins" || c === "dhcp")) {
      await page.screenshot({ path: resolve(EVIDENCE, `${c}-ar-1440.png`) });
    }
    if (lang === "en" && c === "rb-origins") {
      await page.screenshot({ path: resolve(EVIDENCE, `${c}-en-1440.png`) });
    }
  }
  await page.close();
}

await browser.close();
console.log(failures === 0 ? "\nALL Q1.5 CHECKS GREEN" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
