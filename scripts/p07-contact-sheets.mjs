// Q5.7 contact sheets — one grid image per course: rows=concepts, cols=[ar-1440, en-1440]
import { chromium } from "playwright";
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
const SHOTS = "/home/z/my-project/upload/peers/sweep";
const OUT = "/home/z/my-project/docs/qa/sheets";
mkdirSync(OUT, { recursive: true });
const courses = {
  robotics: { ids: ["rb-origins","rb-laws","rb-architectures","rb-perception","rb-localization","rb-cognition","rb-middleware","rb-industrial","rb-distributed","rb-questions","rb-scaling","rb-see-think-act","rb-service","rb-timeline","rb-transparency"] },
  networking: { ids: ["dns","dhcp","firewall","http-https","ip-address","mac-address","nat","osi","packets","ports","router-switch","subnetting","tcp-udp","tls","vpn"] },
  python: { ids: ["py-variables","py-types","py-operators","py-conditions","py-loops","py-functions","py-lists","py-dicts","py-tuples","py-sets","py-oop","py-modules","py-files","py-exceptions","py-libraries"] },
  drones: { ids: ["dr-anatomy","dr-battery","dr-brushless","dr-build-to-fly","dr-control-modes","dr-esc-pwm","dr-flight-controller","dr-flight-time","dr-four-forces","dr-gcs","dr-power-grid","dr-propulsion-choice","dr-quad-dynamics","dr-radio-link","dr-rc-chain","dr-sky-conditions","dr-types"] },
};
const shot = (id, lang) => `${SHOTS}/shots-${id}/${id}-${lang}-1440.png`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 3000, height: 1000 } });
for (const [course, { ids }] of Object.entries(courses)) {
  const cells = ids.map(id => {
    const ar = shot(id, "ar"), en = shot(id, "en");
    return `<div class="row"><div class="lbl">${id}</div><img src="${ar}"><img src="${en}"></div>`;
  }).join("\n");
  const html = `<!doctype html><html><head><style>
    body{margin:0;background:#fff;font:13px sans-serif}
    .hdr{position:sticky;top:0;background:#111;color:#fff;padding:8px 12px;font-size:20px;font-weight:700}
    .row{display:grid;grid-template-columns:220px 1fr 1fr;gap:6px;padding:4px 8px;border-bottom:1px solid #ddd;align-items:start}
    .lbl{font-weight:700;padding-top:120px}
    img{width:100%;border:1px solid #ccc}
  </style></head><body><div class="hdr">DeepWire Q5.7 contact sheet — ${course} (${ids.length} concepts × ar|en @1440)</div>${cells}</body></html>`;
  writeFileSync(`/tmp/sheet-${course}.html`, html);
  await page.goto(`file:///tmp/sheet-${course}.html`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const path = `${OUT}/q57-${course}.png`;
  await page.screenshot({ path, fullPage: true });
  console.log("sheet", path);
}
await browser.close();
console.log("SHEETS_DONE");
