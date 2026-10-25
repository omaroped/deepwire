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
      "الوسيطة \"سارة\" تنتظر عند النداء",
      "الوسيطة تغوص في قمع الآلة",
      "الإطار يفتح: name = \"سارة\"",
      "الجسم يعمل والقيمة تتكوّن داخله",
      "القيمة اكتملت والآلة ترميها الآن",
      "القيمة \"أهلًا سارة\" حطّت عند النداء",
      "النتيجة تثبت ثم تخمد الدورة",
      "الوسيطة عادت — دورة جديدة تبدأ",
    ],
    beats: [{ t: 1, tag: "begin" }, { t: 10, tag: "mid" }, { t: 21.5, tag: "end" }],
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
      "البداية: القاموس كامل في أدراجه",
      "المفتاح «المدينة» يصل إلى البوابة",
      "hash يحسب: القفزة المباشرة إلى الودج",
      "قفزة واحدة: زوج واحد يُسأل فقط",
      "القيمة «الرياض» تعود من الودج",
      "القراءة تثبت: المدينة → الرياض",
      "القاموس عاد كاملًا — حلقة مغلقة",
      "النهاية: المسرح يصفو لبيعة جديدة",
    ],
    beats: [{ t: 1, tag: "begin" }, { t: 7, tag: "mid" }, { t: 12, tag: "end" }],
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
  "py-conditions": {
    caps: [
      "الرمز مسلَّح عند مدخل المفترق",
      "الشرط يُقيَّم: المصباح يضيء أخضر",
      "قيمة 95 تفتح مسلك كتلة True",
      "جسم if يعمل: الناتج يرسو في كتلته",
      "قيمة 42: المصباح يُقيَّم من جديد",
      "الحكم كاذب: مسلك else يُفتح",
      "جسم else يعمل: الناتج يرسو في كتلته",
      "المفترق يُصفَّى والرمز يعود للبداية",
    ],
    beats: [{ t: 1, tag: "begin" }, { t: 6, tag: "mid" }, { t: 18, tag: "end" }],
  },
  "py-exceptions": {
    caps: [
      "try يعمل: السطر الخطير مضيء",
      "التنفيذ يسير داخل try بسلام",
      "آخر لحظة قبل raise",
      "raise يرفع الخطأ: القفزة إلى except",
      "except تلقفت الخطأ: المعالج يعمل",
      "النتيجة الآمنة n = 0 في مكانها",
      "finally يُغلق دائمًا بعد الإنقاذ",
      "المسرح يعود كما بدأ: try ينتظر",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 9, tag: "mid" }, { t: 15, tag: "end" }],
  },
  "py-files": {
    caps: [
      "with يفتح الملف والمقبض مفتوح",
      "f.write ينطلق: السطر يعبر نحو الملف",
      "السطر وصل — المحتوى موجود في الملف",
      "القراءة تبدأ والمقبض ما زال ماسكًا",
      "f.read أعاد السطر — ظهر في الخرج",
      "السطر قُرئ كاملًا والخرج ثابت",
      "with يخرج — المقبض يعود إلى البرنامج",
      "الملف أُغلق — الدورة تبدأ من جديد",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 12, tag: "mid" }, { t: 18, tag: "end" }],
  },
  "py-lists": {
    caps: [
      "الرف يبدأ بثلاث خلايا مفهرسة",
      "append يستعد لزرع خلية في النهاية",
      "هبطت الخلية في الفهرس 3 والطول 4",
      "القائمة كلها ترتاح وقد كبرت",
      "pop يحضّر لرفع الخلية الأخيرة",
      "ارتفت الخلية وعاد الطول 3",
      "الرف في حالته الأولى",
      "النهاية تطابق البداية",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 9, tag: "mid" }, { t: 18, tag: "end" }],
  },
  "py-modules": {
    caps: [
      "الرف فارغ: الأدوات ما زالت في الوحدة",
      "import يفتح البوابة والأسماء تعبر",
      "آخر اسم يهبط: الرف يحمل math.floor",
      "البرنامج يكتب النداء math.sqrt(16)",
      "البحث في الرف: math.sqrt تعمل الآن",
      "النتيجة 4.0 استقرت في البرنامج",
      "النتيجة ترتاح قبل أن تخمد الدورة",
      "الرف فارغ ثانيةً: الدورة تبدأ من جديد",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 10, tag: "mid" }, { t: 15, tag: "end" }],
  },
  "py-sets": {
    caps: [
      "المجموعة فارغة والقائمة تنتظر عند الباب",
      "3 و 7 داخلان: المجموعة تكبر قيمةً قيمة",
      "بين الوصولين: المجموعة مستقرة عند قيمتين",
      "النسخة الثانية من 3 تطرق باب المجموعة",
      "رُفضت: موجود من قبل — لا نسخة ثانية",
      "اكتملت المجموعة: {3, 7, 9} بلا تكرار",
      "الفحص يؤكد: 3 داخل المجموعة مرة واحدة",
      "المجموعة تُفرَغ لتبدأ دورةً جديدة",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 11, tag: "mid" }, { t: 18, tag: "end" }],
  },
  "py-types": {
    caps: [
      "منصة الفحص جاهزة والاسم x بلا قيمة",
      "القيمة 17 تتقدم نحو منصة الفحص",
      "type(x) تقرأ النوع من القيمة: int",
      "شارة int على القيمة لا على الاسم",
      "قيمة جديدة من نوع آخر تقف على المنصة",
      "type(x) تقرأ النوع من القيمة: str",
      "النوع صفة القيمة والاسم لا يلبس شارة",
      "المنصة تصفو لتبدأ دورة جديدة",
    ],
    beats: [{ t: 3, tag: "begin" }, { t: 8, tag: "mid" }, { t: 16, tag: "end" }],
  },
  "py-operators": {
    caps: [
      "المرحلة فارغة: الآلة تنتظر معاملين",
      "المعاملان 7 و3 يتدحرجان إلى صينيتهما",
      "النتيجة 10 تقفز من فم الآلة",
      "النتيجة تستقر في خانتها: 7 + 3 = 10",
      "تقييم ثانٍ: المعاملان 6 و4 يتدحرجان",
      "الآلة تبتلع 6 و4 والترس يدور",
      "النتيجتان تستقران معًا: 10 و24",
      "المسرح يمسح نفسه ليعود إلى البداية",
    ],
    beats: [{ t: 2, tag: "begin" }, { t: 6, tag: "mid" }, { t: 16, tag: "end" }],
  },
  "py-libraries": {
    caps: [
      "البرنامج صامت — الحاجة لم تظهر بعد",
      "الحاجة تظهر: r = ?(url) ينقص المكتبة",
      "الشريحة تصل عبر pip نحو البيئة",
      "import requests: الأداة حطّت في البيئة",
      "النداء: r = requests.get(url)",
      "الآلة الجاهزة تعمل الآن",
      "الجواب: <Response [200]> استقر",
      "الشريحة تعود خفيةً — دورة جديدة",
    ],
    beats: [{ t: 2, tag: "begin" }, { t: 6, tag: "mid" }, { t: 17, tag: "end" }], /* mid = the REACH: the package visibly threads pip (ORDERS 14:36 #2) */
  },
  "py-variables": {
    caps: [
      "المسرح صامت — الصندوقان ينتظران",
      "x = 5: القيمة تستقر في الصندوق",
      "القراءة: x تعطي 5",
      "x = 7: القيمة القديمة تغادر بصريًا",
      "القيمة الجديدة تستقر بعد اختفاء القديمة",
      "y = x: القيمة نفسها تصل إلى y",
      "الاسمان يحملان القيمة نفسها",
      "المسرح يهدأ — دورة جديدة تبدأ",
    ],
    /* frames catch the lifecycle: quiet, create, read, MID-DRIFT (10.5),
       the 7 settled, the copy landed, bindY active, rest */
    frames: [0, 3, 7, 10.5, 12.5, 15, 17.5, 21],
    beats: [{ t: 2, tag: "begin" }, { t: 11, tag: "mid" }, { t: 17, tag: "end" }], /* mid = the DRIFT: the old value visibly leaves the box */
  },
};

const browser = await chromium.launch();
let bad = 0;

for (const concept of process.argv.slice(2)) {
  const cfg = CONCEPT_BEATS[concept] ?? { caps: null, beats: BEATS };
  const FRAMES_C = cfg.frames ?? FRAMES; /* per-concept frame times (the lifecycle's movers) */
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
  for (let i = 0; i < FRAMES_C.length; i++) {
    await page.evaluate((t) => {
      const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animate, animateMotion"));
      s.setCurrentTime(t);
    }, FRAMES_C[i]);
    await page.waitForTimeout(250);
    await svg.screenshot({ path: resolve(OUT, `strip-f${i}.png`) });
  }
  await ctx.close();

  /* montage: one row of 8 frames with captions (rendered HTML) */
  const rows = FRAMES_C.map((t, i) => `<figure><img src="strip-f${i}.png"><figcaption>t=${t}s — ${capFor(t, i)}</figcaption></figure>`).join("");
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
  console.log(`  ${concept}-loop-strip.png (${FRAMES_C.length} frames, ${FRAMES_C[0]}–${FRAMES_C[FRAMES_C.length - 1]}s of ${DUR_BY_CONCEPT}s)`);

  /* full 390×844 viewport page shots at the concept's three beats,
     AR and EN (ORDERS 14:36: the EN evidence gap) */
  for (const lang of ["ar", "en"]) {
    const ctx3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page3 = await ctx3.newPage();
    for (const { t, tag } of cfg.beats) {
      await page3.goto(`${BASE}/${lang}/python/${concept}?mode=loop`, { waitUntil: "networkidle" });
      await page3.waitForTimeout(600);
      const accept3 = page3.locator(".terms-accept");
      if (await accept3.isVisible().catch(() => false)) { await accept3.click(); await page3.waitForTimeout(250); }
      await page3.evaluate((tt) => {
        const s = [...document.querySelectorAll("svg")].find((v) => v.querySelector("animate, animateMotion"));
        s.pauseAnimations();
        s.setCurrentTime(tt);
      }, t);
      await page3.waitForTimeout(500);
      const name = `${concept}-loop-${lang}-390-${tag}.png`;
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
}

await browser.close();
if (bad) {
  console.error(`✗ ${bad} shot(s) failed the 390×844 full-viewport law`);
  process.exit(1);
}
console.log("D14-py evidence done");
