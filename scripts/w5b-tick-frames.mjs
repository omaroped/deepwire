/* w5b chrome-tick frames — BEFORE/AFTER full-page shots of the live tick rows. */
import { ensureStandaloneServer, launchChromium } from "../tests/ci/standalone-server.mjs";
import fs from "node:fs";

const OUT = process.env.FRAMES_OUT;
const SUF = process.env.FRAMES_SUF || "BEFORE";
if (!OUT) { console.error("FRAMES_OUT required"); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });

const SHOTS = [
  ["rb-ik", 1, "ar", 390], ["rb-ik", 1, "en", 390],
  ["rb-kinematics", 1, "ar", 360], ["rb-kinematics", 1, "en", 360],
  ["rb-ros", 1, "ar", 390], ["rb-ros", 1, "en", 390],
  ["rb-safety", 5, "ar", 390], ["rb-safety", 5, "en", 390],
  ["rb-actuators", 5, "ar", 1440], ["rb-actuators", 5, "en", 1440],
  ["rb-localization", 5, "ar", 1440],
];
const VIEW = { 1440: { width: 1440, height: 900 }, 390: { width: 390, height: 844 }, 360: { width: 360, height: 740 } };

const serverUp = await ensureStandaloneServer();
if (!serverUp?.up) { console.error("server down"); process.exit(1); }
const browser = await launchChromium();
if (!browser) { console.error("no chromium"); process.exit(1); }
for (const [id, step, lang, vw] of SHOTS) {
  const ctx = await browser.newContext({ viewport: VIEW[vw], reducedMotion: "reduce", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const url = `${serverUp.base}/${lang}/robotics/${id}?step=${step}`;
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.evaluate(() => Promise.race([(document.fonts ? document.fonts.ready : Promise.resolve()), new Promise((r) => setTimeout(r, 6000))])).catch(() => {});
    await page.waitForTimeout(2600);
    const file = `${OUT}/${id}-s${step}-${lang}-w${vw}-${SUF}.png`;
    await page.screenshot({ path: file, fullPage: true });
    console.log("shot", file);
  } catch (e) {
    console.log("FAIL", url, String(e).split("\n")[0]);
  }
  await ctx.close().catch(() => {});
}
await browser.close();
await serverUp.stop();
console.log("done");
