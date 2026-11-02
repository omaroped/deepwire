/* w6d FINISH-LINE line 38 (Director IM ORDERS 23:40) — AR 390/360 frames
   for EVERY scene touched by the ar-latin-census stage-label slice (19
   concepts whose *-labels.ts AR strings changed: translations, gloss
   strips, and bidi isolates — data strings only, zero layout edits).
   One walk of the SERVED pages: AR only, 390×844 and 360×740 DPR2,
   deep-linked ?step=N (1-based) at the step whose stage carries the
   changed strings, terms seeded, settle. Every frame is a full-viewport
   shot; a DOM probe dumps the stage <text> inventory per frame into
   labels-frames-report.json so the VIEWED can quote the served strings
   literally. MD5SUMS.txt APPENDS (the accepted 22:30 slice's six frames
   keep their lines); frames use the fl38lbl- prefix so nothing clobbers.
   Env: DW_BASE (default http://127.0.0.1:3100), DW_PART=1|2 (the shot
   list split to fit the sandbox's per-call wall clock), DW_ONLY.
   Output: docs/evidence/D/FL38-ar-latin/frames/. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { createHash } from "node:crypto";

const BASE = process.env.DW_BASE ?? "http://127.0.0.1:3100";
const OUT = resolve("docs/evidence/D/FL38-ar-latin/frames");
/* step = the 1-based ?step= deep link whose stage carries the changed
   label keys (verified against each scene's step dispatch). */
const SHOTS = [
  { course: "networking", concept: "vpn", step: 5, why: "StepMap chips remoteAccess/siteToSite → «نفق الوصول البعيد»/«نفق الموقعين»" },
  { course: "networking", concept: "dns", step: 2, why: "StepChain resolver chip «المحلِّل» + questions «⁦.com⁩» isolates" },
  { course: "networking", concept: "dhcp", step: 3, why: "StepOffer bundle «باقة العرض» (Offer gloss stripped)" },
  { course: "networking", concept: "firewall", step: 2, why: "StepRules verbatim rules isolated «1 · DENY port 23»/«2 · ALLOW port 443»" },
  { course: "networking", concept: "http-https", step: 1, why: "StepRequest header rows isolated + HTTPS colon moved out of the isolate" },
  { course: "networking", concept: "mac-address", step: 3, why: "StepOui serial chip «⁦9F:1E:02⁩ ← رقم تسلسلي» isolate" },
  { course: "networking", concept: "osi", step: 4, why: "StepDown chip «التغليف» (Encapsulation gloss stripped)" },
  { course: "networking", concept: "packets", step: 2, why: "StepAnatomy chips «الرأس»/«الحمولة» (Header/Payload glosses stripped)" },
  { course: "networking", concept: "ports", step: 4, why: "StepSocket chip «المقبس» (Socket gloss stripped)" },
  { course: "networking", concept: "router-switch", step: 4, why: "StepGateway route row «⁦LAN ← 192.168.1.0/24⁩» isolate" },
  { course: "networking", concept: "tcp-udp", step: 3, why: "StepReliability hint «المهلة هي ثمن الموثوقية…» (Timeout gloss stripped)" },
  { course: "robotics", concept: "rb-actuators", step: 2, why: "StepDc readout «الواجب {d}٪ ← ω {w} راد/ث» + note «واجب أوسع»" },
  { course: "robotics", concept: "rb-kinematics", step: 4, why: "StepChain hint «الحركة الأمامية…» (FK gloss stripped) + «y كذلك بـ sin»" },
  { course: "python", concept: "py-loops", step: 2, why: "StepRange chip «⁦range(5)⁩» + yields footer isolates" },
  { course: "python", concept: "py-files", step: 5, why: "StepEncoding hint «الترميز يحفظ العربية: من دونه…» (encoding translated)" },
  { course: "python", concept: "py-functions", step: 5, why: "docstring chip «نص التوثيق» + s5 hint translated" },
  { course: "python", concept: "py-modules", step: 4, why: "mainGuard chip «حارس ⁦__main__⁩» isolate" },
  { course: "python", concept: "py-oop", step: 5, why: "childClass tab «⁦class Drone(Robot):⁩» + superChip «⁦super()⁩» isolates" },
  { course: "python", concept: "py-sets", step: 5, why: "StepRace (index 4) chips «⁦O(1)⁩ ← in» + «⁦O(n)⁩ — يفحص كل عنصر» isolates" },
];
const PART = process.env.DW_PART === "2" ? 2 : 1;
const PART_SHOTS = (PART === 1 ? SHOTS.slice(0, 10) : SHOTS.slice(10))
  .filter((s) => !process.env.DW_ONLY || `${s.concept}:s${s.step}` === process.env.DW_ONLY);
const WIDTHS = [390, 360];

mkdirSync(OUT, { recursive: true });

const SEEDS = {
  "deepwire-terms-v1": JSON.stringify({
    version: "beta-1",
    hash: "p1aceh0lder-d0tn0t-5h1p-bef0re-c0unse1",
    acceptedAt: "2026-10-30T00:00:00.000Z",
  }),
  "deepwire-settings-v1": JSON.stringify({
    state: { paused: false, cameraHintDismissed: true, tiltHintDismissed: true },
    version: 1,
  }),
};

const browser = await chromium.launch({
  executablePath:
    process.env.DW_CHROME ?? "/home/z/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome",
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
});
const reportPath = resolve(OUT, "labels-frames-report.json");
const report = existsSync(reportPath)
  ? JSON.parse(readFileSync(reportPath, "utf8"))
  : { generatedAt: new Date().toISOString(), base: BASE, frames: [] };
if (!existsSync(reportPath)) report.part1At = new Date().toISOString();
report.part = { [`${PART}`]: new Date().toISOString() };
const md5Path = resolve(OUT, "MD5SUMS.txt");
const md5 = [];
let failed = 0;

async function stageTexts(page) {
  return page.evaluate(() => {
    const out = [];
    for (const svg of document.querySelectorAll("svg")) {
      for (const t of svg.querySelectorAll("text")) {
        const s = (t.textContent ?? "").trim();
        if (s) out.push(s);
      }
    }
    return out;
  }).catch(() => null);
}

for (const width of WIDTHS) {
  const H = width === 360 ? 740 : 844;
  await context.close().catch(() => {});
  const ctx = await browser.newContext({
    viewport: { width, height: H },
    deviceScaleFactor: 2,
  });
  for (const { course, concept, step } of PART_SHOTS) {
    const page = await ctx.newPage();
    try {
      await page.goto(`${BASE}/ar/${course}/${concept}?step=${step}`, {
        waitUntil: "domcontentloaded",
        timeout: 180000,
      });
      await page.waitForSelector("h2", { timeout: 180000 });
      for (const [k, v] of Object.entries(SEEDS)) {
        await page.evaluate(([key, val]) => localStorage.setItem(key, val), [k, v]);
      }
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForSelector("h2", { timeout: 180000 });
      const accept = page.locator(".terms-accept");
      if (await accept.isVisible().catch(() => false)) {
        await accept.click().catch(() => {});
      }
      await page.waitForTimeout(2500);
      const texts = await stageTexts(page);
      const name = `fl38lbl-${concept}-s${step}-ar-${width}.png`;
      const buf = await page.screenshot({ path: resolve(OUT, name) });
      md5.push(`${createHash("md5").update(buf).digest("hex")}  ${name}`);
      report.frames.push({ lang: "ar", course, concept, step, width, file: name, stageTexts: texts });
      console.log(`OK ${name} (${texts ? texts.length : 0} stage texts)`);
    } catch (e) {
      failed++;
      report.frames.push({ lang: "ar", course, concept, step, width, error: String(e).slice(0, 300) });
      console.log(`FAIL ${concept} s${step} ar ${width}: ${String(e).slice(0, 120)}`);
    } finally {
      await page.close().catch(() => {});
    }
  }
  await ctx.close().catch(() => {});
}
writeFileSync(reportPath, JSON.stringify(report, null, 2));
if (md5.length) {
  const prev = existsSync(md5Path) ? readFileSync(md5Path, "utf8") : "";
  writeFileSync(md5Path, prev + md5.join("\n") + "\n");
}
await browser.close();
console.log(`part ${PART} done: ${PART_SHOTS.length * WIDTHS.length - failed} ok, ${failed} failed`);
process.exit(failed ? 1 : 0);
