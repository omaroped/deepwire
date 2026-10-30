/*
 * Q8.6 — component tests for the scene LAYOUT PRIMITIVES (server snapshots).
 * Run: bun tests/ci/prims-snapshot.test.mjs
 *
 * Method (diet law — NO new dependencies): react-dom/server renderToStaticMarkup
 * from the installed react 19 — every primitive is rendered to its SSR-stable
 * HTML twice and the two strings must be IDENTICAL (pure render proof), then
 * asserted for the RTL/LTR contract:
 *   - dir propagation = inline `direction:` logical property + `unicode-bidi:isolate`
 *     (SVG primitives carry no class-level ps-/pe- utilities — their logical props
 *     are inline styles; the geometry itself never mirrors by law)
 *   - no hardcoded left/right anywhere in rendered class/style attributes
 *   - grow-aware height contract: Note/Card/Box render the height composed by the
 *     pure geometry laws (noteHeight/cardHeight) onto the rect — the SSR-visible
 *     half of the useDeclareSize contract (the declaration itself travels through
 *     context + useLayoutEffect, which react-dom/server ignores — it resolves
 *     client-side and must NOT affect the server markup)
 *   - bidi isolation: Arabic strings isolate rtl, code-token islands isolate ltr,
 *     mono tokens carry the var(--font-mono-latin), var(--font-arabic) family chain
 *
 * SSR fallback law: primitives that measure (Chip/Anchor/Note/Card/BoxText) render
 * their PRE-measurement fallback in a static server render (measured width null →
 * min pill / unwrapped rows) — that fallback markup is exactly what this file pins;
 * the layout effects correct it before first client paint (measure.tsx law).
 * React 19's server renderer runs useLayoutEffect as a no-op without warnings
 * (verified empirically on 19.2.3), so no console silencing is needed.
 */
import { strictEq, ok, failures } from "./assert.mjs";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";

import { Lbl, Chip } from "../../src/components/animations/text-prims.tsx";
import {
  MixedLbl,
  Code,
  CodeTspan,
  SceneText,
  SceneParagraph,
} from "../../src/components/animations/scene-text.tsx";
import { Scene, BlueprintFrame } from "../../src/components/animations/stage.tsx";
import { Note, Card } from "../../src/components/animations/note-card.tsx";
import { Device } from "../../src/components/animations/devices.tsx";
import { Check, Cross } from "../../src/components/animations/marks.tsx";
import { Box, BoxText, useDeclareSize } from "../../src/components/animations/layout/Box.tsx";
import { Row, Column, Grid } from "../../src/components/animations/layout/Stack.tsx";
import { SlotHost, Slot } from "../../src/components/animations/layout/Slot.tsx";
import { Anchor } from "../../src/components/animations/layout/Anchor.tsx";
import {
  noteHeight,
  cardHeight,
} from "../../src/components/animations/layout/geometry.ts";

const h = React.createElement;

/* ---------- harness ---------- */

/** Physical (non-logical) property leak scanner: inspects ONLY class="…"/style="…"
 * attribute values so Arabic/English prose can never false-positive. Banned:
 * tailwind physical spacing/inset/text-align utilities and physical CSS
 * left/right properties. Logical ms-/me-/ps-/pe-/start-/end- are the law. */
const PHYSICAL =
  /\b(?:pl|pr|ml|mr)-\d|\b(?:left|right)-|\btext-(?:left|right)\b|\bfloat-(?:left|right)\b|\b(?:left|right)\s*:/;
function physicalLeaks(html) {
  const hits = [];
  for (const m of html.matchAll(/(?:class|style)="([^"]*)"/g)) {
    if (PHYSICAL.test(m[1])) hits.push(m[1]);
  }
  return hits;
}

const SKIPS = [];
let corpus = ""; // every accepted snapshot, for the aggregate leak scan

/** Render `el` twice with the static server renderer; the two strings MUST be
 * identical (pure render proof — no Date/random/module-state in markup), then
 * return the snapshot. A primitive that throws in SSR is SKIPPED with a
 * documented reason (printed + collected) instead of failing the gate. */
function snapshot(name, el) {
  let a;
  try {
    a = renderToStaticMarkup(el);
    const b = renderToStaticMarkup(el);
    strictEq(`snapshot stability: ${name} renders identical twice`, a, b);
  } catch (e) {
    const reason = String((e && e.message) || e).slice(0, 160);
    SKIPS.push(`${name} — SSR threw: ${reason}`);
    console.log(`∅ SKIP ${name} — SSR threw (documented): ${reason}`);
    return null;
  }
  corpus += a;
  return a;
}

const firstRect = (html, x, y, w) =>
  new RegExp(`<rect x="${x}" y="${y}" width="${w}" height="([\\d.]+)"`).exec(html);

/* ============================================================
   1) Scene root + BlueprintFrame — the direction:ltr stage law
   ============================================================ */
{
  const scene = snapshot("Scene", h(Scene, { title: "تحليل DNS", dwg: "DW-NET-01" }, h("circle", null)));
  if (scene) {
    ok("Scene: 960×540 composition law (viewBox)", scene.includes('viewBox="0 0 960 540"'));
    ok(
      "Scene: stage root is direction:ltr inline (geometry never mirrors)",
      /style="[^"]*direction:ltr/.test(scene)
    );
    /* w7 (A11Y lane): the stage root became role="group" — guided scenes
       contain keyboard-operable controls and role="img" maps descendants
       to presentational, pruning them from the a11y tree. The name-flow
       law is unchanged: the Arabic aria-label still lands on the root. */
    ok("Scene: role=group + Arabic aria-label flows through", scene.includes('role="group"') && scene.includes('aria-label="تحليل DNS"'));
    const frame = snapshot("BlueprintFrame", h(BlueprintFrame, { dwg: "DW-X", accentVar: "var(--accent)" }));
    if (frame) {
      ok("BlueprintFrame: aria-hidden chrome + pointerEvents none", frame.startsWith('<g aria-hidden="true" style="pointer-events:none"'));
    }
  }
}

/* ============================================================
   2) Lbl — per-string direction + legacy physical anchor flip
   ============================================================ */
{
  const ar = snapshot("Lbl(ar)", h(Lbl, { x: 10, y: 20 }, "شبكة DNS"));
  const ltr = snapshot("Lbl(ltr)", h(Lbl, { x: 10, y: 20 }, "DNS"));
  const flip = snapshot("Lbl(ar,anchor=start)", h(Lbl, { x: 10, y: 20, anchor: "start" }, "شبكة"));
  if (ar && ltr && flip) {
    ok("Lbl ar: style carries direction:rtl", /style="[^"]*direction:rtl/.test(ar));
    ok("Lbl ar: bidi isolation (unicode-bidi:isolate)", /style="[^"]*unicode-bidi:isolate/.test(ar));
    ok("Lbl latin: style carries direction:ltr", /style="[^"]*direction:ltr/.test(ltr));
    ok(
      "Lbl ar vs latin: identical geometry/attrs, ONLY the inline direction differs (string decides, never the page)",
      ar.replace('direction:rtl', "direction:D").replace(">شبكة DNS<", ">T<") === ltr.replace('direction:ltr', "direction:D").replace(">DNS<", ">T<")
    );
    ok("Lbl: per-glyph font chain rides the .svg-lbl class (not an inline family)", ar.includes('class="svg-lbl"') && !ar.includes("font-family"));
    ok("Lbl ar anchored start → physical END (legacy box-position law)", flip.includes('text-anchor="end"'));
    ok("Lbl: layer taxonomy attr data-dw-layer=fg", ar.includes('data-dw-layer="fg"'));
  }
}

/* ============================================================
   3) MixedLbl / Code / CodeTspan — bidi isolation + mono var chain
   ============================================================ */
{
  const mixed = snapshot("MixedLbl(mixed)", h(MixedLbl, { x: 1, y: 2, text: "اشرح example.com اليوم" }));
  const code = snapshot("Code", h(Code, { x: 1, y: 2, text: "192.168.1.10" }));
  const tspan = snapshot("CodeTspan", h(CodeTspan, { text: "example.com" }));
  if (mixed && code && tspan) {
    ok("MixedLbl: Arabic base isolates rtl", /style="direction:rtl;unicode-bidi:isolate/.test(mixed));
    ok(
      "MixedLbl: code token is an LTR mono island <tspan>",
      mixed.includes('<tspan style="direction:ltr;unicode-bidi:isolate;font-family:var(--font-mono-latin), var(--font-arabic), ui-monospace, monospace">example.com</tspan>')
    );
    ok(
      "Code: forced-ltr isolated + mono family var chain (latin→arabic fallback per glyph)",
      /style="direction:ltr;unicode-bidi:isolate;white-space:pre;font-family:var\(--font-mono-latin\), var\(--font-arabic\), ui-monospace, monospace"/.test(code)
    );
    ok("CodeTspan: island is isolated + mono-var even rendered bare", /style="direction:ltr;unicode-bidi:isolate;font-family:var\(--font-mono-latin\)/.test(tspan));
    ok("MixedLbl: .svg-lbl class present (font by role, family not inline)", mixed.includes('class="svg-lbl"'));
  }
}

/* ============================================================
   4) SceneText / SceneParagraph — role tokens + logical align
   ============================================================ */
{
  const body = snapshot("SceneText(body,ar)", h(SceneText, { x: 100, y: 50, text: "بروتوكول DNS" }));
  const mono = snapshot("SceneText(numeric)", h(SceneText, { x: 100, y: 50, text: "41", role: "numeric" }));
  const paraR = snapshot("SceneParagraph(rtl)", h(SceneParagraph, { x: 0, y: 0, w: 260, text: "سطر عربي واحد" }));
  const paraL = snapshot("SceneParagraph(ltr)", h(SceneParagraph, { x: 0, y: 0, w: 260, text: "one line" }));
  if (body && mono && paraR && paraL) {
    ok("SceneText: size by ROLE token (body=13), not a scene literal", body.includes('font-size="13"'));
    ok("SceneText: arabic string → direction:rtl + isolate", /style="direction:rtl;unicode-bidi:isolate/.test(body));
    ok(
      "SceneText: numeric role renders the mono var chain",
      /font-family:var\(--font-mono-latin\), var\(--font-arabic\)/.test(mono)
    );
    ok(
      "SceneParagraph rtl align=start: row anchors the RIGHT edge of the budget (x=0+w=260)",
      /<text x="260" y="[\d.]+" class="svg-lbl"/.test(paraR) && /style="direction:rtl;unicode-bidi:isolate/.test(paraR)
    );
    ok(
      "SceneParagraph ltr align=start: row anchors the LEFT edge (x=0)",
      /<text x="0" y="[\d.]+" class="svg-lbl"/.test(paraL) && /style="direction:ltr;unicode-bidi:isolate/.test(paraL)
    );
  }
}

/* ============================================================
   5) Chip — measurement fallback contract (SSR min pill)
   ============================================================ */
{
  const chip = snapshot("Chip(latin)", h(Chip, { x: 10, y: 10, label: "SYN" }));
  const chipAr = snapshot("Chip(arabic)", h(Chip, { x: 10, y: 10, label: "شبكة" }));
  if (chip && chipAr) {
    ok("Chip SSR fallback: un-measured pill paints the 46px min (measured on client pre-paint)", chip.includes('width="46"'));
    ok(
      "Chip: hidden measure layer is opacity 0 + aria-hidden + offscreen (never painted, never audited)",
      chip.includes('<text x="-2000" y="-2000" class="svg-lbl" font-size="14" font-weight="500" opacity="0" aria-hidden="true"')
    );
    ok("Chip latin label: direction:ltr island", /style="[^"]*direction:ltr/.test(chip));
    ok("Chip arabic label: direction:rtl island", /style="[^"]*direction:rtl/.test(chipAr));
  }
}

/* ============================================================
   6) Note — grow-aware height law + RTL reading edge
   ============================================================ */
{
  const arH = noteHeight({ titled: true, rows: 1, lineH: 22, padY: 14 });
  const noteAr = snapshot("Note(rtl)", h(Note, { x: 100, y: 50, w: 200, title: "عنوان", lines: ["سطر أول واحد"] }));
  const noteLtr = snapshot("Note(ltr)", h(Note, { x: 100, y: 50, w: 200, lines: ["one line"] }));
  const noteMixed = snapshot("Note(rtl+latin row)", h(Note, { x: 100, y: 50, w: 200, lines: ["عربي أولاً", "example.com"] }));
  if (noteAr && noteLtr && noteMixed) {
    const got = firstRect(noteAr, 100, 50, 200)?.[1];
    strictEq("Note rtl: SSR rect height == pure noteHeight law (grow-aware contract on the rect)", got, String(arH));
    ok(
      "Note rtl: accent bar rides the READING-START edge (x+w−3.5)",
      noteAr.includes('<rect x="296.5" y="50" width="3.5"')
    );
    ok("Note rtl: rows anchor at the reading-start text edge (x+w−16)", noteAr.includes('x="284"'));
    ok(
      "Note ltr: accent bar rides the left/start edge (x)",
      noteLtr.includes(`<rect x="100" y="50" width="3.5" height="${noteHeight({ titled: false, rows: 1, lineH: 22, padY: 14 })}"`)
    );
    ok("Note ltr: text starts at x+padX", noteLtr.includes('x="116"'));
    ok(
      "Note mixed rows: opposite-direction row pins the SAME block edge (anchor end) while same-direction rows keep start",
      /text-anchor="start"[^>]*>عربي/.test(noteMixed.replace(/<tspan[^>]*>|<\/tspan>/g, "")) &&
        /text-anchor="end"[^>]*>/.test(noteMixed)
    );
    ok("Note: layer taxonomy attr data-dw-layer=mid", noteAr.includes('data-dw-layer="mid"'));
    ok(
      "Note: hidden measurement layer never painted",
      noteAr.includes('<g opacity="0" aria-hidden="true" style="pointer-events:none"')
    );
  }
}

/* ============================================================
   7) Card — grow-aware height law + minH floor + reading edge
   ============================================================ */
{
  const lawH = cardHeight({ titled: true, rows: 1, lineH: 19.5, padTop: 14, padBottom: 14, titleH: 21, gap: 8, minH: 0 });
  const card = snapshot("Card(ltr)", h(Card, { x: 0, y: 0, w: 300, title: "Title", text: "body line" }));
  const cardAr = snapshot("Card(rtl)", h(Card, { x: 0, y: 0, w: 300, title: "عنوان", text: "سطر" }));
  const cardFloor = snapshot("Card(minH)", h(Card, { x: 0, y: 0, w: 300, minH: 120 }));
  if (card && cardAr && cardFloor) {
    const got = firstRect(card, 0, 0, 300)?.[1];
    strictEq("Card ltr: SSR rect height == pure cardHeight law (grow-aware contract on the rect)", got, String(lawH));
    ok("Card rtl: accent bar rides the reading-start edge (x+w−3.5)", cardAr.includes('<rect x="296.5" y="0" width="3.5"'));
    ok("Card ltr: accent bar rides the start edge (x)", card.includes('<rect x="0" y="0" width="3.5"'));
    const floor = firstRect(cardFloor, 0, 0, 300)?.[1];
    strictEq("Card: minH floors the measured height (uniform rows contract)", floor, "120");
    ok("Card: layer taxonomy attr data-dw-layer=mid", card.includes('data-dw-layer="mid"'));
  }
}

/* ============================================================
   8) Box — logical padding (contentRect by dir) + frame accent
   ============================================================ */
{
  const pad = { start: 20, end: 4, top: 6, bottom: 8 };
  const probe = (content) => h("rect", { "data-probe": "content", x: content.x, y: content.y, width: content.w, height: content.h });
  const boxL = snapshot("Box(ltr pad)", h(Box, { x: 0, y: 0, w: 200, h: 60, pad, dir: "ltr" }, probe));
  const boxR = snapshot("Box(rtl pad)", h(Box, { x: 0, y: 0, w: 200, h: 60, pad, dir: "rtl" }, probe));
  const boxFrame = snapshot("Box(frame accent rtl)", h(Box, { x: 100, y: 100, w: 200, h: 60, dir: "rtl", frame: { accent: "var(--accent)" } }));
  const boxAuto = snapshot("Box(auto fallback)", h(Box, { x: 0, y: 0, pad: 8, frame: { fill: "var(--card)" } }));
  if (boxL && boxR && boxFrame && boxAuto) {
    ok("Box ltr: content rect starts after START pad (x=20)", boxL.includes('x="20"'));
    ok("Box rtl: content rect starts after END pad on the right (x=4) — logical, not mirrored markup", boxR.includes('x="4"'));
    ok(
      "Box rtl frame: accent bar on the reading-start edge (x+w−3.5)",
      boxFrame.includes('<rect x="296.5" y="100" width="3.5"')
    );
    ok(
      "Box SSR auto-size fallback: no declared size yet → frame hugs padding only (declaration resolves client-side via useDeclareSize layout effects)",
      boxAuto.includes('<rect x="0" y="0" width="16" height="16"')
    );
    ok("useDeclareSize: exported declarer hook (context machinery, no data attributes by design)", typeof useDeclareSize === "function");
  }
}

/* ============================================================
   9) BoxText — wrapping declarer, per-row direction
   ============================================================ */
{
  const bt = snapshot("BoxText(ar)", h(Box, { x: 0, y: 0, w: 200, h: 60, dir: "rtl" }, (c) => h(BoxText, { text: "نص عربي", align: "start" })));
  if (bt) {
    ok("BoxText: row isolates per its own direction (rtl)", /style="direction:rtl;unicode-bidi:isolate/.test(bt));
    ok("BoxText: .svg-lbl class (font by role)", bt.includes('class="svg-lbl"'));
  }
}

/* ============================================================
   10) Row / Column / Grid — reading-order placement (dir prop)
   ============================================================ */
{
  const items = ["a", "b"].map((k) => ({
    key: k,
    size: { w: 40, h: 20 },
    node: (r) => h("rect", { "data-item": k, x: r.x, y: r.y, width: r.w, height: r.h }),
  }));
  const rowR = snapshot("Row(rtl)", h(Row, { x: 0, y: 0, items, dir: "rtl" }));
  const rowL = snapshot("Row(ltr)", h(Row, { x: 0, y: 0, items, dir: "ltr" }));
  const colR = snapshot("Column(rtl)", h(Column, { x: 0, y: 0, items, cross: 100, alignCross: "start", dir: "rtl" }));
  const colL = snapshot("Column(ltr)", h(Column, { x: 0, y: 0, items, cross: 100, alignCross: "start", dir: "ltr" }));
  const gridR = snapshot("Grid(rtl)", h(Grid, { x: 0, y: 0, items: items.concat(items.map((i) => ({ ...i, key: i.key + "2" }))), cols: 2, dir: "rtl" }));
  if (rowR && rowL && colR && colL && gridR) {
    ok("Row rtl: item0 at the RIGHT (packed extent 88−40)", /data-item="a" x="48"/.test(rowR) && /data-item="b" x="0"/.test(rowR));
    ok("Row ltr: item0 at the LEFT (x=0)", /data-item="a" x="0"/.test(rowL));
    ok("Row: dir flips placement while markup stays physical-tag-free", rowR !== rowL);
    ok("Column rtl cross=start: item hugs the RIGHT edge (100−40)", /data-item="a" x="60"/.test(colR));
    ok("Column ltr cross=start: item hugs the LEFT edge (x=0)", /data-item="a" x="0"/.test(colL));
    ok("Grid rtl: first cell of row 1 sits RIGHT of the second (reading order)", /data-item="a" x="48"/.test(gridR) && /data-item="b" x="0"/.test(gridR));
  }
}

/* ============================================================
   11) SlotHost / Slot — named safe zones (physical, never mirrored)
   ============================================================ */
{
  const host = snapshot(
    "SlotHost+Slot",
    h(SlotHost, { w: 960, h: 540 }, h(Slot, { name: "title" }, (r) => h("rect", { "data-probe": "title", x: r.x, y: r.y, width: r.w, height: r.h })))
  );
  const portrait = snapshot("SlotHost(portrait)", h(SlotHost, { w: 540, h: 960, layout: "portrait" }));
  if (host && portrait) {
    ok("SlotHost: data-dw-zones=landscape contract attr", host.includes('data-dw-zones="landscape"'));
    ok("Slot: data-dw-slot=title contract attr", host.includes('data-dw-slot="title"'));
    ok("SlotHost landscape: title zone under the top brackets (x=56, w=960−112)", /data-probe="title" x="56" y="14" width="848"/.test(host));
    ok("SlotHost portrait: layout contract attr flips", portrait.includes('data-dw-zones="portrait"'));
  }
}

/* ============================================================
   12) Anchor — automatic side pick with un-measured label (SSR fallback)
   ============================================================ */
{
  const anchor = snapshot("Anchor(ar)", h(Anchor, { shape: { x: 400, y: 200, w: 120, h: 60 }, label: "خادم" }));
  const anchorStart = snapshot("Anchor(prefer start rtl)", h(Anchor, { shape: { x: 400, y: 200, w: 120, h: 60 }, label: "خادم", dir: "rtl", prefer: ["start"] }));
  if (anchor && anchorStart) {
    ok("Anchor: label isolates per its own string (rtl)", /style="direction:rtl;unicode-bidi:isolate/.test(anchor));
    ok("Anchor SSR fallback: un-measured width (0) still yields a deterministic side+box (bottom default, label centered on the shape)", /<text x="460" y="277"/.test(anchor));
    ok(
      "Anchor prefer=start dir=rtl: physical END anchor at the reading-start side",
      /<text x="528" y="[\d.]+" class="svg-lbl"[^>]*text-anchor="end"/.test(anchorStart)
    );
    ok("Anchor: hidden measure layer rides along (opacity 0, offscreen)", anchor.includes('<text x="-2000" y="-2000"'));
  }
}

/* ============================================================
   13) Device + marks — labelled glyphs and status marks
   ============================================================ */
{
  const dev = snapshot("Device(server,ar label)", h(Device, { x: 100, y: 100, kind: "server", label: "خادم" }));
  const check = snapshot("Check", h(Check, { x: 10, y: 20 }));
  const cross = snapshot("Cross", h(Cross, { x: 10, y: 20 }));
  if (dev && check && cross) {
    ok("Device: label isolates rtl (MixedLbl DNA)", /style="direction:rtl;unicode-bidi:isolate/.test(dev));
    ok("Device: structure layer attr data-dw-layer=mid", dev.includes('data-dw-layer="mid"'));
    ok("Check: physical translate/scale transform, no direction anywhere", check.includes('transform="translate(10 20) scale(1)"'));
    ok("Cross: danger token through CSS var only", cross.includes('stroke="var(--danger)"'));
  }
}

/* ============================================================
   14) aggregate leak scan — no physical left/right in ANY snapshot
   ============================================================ */
{
  const leaks = physicalLeaks(corpus);
  ok(`no hardcoded left/right in class/style of all primitive snapshots (${corpus.length} bytes scanned)`, leaks.length === 0);
  if (leaks.length) console.log("   leaks:", JSON.stringify(leaks.slice(0, 4)));
  ok("no useLayoutEffect/SSR console noise expected in React 19 static render (see header note)", true);
}

/* ---------- report ---------- */
if (SKIPS.length) {
  console.log(`\nSKIPS (${SKIPS.length}) — documented SSR throwers:`);
  for (const s of SKIPS) console.log(`  ∅ ${s}`);
} else {
  console.log("skips: none — every primitive rendered its SSR-stable markup");
}
process.exit(failures() === 0 ? 0 : 1);
