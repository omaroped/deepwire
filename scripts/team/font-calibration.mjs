/*
 * font-calibration (w4, P0b) — measure the REAL text advances the scene
 * labels render with, so the geometry gate's metric model is calibrated
 * on the shipped fonts, not on eyeballed averages.
 *
 * Offline tool (NOT part of test:ci): runs playwright chromium once,
 * loads the app's actual woff2 files, and prints:
 *   - per-character advance tables (em units at 100px) for the classes
 *     the gate models (Latin/Arabic/mono, weights 400/500/700),
 *   - full-string shaped widths for the AR strings (shaping makes
 *     connected Arabic narrower than the isolated-sum),
 *   - the PNG-anchored calibration trio the Director reviewed.
 *
 * Provenance: the constants this prints are what scene-overlap.test.mjs
 * embeds (documented there). Re-run after any font change.
 *
 * Run: bun scripts/team/font-calibration.mjs
 */
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";

const root = process.cwd();
const font = (p) => "file://" + path.join(root, "src/app/fonts", p);

const html = `<!doctype html><html><head><style>
@font-face { font-family: PLX; src: url("${font("ibm-plex-sans/IBMPlexSans-Latin-400.woff2")}"); font-weight: 400; }
@font-face { font-family: PLX; src: url("${font("ibm-plex-sans/IBMPlexSans-Latin-600.woff2")}"); font-weight: 600; }
@font-face { font-family: PLX; src: url("${font("ibm-plex-sans/IBMPlexSans-Latin-700.woff2")}"); font-weight: 700; }
@font-face { font-family: PLSA; src: url("${font("ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-400.woff2")}"); font-weight: 400; }
@font-face { font-family: PLSA; src: url("${font("ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-500.woff2")}"); font-weight: 500; }
@font-face { font-family: PLSA; src: url("${font("ibm-plex-sans-arabic/IBMPlexSansArabic-ArabicLatin-700.woff2")}"); font-weight: 700; }
@font-face { font-family: JBM; src: url("${font("jetbrains-mono/JetBrainsMono-Latin-400.woff2")}"); font-weight: 400; }
@font-face { font-family: JBM; src: url("${font("jetbrains-mono/JetBrainsMono-Latin-700.woff2")}"); font-weight: 700; }
</style></head><body>x<script>
window.measure = async (text, family, weight) => {
  await document.fonts.load(weight + " 100px " + family, text).catch(() => {});
  const c = document.createElement("canvas").getContext("2d");
  c.font = weight + " 100px " + family;
  return c.measureText(text).width;
};
window.measureAll = (items) => Promise.all(items.map(([t, f, w]) => window.measure(t, f, w)));
</script></body></html>`;

const LATIN = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";
const PUNCT = " .,:;·!?'’()[]/+-=×→…«»";
/* Arabic letters that actually occur in the scene labels (isolated forms) */
const ARABIC = "ابتثجحخدذرزسشصضطظعغفقكلمنهويءآأإةى";

/* the PNG-anchored strings (Director-reviewed evidence) */
const TRIO = [
  ["the reply returns wrapped", "PLX", 400, "vpn s4 pill label — PNG shows overflow of the w=440 pill"],
  ["… silence … no retransmit until the timeout expires", "PLX", 400, "tcp-udp s3 banner — PNG shows it FITS the 840u banner"],
  ["exactly as it was written", "PLX", 400, "osi s5 bare-message line — PNG shows a visible poke of the 340u card"],
  ["wrapper removed", "PLX", 700, "vpn s4 law-7c label (700)"],
  ["your device", "PLX", 700, "vpn s1 flush-with-zone case"],
  ["10.0.1.20", "JBM", 700, "the MRow mono value"],
  ["الرد يعود مغلفًا", "PLSA", 400, "AR pill string — must fit w=440"],
  ["نُزع الغلاف", "PLSA", 700, "AR law-7c label"],
  ["جهازكم", "PLSA", 700, "AR your-device"],
  ["الحزمة الأصلية تُمرَّر بعنوانها الأول", "PLSA", 400, "AR MRow label — must fit the 296px card"],
];

const htmlPath = path.join("/tmp", "dw-font-calib.html");
fs.writeFileSync(htmlPath, html);
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("file://" + htmlPath);

const ready = await page.evaluate(async () => {
  await document.fonts.load('400 100px PLX').catch(() => {});
  await document.fonts.load('700 100px PLX').catch(() => {});
  await document.fonts.load('400 100px PLSA').catch(() => {});
  await document.fonts.load('700 100px PLSA').catch(() => {});
  await document.fonts.load('400 100px JBM').catch(() => {});
  await document.fonts.ready;
  return [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`);
});
console.log("fonts:", JSON.stringify(ready));

const chars = (LATIN + UPPER + DIGITS + PUNCT).split("");
const latinAdv = await page.evaluate(([chars]) => window.measureAll(chars.map((c) => [c, "PLX", 400])), [chars]);
const latinAdv700 = await page.evaluate(([chars]) => window.measureAll(chars.map((c) => [c, "PLX", 700])), [chars]);
const latinAdv500 = await page.evaluate(([chars]) => window.measureAll(chars.map((c) => [c, "PLSA", 500])), [chars]);
const arabicChars = ARABIC.split("");
const arabicAdv = await page.evaluate(([chars]) => window.measureAll(chars.map((c) => [c, "PLSA", 400])), [arabicChars]);
const jbmDigits = await page.evaluate(([chars]) => window.measureAll(chars.map((c) => [c, "JBM", 700])), [DIGITS.split("")]);

console.log("\n== PLX 400 per-char advances (em at 100px) ==");
for (let i = 0; i < chars.length; i++) console.log(`${chars[i]} ${(latinAdv[i] / 100).toFixed(3)}`);
console.log("\n== PLX 700 per-char advances (em at 100px) ==");
for (let i = 0; i < chars.length; i++) console.log(`${chars[i]} ${(latinAdv700[i] / 100).toFixed(3)}`);
console.log("\n== PLSA 500 per-char advances for Latin+ASCII (the AR files also carry Latin — AR-mode Latin render) ==");
for (let i = 0; i < chars.length; i++) if ((latinAdv500[i] / 100).toFixed(3) !== (latinAdv[i] / 100).toFixed(3)) console.log(`${chars[i]}       PLX400=${(latinAdv[i] / 100).toFixed(3)} PLSA500=${(latinAdv500[i] / 100).toFixed(3)}`);
console.log("\n== PLSA 400 isolated Arabic advances ==");
for (let i = 0; i < arabicChars.length; i++) console.log(`${arabicChars[i]}     ${(arabicAdv[i] / 100).toFixed(3)}`);
console.log("\n== JBM 700 digits (uniform mono advance) ==");
console.log(`digit advance: ${(jbmDigits[0] / 100).toFixed(3)}`);

console.log("\n== PNG-anchored trio (shaped, full strings) ==");
const trio = await page.evaluate(([items]) => window.measureAll(items.map(([t, f, w]) => [t, f, w])), [TRIO]);
for (let i = 0; i < TRIO.length; i++) console.log(`[${(trio[i] / 100).toFixed(3)}em] ${TRIO[i][3]}`);

/* shaped vs isolated-sum for the AR strings */
const arStrings = TRIO.filter((t) => /[\u0600-\u06FF]/.test(t[0]));
const arShaped = await page.evaluate(([items]) => window.measureAll(items.map(([t]) => [t, "PLSA", t === "نُزع الغلاف" || t === "جهازكم" ? 700 : 400])), [arStrings]);
for (let i = 0; i < arStrings.length; i++) {
  const iso = [...arStrings[i][0].replace(/[\u064B-\u065F\u0670]/g, "")].reduce((a, ch) => {
    const idx = ARABIC.indexOf(ch);
    return a + (idx >= 0 ? arabicAdv[idx] : 0);
  }, 0);
  const weight = arStrings[i] === "نُزع الغلاف" ? 700 : 400;
  console.log(`shaping ${arStrings[i][0].slice(0, 18)}: shaped=${(arShaped[i] / 100).toFixed(3)}em isolated-sum=${(iso / 100).toFixed(3)}em ratio=${(arShaped[i] / iso).toFixed(3)}`);
}

await browser.close();
