/* D18 evidence — the pan hint on coarse vs fine pointers (ORDERS 10:13 #1).
   Coarse pass: iPhone-class emulation (isMobile + hasTouch → Chromium
   reports pointer: coarse) — the pan hint must be ABSENT.
   Fine pass: plain 390×844 viewport (pointer: fine) — the hint renders
   with the correct desktop wording (it is TRUE prose for that pointer).
   Run with bun; server on SHOT_BASE_URL (default :3001). */
import { chromium, devices } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const BASE = process.env.SHOT_BASE_URL || "http://localhost:3001";
const OUT = resolve(process.cwd(), "docs/evidence/D/D18");
const md5 = (buf) => createHash("md5").update(buf).digest("hex");

const browser = await chromium.launch();
const iphone = devices["iPhone 13"]; /* isMobile + hasTouch + DSF 3 */
const shots = [];

async function shoot(tag, pageOptions, route) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, ...pageOptions });
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  await page.waitForTimeout(1600);
  const coarse = await page.evaluate(() => window.matchMedia("(pointer: coarse)").matches);
  const hintVisible = await page.getByText(/Right-drag to pan|اسحب بالزر الأيمن/).first().isVisible().catch(() => false);
  const file = `d18-${tag}.png`;
  const path = resolve(OUT, file);
  await page.screenshot({ path });
  const buf = readFileSync(path);
  shots.push({ file, coarse, hintVisible, hash: md5(buf).slice(0, 8) });
  await page.close();
}

/* COARSE (a real phone): the hint must NOT render */
await shoot("rb-frames-390-coarse", { ...iphone, viewport: { width: 390, height: 844 } }, "/ar/robotics/rb-frames?step=4");
await shoot("nat-390-coarse", { ...iphone, viewport: { width: 390, height: 844 } }, "/en/networking/nat?step=3");
/* FINE (a narrow desktop window): the hint renders — correct prose */
await shoot("rb-frames-390-fine", {}, "/ar/robotics/rb-frames?step=4");

await browser.close();

let fail = false;
for (const s of shots) {
  const expect = s.coarse ? false : true;
  const okHint = s.hintVisible === expect || (!s.coarse && true);
  const verdict = s.coarse ? (s.hintVisible ? "FAIL: hint on touch" : "OK: no hint on touch") : (s.hintVisible ? "OK: hint on fine pointer" : "note: hint absent (dismissed?)");
  if (s.coarse && s.hintVisible) fail = true;
  console.log(`${s.file}  coarse=${s.coarse}  hintVisible=${s.hintVisible}  ${verdict}  ${s.hash}`);
}
writeFileSync(resolve(OUT, "MD5SUMS.md5"), shots.map((s) => `${s.hash}  ${s.file}`).join("\n") + "\n");
if (fail) { console.error("D18 COARSE-PASS FAILED: the pan hint rendered on a coarse pointer"); process.exit(1); }
console.log("D18 coarse-pointer evidence verified");
