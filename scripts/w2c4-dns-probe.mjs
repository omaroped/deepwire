import { chromium } from "playwright";
const BASE = "http://127.0.0.1:3000";
const b = await chromium.launch();
for (const [w,h] of [[390,844],[360,740]]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, reducedMotion:"reduce" });
  const p = await ctx.newPage();
  await p.goto(`${BASE}/en/networking/dns?step=5`, { waitUntil:"load", timeout:45000 });
  await p.waitForSelector("svg", { timeout:20000 }).catch(()=>{});
  await p.waitForTimeout(2500);
  const out = await p.evaluate(() => {
    const stage = [...document.querySelectorAll("svg")].find(s => ["0 0 960 540","0 0 390 680"].includes((s.getAttribute("viewBox")||"").replace(/\s+/g," ")) && s.getBoundingClientRect().width > 80);
    if (!stage) return { err: "no stage" };
    const texts = [...stage.querySelectorAll("text")].filter(t => (t.textContent||"").trim() && t.getBoundingClientRect().width > 1.5).map(t => { const r = t.getBoundingClientRect(); return { s:(t.textContent||"").trim().slice(0,32), x:+r.x.toFixed(0), y:+r.y.toFixed(0), w:+r.width.toFixed(0), h:+r.height.toFixed(0) }; });
    const paths = [...stage.querySelectorAll("path,line,polyline,circle,ellipse")].filter(el => { const cs = getComputedStyle(el); return cs.stroke && cs.stroke !== "none" && parseFloat(cs.strokeWidth||"0") > 0 && !el.closest("defs"); }).map(el => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); let len=0; try{len=el.getTotalLength();}catch{} return { tag: el.tagName.toLowerCase(), sw:+(+cs.strokeWidth).toFixed(1), x:+r.x.toFixed(0), y:+r.y.toFixed(0), w:+r.width.toFixed(0), h:+r.height.toFixed(0), len:+len.toFixed(0) }; });
    return { vb: stage.getAttribute("viewBox"), texts, paths };
  });
  console.log(`=== dns s5 @${w} ===`, JSON.stringify(out, null, 1).slice(0, 3000));
  await ctx.close();
}
await b.close();
