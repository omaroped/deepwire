/* D20 dns PHONE FIT — after-frames (w6d, Director IM 10:32 + 15:22,
   then the F4/F5 follow-up per IM 16:20 acceptance): the s4 return
   pill and the s5 TTL chip slice, AR+EN, 390×844 AND 360×740, DPR 2
   — the same surface class w0b's D20 rig shot (390×844 DPR 2, light
   paper theme, consent seeded pre-paint per ORDERS 09:17). Reuses
   the current standalone build (the GREEN law's build — served
   state IS tip). Output: docs/evidence/D/FL63/dns-fit/after/*.png
   + MD5SUMS.txt (regenerated over the dir — the s2/s3 frames re-hash
   identically: their source is untouched by this slice).
   Run: bun scripts/dns-fit-shoot.mjs
   ============================================================ */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";

const OUT = resolve("docs/evidence/D/FL63/dns-fit/after");
mkdirSync(OUT, { recursive: true });

const server = await ensureStandaloneServer();
if (!server.up) { console.error("✗ the standalone server did not come up"); process.exit(1); }
console.log("server", server.base);
const browser = await launchChromium();
if (!browser) { console.error("✗ chromium unavailable"); await server.stop(); process.exit(1); }

const TERMS = { version: "beta-1", hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1", acceptedAt: "2026-10-30T00:00:00.000Z" };
const SEED = `try { localStorage.setItem("deepwire-terms-v1", ${JSON.stringify(JSON.stringify(TERMS))}); } catch {}`;

let fail = 0;
for (const vp of [{ w: 390, h: 844 }, { w: 360, h: 740 }]) {
  for (const lang of ["ar", "en"]) {
    for (const step of [4, 5]) {
      const name = `dns-fit-s${step}-${lang}-${vp.w}.png`;
      const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: "block" });
      await ctx.addInitScript(SEED);
      const page = await ctx.newPage();
      try {
        await page.goto(`${server.base}/${lang}/networking/dns?step=${step}`, { waitUntil: "load", timeout: 120000 });
        await page.waitForSelector('[role="dialog"]', { timeout: 60000 });
        await page.waitForSelector(".dw-stage-frame [data-dw-dns-return], .dw-stage-frame [data-dw-dns-ttl]", { timeout: 60000 });
        await page.waitForTimeout(2600); /* fonts + framer entrance settle */
        await page.screenshot({ path: resolve(OUT, name) });
        console.log("✓", name);
      } catch (e) {
        fail++;
        console.error("✗", name, String(e).slice(0, 100));
      }
      await ctx.close();
    }
  }
}
await browser.close();
await server.stop();

if (fail === 0) {
  const { execSync } = await import("node:child_process");
  const sums = execSync(`cd "${OUT}" && md5sum *.png | sort -k2`).toString();
  writeFileSync(resolve(OUT, "..", "MD5SUMS.txt"), sums);
  console.log("MD5SUMS.txt written");
}
process.exit(fail > 0 ? 1 : 0);
