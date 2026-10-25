/* nat evidence — ORDERS 17:11 (P1 bar): the text-size raise to the
   14.5 u floor. 10 full 390×844 page shots (s1–s5 en+ar, IHDR + md5
   checked) of the MOBILE scene composition, into
   docs/evidence/D/D14/net/nat/. Same pattern as d14ports-scene-shots. */
import { chromium } from "playwright";
import { mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3000";
const OUT = resolve("docs/evidence/D/D14/net/nat");
mkdirSync(OUT, { recursive: true });
const md5 = (buf) => createHash("md5").update(buf).digest("hex");
const failures = [];
const seen = new Map();

const browser = await chromium.launch();
for (const lang of ["ar", "en"]) {
  for (let step = 1; step <= 5; step++) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(`${BASE}/${lang}/networking/nat?step=${step}`, { waitUntil: "networkidle" });
    /* MEASUREMENT INSTRUMENT (documented): nat is phoneHidden (meta.yaml)
       per Omar 17:13 — the guided scene is in the DOM but CSS-swapped for
       the phone note below md. These shots measure the SCENE ITSELF at
       390 (the P1 re-walk bar), so the shot script reverses the pure-CSS
       swap for the capture only. No product code is changed; once the P1
       row passes the flag comes off and the same URL renders this
       un-aided. */
    await page.addStyleTag({
      content: "@media (max-width: 767px) { .max-md\\:hidden { display: block !important; } .md\\:hidden { display: none !important; } }",
    });
    await page.waitForTimeout(700);
    const accept = page.locator(".terms-accept");
    if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
    /* the guided player starts PAUSED (usePlayer) — press play so the
       step timeline runs (rows write, the packet crosses), then pause
       before the step auto-advances. SELF-VERIFYING: the shot is only
       taken once the s3-style row tokens are actually in the DOM
       (the timeline ran); otherwise retry play. */
    /* the guided player starts PAUSED and the ?step deep link proved
       unreliable under the terms-accept boot — SEEK via the clickable
       segmented progress (aria "الخطوة N من 5" / "Step N of 5"), play
       ~4.5 s into the step's repeating cycle (rows written, packet
       mid-flight), pause, then VERIFY VISIBLE tokens (opacity > 0.9)
       before the capture. */
    const segLabel = lang === "ar" ? `الخطوة ${step} من 5` : `Step ${step} of 5`;
    const seg = page.locator(`[aria-label="${segLabel}"]`).first();
    if (await seg.count()) { await seg.click().catch(() => {}); await page.waitForTimeout(500); }
    const playBtn = page.locator('button[aria-label="تشغيل"], button[aria-label="Play"]').first();
    const byIcon = page.locator("button:has(svg.lucide-play)").last();
    const btn = (await playBtn.count()) ? playBtn : byIcon;
    const wantToken = step === 1 ? "203.0.113.7" : "192.168.1";
    if (await btn.isVisible().catch(() => false)) {
      await btn.click();
      /* poll for the rows-written frame: ≥ 2 row tokens VISIBLE
         (computed opacity > 0.9). The step's cycle resets its rows,
         so a blind fixed wait lands on the reset half the time. */
      let paused = false;
      for (let i = 0; i < 40; i++) {
        await page.waitForTimeout(250);
        const vis = await page.evaluate((tok) => {
          /* scope to THE scene svg (height > 300) — the journey's
             ambient-loop preview behind the modal also carries tokens */
          const scene = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 300);
          if (!scene) return 0;
          const els = [...scene.querySelectorAll("text")].filter((t) => t.textContent.includes(tok));
          return els.filter((t) => parseFloat(getComputedStyle(t).opacity) > 0.9).length;
        }, wantToken);
        if (vis >= 2) {
          const pauseBtn = page.locator("button:has(svg.lucide-pause)").last();
          if (await pauseBtn.isVisible().catch(() => false)) await pauseBtn.click();
          paused = true;
          break;
        }
      }
      if (!paused) {
        const pauseBtn = page.locator("button:has(svg.lucide-pause)").last();
        if (await pauseBtn.isVisible().catch(() => false)) await pauseBtn.click();
        failures.push(`s${step} ${lang}: rows-written frame not reached in 10 s`);
      }
    }
    await page.waitForTimeout(500);
    /* the player-bar click scrolls the overlay's inner container — put
       every scrollable element back to the top before the capture */
    await page.evaluate(() => {
      /* the play/pause clicks scrolled the overlay's inner containers —
         walk up from THE scene svg resetting every scrolled ancestor,
         then the window */
      const scene = [...document.querySelectorAll("svg")].find((s) => s.getBoundingClientRect().height > 300);
      let el = scene?.parentElement;
      while (el) { if (el.scrollTop > 0) el.scrollTop = 0; el = el.parentElement; }
      document.querySelectorAll("div").forEach((d) => { if (d.scrollTop > 0) d.scrollTop = 0; });
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(900);
    const file = `nat-s${step}-${lang}-390-after.png`;
    const path = resolve(OUT, file);
    await page.screenshot({ path });
    const buf = readFileSync(path);
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    const hash = md5(buf);
    if (w !== 390 || h !== 844) failures.push(`${file}: IHDR ${w}x${h}`);
    if (seen.has(hash)) failures.push(`${file}: duplicate of ${seen.get(hash)}`);
    seen.set(hash, file);
    console.log(`${file}  ${w}x${h}  ${hash.slice(0, 8)}`);
    await page.close();
  }
}
await browser.close();
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
console.log("nat scene shots OK");
