/*
 * Q4.4 probe: EXACTLY replicates the detector's context/navigations,
 * then reports WHAT covers each tagged key glyph (identity + layer).
 * Run: bun scripts/q44-probe.mjs
 */
import { chromium } from "playwright";

const BASE = process.env.DW_BASE ?? "http://localhost:3000";
const STATES = [
  ["robotics", "rb-origins", 3, "ar"],
  ["robotics", "rb-laws", 3, "ar"],
  ["networking", "ip-address", 1, "en"],
  ["networking", "ports", 1, "ar"],
];

const browser = await chromium.launch();

for (const [m, c, step, lang] of STATES) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    hasTouch: false,
    isMobile: false,
  });
  const page = await ctx.newPage();
  if (lang === "en") {
    await page.addInitScript(() => {
      localStorage.setItem("deepwire-lang-v1", JSON.stringify({ state: { lang: "en" }, version: 1 }));
    });
  }
  await page.goto(`${BASE}/?m=${m}&c=${c}&mode=guided&step=${step}`, { waitUntil: "networkidle", timeout: 60_000 });
  await page.waitForTimeout(1800);
  const report = await page.evaluate(() => {
    const LAYER_RANK = { bg: 0, mid: 1, fg: 2, chrome: 3 };
    const layerOf = (el) => {
      const carrier = el && el.closest ? el.closest("[data-dw-layer]") : null;
      const v = carrier ? carrier.getAttribute("data-dw-layer") : null;
      return v && v in LAYER_RANK ? v : "mid";
    };
    const desc = (el) => {
      if (!el || !el.tagName) return String(el);
      const cls = (el.getAttribute && el.getAttribute("class")) || "";
      const txt = (el.textContent || "").trim().slice(0, 20);
      return `<${el.tagName.toLowerCase()}${cls ? "." + cls.split(" ")[0] : ""}${txt ? " '" + txt + "'" : ""}>`;
    };
    const chain = (el) => {
      const parts = [];
      let n = el;
      for (let i = 0; i < 4 && n && n.tagName; i++) {
        const attrs = n.getAttribute ? ["data-dw-layer", "data-dw-code", "class", "fill"].map((a) => (n.getAttribute(a) ? `${a}=${String(n.getAttribute(a)).slice(0, 22)}` : null)).filter(Boolean).join(",") : "";
        parts.push(`<${n.tagName.toLowerCase()}${attrs ? " " + attrs : ""}>`);
        n = n.parentElement;
      }
      return parts.join(" < ");
    };
    const dlg = document.querySelector('[role="dialog"]');
    if (!dlg) return "no dialog";
    const out = [];
    for (const el of dlg.querySelectorAll('[data-dw-key="true"]')) {
      const b = el.getBoundingClientRect();
      const hits = [];
      let covered = 0;
      for (const fx of [0.1, 0.5, 0.9])
        for (const fy of [0.1, 0.5, 0.9]) {
          const hit = document.elementsFromPoint(b.x + fx * b.width, b.y + fy * b.height)[0];
          if (hit && hit !== el && !el.contains(hit) && !hit.contains(el)) {
            covered++;
            hits.push(`${desc(hit)} [layer=${layerOf(hit)}] chain: ${chain(hit)} @${Math.round(b.x + fx * b.width)},${Math.round(b.y + fy * b.height)}`);
          }
        }
      if (covered) out.push({ glyph: desc(el), bbox: `${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}`, covered, hits: [...new Set(hits)] });
    }
    return out;
  });
  console.log(`\n=== ${c}/${lang} s${step} ===`);
  console.log(JSON.stringify(report, null, 1));
  await ctx.close();
}

await browser.close();
