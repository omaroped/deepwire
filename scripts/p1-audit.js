(() => {
  const vw = document.documentElement.clientWidth;
  const res = { vw, hscroll: document.documentElement.scrollWidth > vw + 1, tinyDom: [], tinySvg: 0, svgSample: "", eb: /حدث خطأ ما|went wrong|Something went wrong/i.test(document.body.innerText) };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (w.nextNode()) {
    const node = w.currentNode;
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) continue;
    if (el.closest("svg")) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const fs = parseFloat(cs.fontSize);
    if (fs < 12) res.tinyDom.push(fs + ":" + (node.textContent || "").trim().slice(0, 18));
  }
  let dwg = 0;
  document.querySelectorAll("svg text").forEach((t) => {
    const svg = t.ownerSVGElement;
    if (!svg) return;
    const vb = svg.viewBox && svg.viewBox.baseVal;
    const box = svg.getBoundingClientRect();
    const scale = vb && vb.width ? box.width / vb.width : 1;
    if (!scale) return;
    const eff = parseFloat(getComputedStyle(t).fontSize) * scale;
    const r = t.getBoundingClientRect();
    if (!r.width || !r.height) return;
    if (eff < 12) {
      const txt = (t.textContent || "").trim();
      if (/^DWG /.test(txt)) { dwg++; return; }
      res.tinySvg++;
      if (!res.svgSample || eff < parseFloat((res.svgSample.split("@")[1] || "99"))) res.svgSample = txt.slice(0, 20) + "@" + eff.toFixed(1);
    }
  });
  res.dwg = dwg;
  res.tinyDom = res.tinyDom.slice(0, 4);
  return JSON.stringify(res);
})()
