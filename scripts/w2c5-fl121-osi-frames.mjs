/* w2c5 FL121 — the osi s5-card law-closure frames (the stale-law re-pin,
   law red→green, ZERO scene bytes). Photographs the s5 step — the law's
   subject, the bare-message card (x=74 y=240 w=452 h=112, the FL1
   addendum geometry) — at the phone widths ar+en × 390/360 on the
   standalone production build (the w7c-fl18-frames harness precedent),
   consent seeded pre-paint. Also banks a getBBox probe of the card +
   its two labels in VIEWBOX units (the law's own numbers, read off the
   real render) and their rendered px boxes.
   Usage: bun scripts/w2c5-fl121-osi-frames.mjs */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const SEED = `(function(){ try { localStorage.setItem("deepwire-terms-v1", '{"version":"beta-1","hash":"p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1","acceptedAt":"2026-11-05T00:00:00.000Z"}'); } catch {} })();`;

const OUT = join(process.cwd(), "docs", "evidence", "FL121", "w2c5", "osi-law", "frames");
mkdirSync(OUT, { recursive: true });

const server = await ensureStandaloneServer();
const browser = await launchChromium();
if (!browser) { console.log("⊘ no browser — nothing shot"); process.exit(1); }

const probes = [];
let n = 0;
for (const lang of ["ar", "en"]) {
  for (const [w, h] of [[390, 844], [360, 740]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
    await ctx.addInitScript(SEED);
    const page = await ctx.newPage();
    const url = `${server.base}/${lang}/networking/osi?step=5`;
    const g = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => null);
    if (!g) { console.log(`⊘ goto failed ${url}`); await ctx.close(); continue; }
    await page.waitForSelector("svg", { timeout: 30000 }).catch(() => {});
    /* fonts bounded (the ar@360 hang class — fallback-is-the-truth) */
    await page.evaluate(() => Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 4000)),
    ])).catch(() => {});
    /* the authored s5 entrance finishes at delay 2.2 + the chip at 2.5 —
       the w2-osi-shots 3.4 s settle covers both */
    await page.waitForTimeout(3400);
    /* the probe: the s5 card (the authored y=240 h=112 rect) + the two
       labels riding it — bbox in VIEWBOX units (the law's numbers) and
       the rendered px box */
    const probe = await page.evaluate(() => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
      if (!svg) return null;
      const card = [...svg.querySelectorAll("rect")]
        .map((r) => r.getBBox())
        .find((b) => Math.round(b.y) === 240 && Math.round(b.height) === 112);
      if (!card) return { card: null };
      const texts = [...svg.querySelectorAll("text")]
        .map((t) => { const b = t.getBBox(); return { txt: (t.textContent || "").slice(0, 40), x: b.x, y: b.y, w: b.width, h: b.height, px: (() => { const r = t.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; })() }; })
        .filter((b) => b.y > 200 && b.y < 400);
      return { card: { x: card.x, y: card.y, w: card.width, h: card.height }, texts };
    });
    probes.push({ lang, w, probe });
    const file = join(OUT, `fl121-osi-s5-${lang}-${w}.png`);
    await page.screenshot({ path: file, timeout: 20000 });
    const sum = `${createHash("md5").update(await (await import("node:fs/promises")).readFile(file)).digest("hex")}  ${file.split("/").pop()}`;
    writeFileSync(join(OUT, "MD5SUMS.txt"), (await (await import("node:fs/promises")).readFile(join(OUT, "MD5SUMS.txt"), "utf8").catch(() => "")) + sum + "\n");
    console.log(`shot ${file}${probe && probe.card ? "  card✓" : "  CARD-MISSING"}`);
    n++;
    await ctx.close();
  }
}
writeFileSync(join(OUT, "probe-s5-card.json"), JSON.stringify(probes, null, 2) + "\n");
await browser.close();
console.log(`w2c5 fl121 osi shooter: ${n} frame(s) in ${OUT}`);
process.exit(n === 4 ? 0 : 1);
