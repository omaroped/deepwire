/* w2c5 FL121 — the router-switch s2 arrow-air nit (the Director 15:25:
   «←» sits flush against the address — add 2 px air). Measures the REAL
   rendered ink boxes of the AR s2 MAC-table rows — the «←» scene label
   vs the MAC address texts (and the port numbers, the other neighbour)
   — in getBBox viewBox units AND getBoundingClientRect css px, then
   photographs s2 (ar+en × 390/360) for the VIEWED record.
   Evidence tooling only (the w7c-fl18-frames precedent). The standalone
   build must already exist (bun run build happened for the osi frames).
   Usage: W2C5_PHASE=before|after bun scripts/w2c5-fl121-rs-air.mjs */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const PHASE = process.env.W2C5_PHASE === "after" ? "after" : "before";
const SEED = `(function(){ try { localStorage.setItem("deepwire-terms-v1", '{"version":"beta-1","hash":"p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1","acceptedAt":"2026-11-05T00:00:00.000Z"}'); } catch {} })();`;

const OUT = join(process.cwd(), "docs", "evidence", "FL121", "w2c5", "rs-arrow-air", PHASE);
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
    const url = `${server.base}/${lang}/networking/router-switch?step=2`;
    const g = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => null);
    if (!g) { console.log(`⊘ goto failed ${url}`); await ctx.close(); continue; }
    await page.waitForSelector("svg", { timeout: 30000 }).catch(() => {});
    await page.evaluate(() => Promise.race([
      document.fonts ? document.fonts.ready : Promise.resolve(),
      new Promise((r) => setTimeout(r, 4000)),
    ])).catch(() => {});
    /* the s2 rows stagger in at delay 0.55 + i*0.3 — the last lands ~2.2 s */
    await page.waitForTimeout(2800);
    const probe = await page.evaluate(() => {
      const svg = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 150);
      if (!svg) return null;
      const MACS = ["3C:5A:B4", "A4:E9:1C", "9F:22:0D", "68:11:7B", "E2:8F:44"];
      const texts = [...svg.querySelectorAll("text")];
      const box = (t) => { const b = t.getBBox(); const r = t.getBoundingClientRect(); return { txt: (t.textContent || "").trim(), u: { x: +b.x.toFixed(2), y: +b.y.toFixed(2), w: +b.width.toFixed(2), h: +b.height.toFixed(2) }, px: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) } }; };
      const arrows = texts.filter((t) => (t.textContent || "").trim() === "←").map(box);
      const macs = texts.filter((t) => MACS.includes((t.textContent || "").trim())).map(box);
      const ports = texts.filter((t) => /^[1-5]$/.test((t.textContent || "").trim())).map(box);
      /* the air the nit names: the «←» ink's right edge to the MAC ink's
         left edge, per row, in BOTH unit systems */
      const air = arrows.map((a) => {
        const m = macs.filter((mm) => Math.abs((mm.u.y + mm.u.h / 2) - (a.u.y + a.u.h / 2)) < 20).sort((p, q) => Math.abs(p.u.x - (a.u.x + a.u.w)) - Math.abs(q.u.x - (a.u.x + a.u.w)))[0];
        if (!m) return { arrow: a, mac: null };
        return {
          arrowRightU: +(a.u.x + a.u.w).toFixed(2), macLeftU: m.u.x,
          airU: +(m.u.x - (a.u.x + a.u.w)).toFixed(2),
          airPx: +(((m.px.x) - (a.px.x + a.px.w))).toFixed(2),
          arrow: a, mac: m,
        };
      });
      return { arrows, macs, ports, air };
    });
    probes.push({ lang, w, probe });
    const file = join(OUT, `fl121-rs-s2-${lang}-${w}.png`);
    await page.screenshot({ path: file, timeout: 20000 });
    const sum = `${createHash("md5").update(await (await import("node:fs/promises")).readFile(file)).digest("hex")}  ${file.split("/").pop()}`;
    const fsp = await import("node:fs/promises");
    const sumsPath = join(OUT, "MD5SUMS.txt");
    const old = (await fsp.readFile(sumsPath, "utf8").catch(() => "")).split("\n").filter((l) => l.trim() && !l.endsWith(file.split("/").pop()));
    await fsp.writeFile(sumsPath, [...old, sum].join("\n") + "\n");
    console.log(`shot ${file}${probe ? "" : "  PROBE-NULL"}`);
    n++;
    await ctx.close();
  }
}
writeFileSync(join(OUT, "probe-arrow-air.json"), JSON.stringify(probes, null, 2) + "\n");
await browser.close();
console.log(`w2c5 fl121 rs-air ${PHASE}: ${n} frame(s) in ${OUT}`);
process.exit(n === 4 ? 0 : 1);
