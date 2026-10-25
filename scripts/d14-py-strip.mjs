/* D14-py evidence — ONE parametrized script for the whole Python
   loop sweep (Director assignment cb78676). Per concept it makes:
   - <concept>-loop-strip.png: 8 frames at even times across ONE
     full cycle, SMIL clock paused + seeked (the standard's test
     hook), montaged one row with a caption under each frame;
   - <concept>-loop-ar-390-<beat>.png: FULL 390×844 viewport page
     shots of ?mode=loop at the beginning / middle / end beat of
     the cycle (page.screenshot, never an element crop — the
     D10/D11/D12 evidence law).
   Usage: node scripts/d14-py-strip.mjs py-loops [py-functions ...]
   Env: DW_BASE (default http://localhost:3100), DW_OUT
   (default docs/evidence/D/D14/py). Exits non-zero if any shot
   misses the 390×844 law. */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync, readFileSync, statSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";
import { INTRO_S, STATION_S, iterationStations, outroStart } from "../src/lib/python/iteration.ts";

const BASE = process.env.DW_BASE ?? "http://localhost:3100";
const OUT = resolve(process.env.DW_OUT ?? "docs/evidence/D/D14/py");
mkdirSync(OUT, { recursive: true });

const DUR_BY_CONCEPT = 24; /* the §6 standard band; each loop states its own */
const N_ELEMENTS = 5; /* the shared iteration schedule (py-loops' list) */
const BEATS = [
  { t: 1.0, tag: "begin" }, /* the intro: the pointer on element 0 */
  { t: 12.0, tag: "mid" }, /* the middle: a station holds, console grows */
  { t: 22.0, tag: "end" }, /* the end: the pass done, gliding home */
];
const FRAMES = [0, 3, 6, 9, 12, 15, 18, 21]; /* even times across the cycle */

/* the shared iteration schedule → a descriptive AR caption per frame */
const STATIONS = iterationStations(N_ELEMENTS);
const HOME = outroStart(N_ELEMENTS);
function phaseCaption(t) {
  if (t < INTRO_S) return "البداية: المؤشر على العنصر الأول";
  const st = STATIONS.find((s) => t >= s.at && t < s.until);
  if (st) return `المحطة ${st.index + 1}: يُقرأ ثم يُطبع`;
  if (t < HOME + 3.6) return "نهاية المرور: عودة المؤشر للبداية";
  return "الدورة تبدأ من جديد";
}

/* per-concept strip captions (AR, from each rebuild's beat schedule)
   and the three full-viewport beats {t, tag} */
const STRIP_S = [0, 3, 6, 9, 12, 15, 18, 21];
const CONCEPT_BEATS = {
  "py-loops": { caps: null, beats: [{ t: 1, tag: "begin" }, { t: 12, tag: "mid" }, { t: 18, tag: "end" }] }, /* t=18: all five outputs shown (Director 07:58) */
  "py-functions": {
    caps: [
      "النداء جاهز: الوسيطة «سارة» تنتظر",
      "الوسيطة تغطس إلى داخل الآلة",
      "الربط: name تأخذ قيمتها في الإطار",
      "سطر return يظهر ويبدأ التركيب",
      "return يطلق القيمة من الفتحة",
      "النتيجة «أهلًا سارة» تهبط عند النداء",
      "قيمة النداء ظاهرة والآلة تسكن",
      "النتيجة ذابت: الآلة تنتظر النداء التالي",
    ],
    beats: [{ t: 1, tag: "begin" }, { t: 12, tag: "mid" }, { t: 22, tag: "end" }],
  },
  "py-tuples": {
    caps: [
      "البداية: القيم منفصلة والأقواس مفتوحة",
      "التعبئة: القيم تتوارد إلى الصف",
      "مجمّد: الأقواس أُغلقت والقفل أشتعل",
      "التفريغ: الصف يفتح قيمه على الأسماء",
      "الاسم الثاني y يستقبل قيمته",
      "الاسم الثالث z يستقبل قيمته",
      "نهاية الدورة: القيم تترك الأسماء",
      "الراحة: القيم عادت منفصلة كأول إطار",
    ],
    beats: [{ t: 1, tag: "begin" }, { t: 6, tag: "mid" }, { t: 22, tag: "end" }],
  },
  "py-dicts": {
    caps: [
      "البداية: القاموس كامل، كل مفتاح مع قيمته",
      "طلب المفتاح «المدينة» عند بوابة المقارنة",
      "الزوج الأول يُقارن: الاسم ≠ المدينة",
      "لا تطابق عند الزوج الأول — ينتقل المسح",
      "تطابق! المسح يتوقف عند الزوج المطابق",
      "القيمة تعود إلى بوابة المقارنة",
      "القراءة تثبت: المدينة → الرياض",
      "النهاية: الخزانة عادت كاملة — حلقة مغلقة",
    ],
    beats: [{ t: 1, tag: "begin" }, { t: 11, tag: "mid" }, { t: 22, tag: "end" }],
  },
  "py-oop": {
    caps: [
      "لحظة الولادة: الكائن يظهر من الصنف",
      "الكائن يتدحرج حاملًا اسمه وبطاريته",
      "النداء يُكتب: r1.speak()",
      "المكبس يهبط ليصل النداء إلى الكائن",
      "شرارة النداء: الجسم يقرأ self فينطق",
      "انتهى الجسم: الأثر يُختم في الكائن",
      "البطارية صارت 90: حالة الكائن تغيّرت",
      "الكائن المتغيّر يرتاح ثم تُعاد الدورة",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 12, tag: "mid" }, { t: 21, tag: "end" }],
  },
};

const browser = await chromium.launch();
let bad = 0;

for (const concept of process.argv.slice(2)) {
  const cfg = CONCEPT_BEATS[concept] ?? { caps: null, beats: BEATS };
  const capFor = (t, i) => (cfg.caps ? cfg.caps[i] : phaseCaption(t));
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/ar/python/${concept}?mode=loop`, { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const accept = page.locator(".terms-accept");
  if (await accept.isVisible().catch(() => false)) { await accept.click(); await page.waitForTimeout(250); }
  const svg = page.locator("svg").filter({ has: page.locator("animate, animateMotion") }).first();
  await svg.waitFor({ state: "visible", timeout: 30000 });
  await page.waitForTimeout(1000);

  /* pause the SMIL clock once, then seek per frame */
  await page.evaluate(() => {
    const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animate, animateMotion"));
    s.pauseAnimations();
  });
  for (let i = 0; i < FRAMES.length; i++) {
    await page.evaluate((t) => {
      const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animate, animateMotion"));
      s.setCurrentTime(t);
    }, FRAMES[i]);
    await page.waitForTimeout(250);
    await svg.screenshot({ path: resolve(OUT, `strip-f${i}.png`) });
  }
  await ctx.close();

  /* montage: one row of 8 frames with captions (rendered HTML) */
  const rows = FRAMES.map((t, i) => `<figure><img src="strip-f${i}.png"><figcaption>t=${t}s — ${capFor(t, i)}</figcaption></figure>`).join("");
  writeFileSync(
    resolve(OUT, "strip.html"),
    `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#fff;font-family:sans-serif}
main{display:flex;gap:2px}figure{margin:0}img{width:179px;display:block}
figcaption{font-size:9px;padding:2px;text-align:center;direction:rtl}</style>
<main>${rows}</main>`,
  );
  const b2 = await browser.newContext({ viewport: { width: 1456, height: 220 } });
  const p2 = await b2.newPage();
  await p2.goto(`file://${resolve(OUT, "strip.html")}`);
  await p2.waitForTimeout(500);
  await p2.screenshot({ path: resolve(OUT, `${concept}-loop-strip.png`), fullPage: true });
  await b2.close();
  for (let i = 0; i < FRAMES.length; i++) unlinkSync(resolve(OUT, `strip-f${i}.png`));
  unlinkSync(resolve(OUT, "strip.html"));
  console.log(`  ${concept}-loop-strip.png (8 frames, ${FRAMES[0]}–${FRAMES[7]}s of ${DUR_BY_CONCEPT}s)`);

  /* full 390×844 viewport page shots at the concept's three beats */
  const ctx3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page3 = await ctx3.newPage();
  for (const { t, tag } of cfg.beats) {
    await page3.goto(`${BASE}/ar/python/${concept}?mode=loop`, { waitUntil: "networkidle" });
    await page3.waitForTimeout(600);
    const accept3 = page3.locator(".terms-accept");
    if (await accept3.isVisible().catch(() => false)) { await accept3.click(); await page3.waitForTimeout(250); }
    await page3.evaluate((tt) => {
      const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animate, animateMotion"));
      s.pauseAnimations();
      s.setCurrentTime(tt);
    }, t);
    await page3.waitForTimeout(500);
    const name = `${concept}-loop-ar-390-${tag}.png`;
    const file = resolve(OUT, name);
    await page3.screenshot({ path: file }); /* the FULL 390×844 viewport */
    const buf = readFileSync(file);
    const w = buf.readUInt32BE(16);
    const h = buf.readUInt32BE(20);
    const kb = Math.round(statSync(file).size / 1024);
    const ok = w === 390 && h === 844 && kb > 30;
    if (!ok) bad++;
    console.log(`  ${ok ? "✓" : "✗"} ${name} ${w}×${h} ${kb}KB @ t=${t}s`);
  }
  await ctx3.close();
}

await browser.close();
if (bad) {
  console.error(`✗ ${bad} shot(s) failed the 390×844 full-viewport law`);
  process.exit(1);
}
console.log("D14-py evidence done");
