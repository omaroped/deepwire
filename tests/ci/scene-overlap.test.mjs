/*
 * SCENE OVERLAP GATE — the automatic overlap law (ORDERS 2026-10-26
 * 15:07 Berlin #2, w4 P0). Replaces eyeballing with a machine check:
 *
 *   For every networking phone scene (the *-scene-mobile-steps.tsx
 *   compositions that render below 640 px — i.e. the 390 phone path),
 *   at AR and EN, take the bounding box of every resolvable TEXT node
 *   (Lbl / Chip label) and the box of every icon, chip body and device
 *   glyph, and fail on any intersection that is not explicitly
 *   allow-listed in ALLOWED below.
 *
 *   Run: bun tests/ci/scene-overlap.test.mjs
 *
 * HOW (no browser): the scene laws in this repo are source-based —
 * there is no jsdom/resvg harness in the test stack (checked before
 * building: zero imports of either across tests/ and scripts/). This
 * gate follows the same zero-browser constraint with a static
 * geometry extractor:
 *   - parse the authored, LITERAL coordinates of each MStep component
 *     (the phone compositions author explicit x/y/size/w/h — the same
 *     literals the per-scene laws already pin);
 *   - resolve `{L.key}` children against the scene's own labels module
 *     (imported directly, both locales — bun runs TS natively);
 *   - box models mirror the shared primitives exactly: Lbl (anchor +
 *     per-script advance model), Chip (explicit w/h or measured+22),
 *     Check/Cross (r=11 · size/18 + stroke), Device (per-kind extents
 *     × scale, from devices.tsx), plus the scene-local glyphs
 *     (MSnoop/MWrapped/MBrowser/MPadlock/MSwatch) in LOCAL_GLYPHS.
 *   - a pair only fails when the boxes intrude > TOL units into each
 *     other on BOTH axes; the metric model is an estimate, so noise
 *     is handled by the explicit allow-list — every entry carries a
 *     why + owner, and a stale entry is debt you can see (L21).
 *
 * RED-BEFORE / GREEN-AFTER (R7): the Director saw the vpn EN s4 check
 * icon covering the "w" of «wrapper removed» in the PNG (ORDERS 14:07).
 * The gate main-run green on today's tip (the open defect sits in
 * ALLOWED, owned by w2, removed when the icon moves), and --selftest
 * machine-checks the detector by re-running vpn with the allow-list
 * bypassed: it MUST fire on exactly that pair, for both locales. That
 * is the red-before proof; the green-after is w2's fix landing and the
 * ALLOWED entry being deleted (the entry text says so).
 *
 * SCOPE: the 10 networking phone scenes (the w2 lane where both
 * 12:07/14:07 misses happened). The py phone compositions author
 * geometry through computed helpers (wrapLines/lerp/flyerAt), so a
 * static extractor cannot model them honestly yet — extending the
 * gate to them is the declared follow-up, not silent scope. New
 * networking scenes are picked up automatically: the file list comes
 * from the filesystem, and a scene with too few resolvable sites
 * trips the coverage floor below.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const NET = path.join(__dirname, "../../src/components/animations/networking");
const TOL = 4; /* units of required intrusion on BOTH axes */

/* ---------- scene discovery: every *-scene-mobile-steps.tsx ---------- */
const stepFiles = fs.readdirSync(NET).filter((f) => f.endsWith("-scene-mobile-steps.tsx")).sort();

/* ---------- scene-local glyph box models (local units, half-extents around the anchor) ----------
 * Read from each component definition; {dx,dy} shifts the box center off the anchor. */
const LOCAL_GLYPHS = {
  vpn: {
    MSnoop: { hw: 22 * 1.9 + 1.5, hh: 14 * 1.9 + 1.5 }, /* ellipse rx22 ry14, scale 1.9 */
    MWrapped: { hw: 34 * 1.7 + 1.5, hh: 17 * 1.7 + 1.5 }, /* 68×34 rect, scale 1.7 */
  },
  "http-https": {
    /* MBrowser is a CARD (a browser window: URL bar + body live inside it
     * by design — the same class as the rect cards, which are not
     * targets). Its icon-part MPadlock IS a target. */
    MPadlock: { hw: 9.2 * 2 + 1.5, hh: 13 * 2 + 1.5 }, /* 16×26 body+shackle, scale 2 */
  },
  ports: {
    MSwatch: { hw: 20, hh: 20 }, /* color swatch square (ports steps) */
  },
};

/* ---------- Device extents per kind (local units, from devices.tsx, + stroke pad) ---------- */
const DEVICE_EXTENTS = {
  pc: { hw: 23.5, hhTop: 21.5, hhBot: 27.5 },
  laptop: { hw: 31.5, hhTop: 21.5, hhBot: 21.5 },
  phone: { hw: 12.5, hhTop: 21.5, hhBot: 21.5 },
  server: { hw: 21.5, hhTop: 25.5, hhBot: 25.5 },
  router: { hw: 27.5, hhTop: 33.5, hhBot: 15.5 }, /* antenna tips reach -30·scale */
  switch: { hw: 27.5, hhTop: 13.5, hhBot: 13.5 },
  cloud: { hw: 29.5, hhTop: 24.5, hhBot: 23.5 },
  db: { hw: 19.5, hhTop: 23.5, hhBot: 21.5 },
  globe: { hw: 23.5, hhTop: 23.5, hhBot: 23.5 },
  robot: { hw: 23.5, hhTop: 30.5, hhBot: 13.5 },
};

/* ---------- the explicit allow-list (why + owner, or it does not belong here) ---------- */
/* text: the resolved string, or "L:<key>" when resolved through the labels module.
 * target: "<Kind>@<x>,<y>" for primitives, "<Local>@<x>,<y>" for scene glyphs. */
/* The vpn EN s4 entry (Check@604,172 ∩ «wrapper removed», ORDERS 14:07)
 * was DELETED per its own text: w2's fix landed (1b69c90 — Law 7c, icon
 * 590 / label 782, re-shot AR+EN). The red-before proof lives on in the
 * selftest below, which re-runs the detector on the documented rejected
 * geometry. */
const ALLOWED = [];

/* ---------- text metrics (calibrated estimates, not lies: the model is stated) ---------- */
const AR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
function textWidthUnits(s, size, weight) {
  let units = 0;
  const clean = s.replace(DIACRITICS, "");
  for (const ch of clean) {
    const c = ch.codePointAt(0);
    if (AR.test(ch)) units += 0.5; /* Arabic letters, connected forms */
    else if (ch === " ") units += 0.28;
    else if ("·:.,،؛".includes(ch)) units += 0.3;
    else if (c >= 48 && c <= 57) units += 0.56; /* digits */
    else units += weight >= 600 ? 0.56 : 0.53; /* Latin letters & rest */
  }
  return units * size;
}
function textBox(el) {
  const w = textWidthUnits(el.text, el.size, el.weight ?? 400);
  const halfH = (AR.test(el.text) ? 0.68 : 0.62) * el.size;
  let x1 = el.x - w / 2, x2 = el.x + w / 2;
  if (el.anchor === "start") { x1 = el.x; x2 = el.x + w; }
  else if (el.anchor === "end") { x1 = el.x - w; x2 = el.x; }
  return { x1, x2, y1: el.y - halfH, y2: el.y + halfH };
}

/* ---------- source parsing ---------- */
function stripBlockComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, "");
}

/* ---------- constant tables: scenes author geometry through named consts ----------
 * nat (and friends) place elements at M_PACKET_X-style constants imported from
 * sibling modules. One level of resolution: same-file `const NAME = 123|"str";`
 * plus simple `export const NAME = 123|"str";` in locally imported ./modules.
 * Computed values (objects, arrow fns, template strings) stay unresolved —
 * their sites are skipped and counted, never guessed. */
function collectConsts(slug, stepsSrc) {
  const num = new Map(), str = new Map();
  const scan = (src, re) => {
    for (const m of src.matchAll(re)) {
      if (m[2] != null) str.set(m[1], m[2]);
      else if (m[3] != null) num.set(m[1], Number(m[3]));
    }
  };
  scan(stepsSrc, /^const (\w+) = (?:"([^"]*)"|(-?\d+(?:\.\d+)?));/gm);
  for (const m of stepsSrc.matchAll(/import \{([^}]+)\} from "(\.\/[^".][^"]*)";/g)) {
    const names = m[1].split(",").map((s) => s.trim().split(" as ")[0].trim()).filter(Boolean);
    const modPath = path.join(NET, m[2] + ".ts");
    if (!fs.existsSync(modPath)) continue;
    const modSrc = stripBlockComments(fs.readFileSync(modPath, "utf8"));
    for (const n of names) {
      const def = modSrc.match(new RegExp(`^export const ${n} = (?:"([^"]*)"|(-?\\d+(?:\\.\\d+)?));`, "m"));
      if (!def) continue;
      if (def[1] != null) str.set(n, def[1]);
      else num.set(n, Number(def[2]));
    }
  }
  return { num, str };
}
function makeAttrNum(consts) {
  return (attrs, name) => {
    const m = attrs.match(new RegExp(`${name}=\\{?(-?\\d+(?:\\.\\d+)?)\\}?`));
    if (m) return Number(m[1]);
    const c = attrs.match(new RegExp(`${name}=\\{(\\w+)\\}`));
    if (c && consts.num.has(c[1])) return consts.num.get(c[1]);
    return null;
  };
}
function attrRaw(attrs, name) {
  const m = attrs.match(new RegExp(name + '=\\{?("[^"]*"|`[^`]*`|[^\\s/>]+)\\}?'));
  return m ? m[1] : null;
}

/* resolve a JSX child / label expression to a string for one locale,
 * or null when any part is a non-label expression (dynamic site) */
function resolveChild(raw, labels, locale, consts, ctx) {
  if (raw == null) return null;
  let s = raw;
  if (s.startsWith("{") && s.endsWith("}")) s = s.slice(1, -1);
  if (!s.includes("{")) return s.trim().length ? s.trim() : null; /* plain text */
  /* template / JSX expression: walk chunks */
  let out = "";
  /* split into literal and {expr} parts */
  const parts = [];
  let buf = "";
  let depth = 0;
  for (const ch of s) {
    if (ch === "{") { depth++; if (depth === 1) { if (buf.trim()) parts.push({ lit: buf }); buf = ""; continue; } }
    if (ch === "}") { depth--; if (depth === 0) { parts.push({ expr: buf }); buf = ""; continue; } }
    buf += ch;
  }
  if (buf.trim()) parts.push({ lit: buf });
  if (depth !== 0) return null;
  for (const p of parts) {
    if (p.lit != null) { out += p.lit.trim(); continue; }
    const e = p.expr.trim().replace(/^`|`$/g, "");
    /* a bare string-const identifier: label={PUB_IP} */
    const bareConst = e.match(/^(\w+)$/);
    if (bareConst && consts.str.has(bareConst[1])) {
      if (ctx) ctx.constKey = bareConst[1];
      out += consts.str.get(bareConst[1]);
      continue;
    }
    /* split the expression on template seams: `txt ${L.k} txt` */
    const segs = e.split(/\$\{/);
    let segOut = "";
    for (let i = 0; i < segs.length; i++) {
      let seg = segs[i];
      if (i > 0) {
        const close = seg.indexOf("}");
        if (close === -1) return null;
        segOut += resolveKey(seg.slice(0, close), labels, locale, consts);
        seg = seg.slice(close + 1);
      }
      /* a bare L.key segment, or literal text around it */
      const bare = seg.match(/^(?:\s*)L\.(\w+)(?:\s*)$/);
      if (bare) { segOut += resolveKey(bare[1], labels, locale, consts); continue; }
      const withKey = seg.split(/L\.(\w+)/);
      if (withKey.length > 1) {
        segOut += withKey[0].replace(/[`"]/g, "");
        for (let j = 1; j < withKey.length; j += 2) {
          segOut += resolveKey(withKey[j], labels, locale, consts);
          segOut += (withKey[j + 1] ?? "").replace(/[`"]/g, "");
        }
        continue;
      }
      const innerConst = seg.match(/^(\w+)$/);
      if (innerConst && consts.str.has(innerConst[1])) { segOut += consts.str.get(innerConst[1]); continue; }
      if (seg.replace(/[`"\s]/g, "").length) return null; /* unknown expression */
    }
    out += segOut;
  }
  return out.length ? out : null;
}
function resolveKey(key, labels, locale, consts) {
  const v = labels?.[locale]?.[key];
  if (typeof v !== "string") {
    if (consts?.str.has(key)) return consts.str.get(key);
    throw new SkipSite(`unresolved label key L.${key}`);
  }
  return v;
}
class SkipSite extends Error {}

function parseAttrs(attrSrc, labels, locale, consts) {
  const num = makeAttrNum(consts);
  const el = { locale };
  el.x = num(attrSrc, "x");
  el.y = num(attrSrc, "y");
  el.size = num(attrSrc, "size") ?? num(attrSrc, "fontSize");
  el.weight = num(attrSrc, "weight");
  el.scale = num(attrSrc, "scale");
  const anchor = attrRaw(attrSrc, "anchor");
  el.anchor = anchor ? anchor.replace(/["{}]/g, "") : "middle";
  el.kind = attrRaw(attrSrc, "kind");
  el.w = num(attrSrc, "w");
  el.h = num(attrSrc, "h");
  const labelRaw = attrRaw(attrSrc, "label");
  if (labelRaw != null) {
    const inner = labelRaw.replace(/^["{`]*/, "").replace(/["}`]*$/, "");
    try {
      const ctx = {};
      el.label = resolveChild(inner, labels, locale, consts, ctx);
      const keyMatch = inner.match(/L\.(\w+)/);
      el.labelKey = keyMatch ? keyMatch[1] : (ctx.constKey ?? null);
    } catch (e) {
      if (e instanceof SkipSite) el.label = null;
      else throw e;
    }
  }
  return el;
}

/* ---------- the extractor ---------- */
function extractScene(slug, stepsSrc, labels) {
  const src = stripBlockComments(stepsSrc);
  const consts = collectConsts(slug, stepsSrc);
  const stepRe = /^export function (\w+)\(/gm;
  const marks = [];
  let m;
  while ((m = stepRe.exec(src)) !== null) marks.push({ name: m[1], at: m.index });
  const steps = marks.map((mk, i) => ({
    name: mk.name,
    body: src.slice(mk.at, i + 1 < marks.length ? marks[i + 1].at : src.length),
  }));

  const report = { slug, steps: [], texts: 0, targets: 0, skipped: 0, findings: [] };
  const locals = LOCAL_GLYPHS[slug] ?? {};

  for (const step of steps) {
    const texts = [];
    const targets = [];
    const body = step.body;

    /* Lbl text sites (with children) */
    for (const mm of body.matchAll(/<Lbl\b([^>]*?)>([\s\S]*?)<\/Lbl>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      try {
        const ctxEn = {}, ctxAr = {};
        const en = resolveChild(mm[2], labels, "en", consts, ctxEn);
        const ar = resolveChild(mm[2], labels, "ar", consts, ctxAr);
        if (en == null || ar == null) { report.skipped++; continue; }
        if (el.x == null || el.y == null || el.size == null) { report.skipped++; continue; }
        const key = (mm[2].match(/L\.(\w+)/) || [])[1] ?? ctxEn.constKey ?? null;
        texts.push({ x: el.x, y: el.y, size: el.size, weight: el.weight, anchor: el.anchor, textEn: en, textAr: ar, key, where: `Lbl@${el.x},${el.y}` });
      } catch { report.skipped++; }
    }
    /* Chip: body box + its own label text (self-pair exempt) */
    for (const mm of body.matchAll(/<Chip\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      if (el.x == null || el.y == null) { report.skipped++; continue; }
      const boxes = {};
      const labelsByLoc = {};
      let sizeRef = null;
      for (const loc of ["en", "ar"]) {
        const e2 = parseAttrs(mm[1], labels, loc, consts);
        if (e2.label == null || e2.size == null) { boxes[loc] = null; continue; }
        const w = e2.w ?? Math.max(46, textWidthUnits(e2.label, e2.size, 500) + 22);
        const h = e2.h ?? 30;
        boxes[loc] = { x1: el.x - w / 2, x2: el.x + w / 2, y1: el.y - h / 2, y2: el.y + h / 2 };
        labelsByLoc[loc] = e2.label;
        sizeRef = e2.size;
      }
      if (!boxes.en && !boxes.ar) { report.skipped++; continue; }
      targets.push({ kind: "Chip", box: boxes.en ?? boxes.ar, boxAr: boxes.ar ?? boxes.en, desc: `Chip@${el.x},${el.y}` });
      if (boxes.en && boxes.ar) {
        texts.push({
          x: el.x, y: el.y, size: sizeRef, weight: el.weight, anchor: "middle",
          textEn: labelsByLoc.en, textAr: labelsByLoc.ar, key: el.labelKey,
          where: `Chip.label@${el.x},${el.y}`, selfTarget: `Chip@${el.x},${el.y}`,
        });
      }
    }
    /* Check / Cross icons */
    for (const mm of body.matchAll(/<(Check|Cross)\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[2], labels, "en", consts);
      if (el.x == null || el.y == null) { report.skipped++; continue; }
      const r = 11 * ((el.size ?? 18) / 18) + 1.5;
      targets.push({ kind: mm[1], box: { x1: el.x - r, x2: el.x + r, y1: el.y - r, y2: el.y + r }, desc: `${mm[1]}@${el.x},${el.y}` });
    }
    /* Device glyphs */
    for (const mm of body.matchAll(/<Device\b([^>]*?)\/>/g)) {
      const el = parseAttrs(mm[1], labels, "en", consts);
      if (el.x == null || el.y == null || !el.kind || !DEVICE_EXTENTS[el.kind]) { report.skipped++; continue; }
      const ext = DEVICE_EXTENTS[el.kind];
      const sc = el.scale ?? 1;
      targets.push({
        kind: "Device",
        box: { x1: el.x - ext.hw * sc, x2: el.x + ext.hw * sc, y1: el.y - ext.hhTop * sc, y2: el.y + ext.hhBot * sc },
        desc: `Device:${el.kind}@${el.x},${el.y}`,
      });
    }
    /* scene-local glyphs */
    for (const [name, model] of Object.entries(locals)) {
      const re = model.corner ? new RegExp(`<${name}\\b([^>]*?)/>`, "g") : new RegExp(`<${name}\\b([^>]*?)\\/>`, "g");
      for (const mm of body.matchAll(re)) {
        const el = parseAttrs(mm[1], labels, "en", consts);
        if (el.x == null || el.y == null) { report.skipped++; continue; }
        let box;
        if (model.corner) {
          const w = el.w ?? 300, h = el.h ?? 170;
          box = { x1: el.x, x2: el.x + w, y1: el.y, y2: el.y + h };
        } else {
          box = { x1: el.x - model.hw, x2: el.x + model.hw, y1: el.y - model.hh, y2: el.y + model.hh };
        }
        targets.push({ kind: name, box, desc: `${name}@${el.x},${el.y}` });
      }
    }

    report.texts += texts.length;
    report.targets += targets.length;

    /* pair check per locale */
    for (const loc of ["en", "ar"]) {
      for (const t of texts) {
        const tb = textBox({ ...t, text: loc === "en" ? t.textEn : t.textAr, anchor: t.anchor });
        for (const b of targets) {
          const gb = b.kind === "Chip" ? (loc === "en" ? b.box : b.boxAr ?? b.box) : b.box;
          if (t.selfTarget && t.selfTarget === b.desc) continue; /* a chip's own label sits on its body by design */
          const ox = Math.min(tb.x2, gb.x2) - Math.max(tb.x1, gb.x1);
          const oy = Math.min(tb.y2, gb.y2) - Math.max(tb.y1, gb.y1);
          if (ox > TOL && oy > TOL) {
            report.findings.push({
              scene: slug, step: step.name, locale: loc,
              text: t.key ? `L:${t.key}` : (loc === "en" ? t.textEn : t.textAr),
              target: b.desc, overlapX: Math.round(ox * 10) / 10, overlapY: Math.round(oy * 10) / 10,
            });
          }
        }
      }
    }
  }
  return report;
}

/* ---------- run all scenes ---------- */
const reports = [];
for (const f of stepFiles) {
  const slug = f.replace("-scene-mobile-steps.tsx", "");
  const src = fs.readFileSync(path.join(NET, f), "utf8");
  const labelsMatch = src.match(/from "\.\/([a-z-]+)-labels"/);
  ok(`${slug}: the steps file imports its labels module`, labelsMatch != null);
  if (!labelsMatch) continue;
  const exportName = slug.toUpperCase().replace(/-/g, "_") + "_SCENE_LABELS";
  const labelsMod = await import(path.join(NET, `${labelsMatch[1]}-labels.ts`));
  const labels = labelsMod[exportName];
  ok(`${slug}: labels export ${exportName} carries ar + en`, labels != null && typeof labels.ar === "object" && typeof labels.en === "object");
  if (!labels) continue;
  reports.push(extractScene(slug, src, labels));
}

/* ---------- apply the allow-list ---------- */
const allowedKeys = new Set(ALLOWED.map((a) => `${a.scene}|${a.step}|${a.locale}|${a.text}|${a.target}`));
const live = [];
for (const r of reports) for (const f of r.findings) {
  const key = `${f.scene}|${f.step}|${f.locale}|${f.text}|${f.target}`;
  if (!allowedKeys.has(key)) live.push(f);
}

/* ---------- the verdicts ---------- */
const totalTexts = reports.reduce((a, r) => a + r.texts, 0);
const totalTargets = reports.reduce((a, r) => a + r.targets, 0);
const totalSkipped = reports.reduce((a, r) => a + r.skipped, 0);
ok(`every networking phone scene parsed (${reports.length} files)`, reports.length >= 10);
ok(`the gate resolves real geometry: ${totalTexts} text sites × ${totalTargets} boxes (${totalSkipped} dynamic sites skipped)`, totalTexts >= 140 && totalTargets >= 50);
/* per-scene floors: a no-weakening ratchet pinned at the first green run
 * (nat resolves fewer sites — its table geometry rides computed helpers;
 * the skipped-site counter keeps that honest and visible). */
const FLOORS = {
  dhcp: { t: 10, b: 3 }, dns: { t: 15, b: 5 }, "http-https": { t: 12, b: 4 },
  "ip-address": { t: 10, b: 2 }, "mac-address": { t: 20, b: 7 }, nat: { t: 10, b: 2 },
  osi: { t: 7, b: 3 },
  ports: { t: 10, b: 3 }, "tcp-udp": { t: 7, b: 5 }, tls: { t: 18, b: 9 }, vpn: { t: 22, b: 10 },
};
/* osi floor (t:7): the tower's 14 rendered text sites ride ONE authored map
 * over labels.floors (the static extractor sees 1 dynamic site), and the
 * onion's ring tags are omitted on the phone — 26 u ring spacing cannot
 * carry the 38 u text floor; the tower's color match carries the mapping
 * (documented in osi VIEWED.md). Owner: w2, first green run 2026-10-26. */
for (const r of reports) {
  const f = FLOORS[r.slug] ?? { t: 8, b: 3 };
  ok(`${r.slug}: coverage floor (≥${f.t} texts, ≥${f.b} boxes) — got ${r.texts}/${r.targets}`, r.texts >= f.t && r.targets >= f.b);
}
for (const f of live) {
  ok(`OVERLAP ${f.scene} ${f.step} [${f.locale}]: «${f.text}» intrudes ${f.overlapX}×${f.overlapY}u into ${f.target} — not allow-listed`, false);
}
ok(`no un-allow-listed text×icon/chip/glyph intersection in any networking phone scene (AR+EN)`, live.length === 0);

/* ---------- selftest: the red-before proof (R7) ---------- */
/* The defect this gate was born from (vpn EN s4 Check ∩ «wrapper removed»,
 * ORDERS 14:07) is FIXED — Law 7c moved the icon to x=590 and the label to
 * x=782. The proof must not die with the defect: the selftest patches the
 * two constants back to the DOCUMENTED rejected geometry (icon 604 / label
 * 740 — the exact PNG the Director opened) and re-runs the detector on that
 * fixture. It MUST fire on the EN pair there, and MUST stay silent for the
 * AR string — «نُزع الغلاف» is shorter and clears the icon, so an AR firing
 * would be a model false positive. If the EN hit stops firing, the gate is
 * blind. A live EN firing would mean the fix regressed (the allow-list entry
 * is gone, so the main run would fail red too). */
{
  const vpnSrc = fs.readFileSync(path.join(NET, "vpn-scene-mobile-steps.tsx"), "utf8");
  const stale = vpnSrc
    .replace("<Check x={590} y={172}", "<Check x={604} y={172}")
    .replace("<Lbl x={782} y={172} size={38} weight={700} anchor=\"middle\" fill={GREEN}>", "<Lbl x={740} y={172} size={38} weight={700} anchor=\"middle\" fill={GREEN}>");
  ok(`selftest (fixture): the stale-geometry patch applied (icon 604 / label 740 — the ORDERS 14:07 PNG)`, stale !== vpnSrc && stale.includes("<Check x={604} y={172}") && stale.includes("<Lbl x={740} y={172}"));
  const labelsMod = await import(path.join(NET, "vpn-labels.ts"));
  const raw = extractScene("vpn", stale, labelsMod.VPN_SCENE_LABELS);
  const hit = (loc) => raw.findings.find((f) => f.step === "MStepUnwrap" && f.locale === loc && f.text === "L:wrapperRemoved" && f.target === "Check@604,172");
  ok(`selftest (red-before): the detector fires on the rejected vpn EN s4 geometry (Check 604 ∩ «wrapper removed», ORDERS 14:07 PNG)`, hit("en") != null);
  ok(`selftest (precision): the shorter AR string «نُزع الغلاف» clears the icon — no false positive`, hit("ar") == null);
  ok(`selftest (green-after): the live vpn scene has no Check ∩ «wrapper removed» finding in either locale (w2's Law-7c fix holds)`, ("en ar".split(" ")).every((loc) => reports.find((r) => r.slug === "vpn").findings.find((f) => f.step === "MStepUnwrap" && f.locale === loc && f.text === "L:wrapperRemoved" && f.target.startsWith("Check@")) == null));
}

console.log(`scene-overlap: ${reports.length} scenes · ${totalTexts} texts × ${totalTargets} boxes checked (AR+EN) · ${live.length} un-allow-listed overlap(s) · ${totalSkipped} dynamic sites skipped`);
const failed = failures();
if (failed > 0) {
  console.error(`scene-overlap: ✗ ${failed} failure(s)`);
  process.exit(1);
}
console.log("scene-overlap: ✓ all pairs clear or explicitly allow-listed (entries carry why+owner)");
process.exit(0);
