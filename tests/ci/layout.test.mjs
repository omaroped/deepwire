/*
 * Q4.2 unit tests: the layout kernel laws (pure geometry — no DOM).
 * Run: bun tests/ci/layout.test.mjs   (bun imports TS natively)
 */
import { strictEq, ok, failures } from "./assert.mjs";
import {
  padOf,
  contentRect,
  frameRect,
  rowExtent,
  colExtent,
  rowPlace,
  colPlace,
  gridPlace,
  anchorRect,
  pickAnchorSide,
  rectDist,
  intersects,
  clampRect,
  noteHeight,
  cardHeight,
  afterHeight,
} from "../../src/components/animations/layout/geometry.ts";

const R = (x, y, w, h) => ({ x, y, w, h });
const S = (w, h) => ({ w, h });

/* ---------- padOf / contentRect: logical padding ---------- */
strictEq("padOf(number) → all sides", JSON.stringify(padOf(8)), JSON.stringify({ start: 8, end: 8, top: 8, bottom: 8 }));
strictEq(
  "padOf({inline,block}) splits logical/physical",
  JSON.stringify(padOf({ inline: 16, block: 10 })),
  JSON.stringify({ start: 16, end: 16, top: 10, bottom: 10 })
);
strictEq(
  "padOf start wins over inline",
  padOf({ inline: 16, start: 20 }).start,
  20
);

const frame = R(100, 100, 200, 80);
const pad = { start: 16, end: 8, top: 6, bottom: 4 };
strictEq(
  "contentRect ltr: start padding on the left",
  JSON.stringify(contentRect(frame, pad, "ltr")),
  JSON.stringify(R(116, 106, 176, 70))
);
strictEq(
  "contentRect rtl: start padding on the RIGHT (reading start)",
  JSON.stringify(contentRect(frame, pad, "rtl")),
  JSON.stringify(R(108, 106, 176, 70))
);
ok(
  "frameRect inverts contentRect (ltr)",
  JSON.stringify(frameRect(contentRect(frame, pad, "ltr"), pad, "ltr")) === JSON.stringify(frame)
);
ok(
  "frameRect inverts contentRect (rtl)",
  JSON.stringify(frameRect(contentRect(frame, pad, "rtl"), pad, "rtl")) === JSON.stringify(frame)
);

/* ---------- extents ---------- */
strictEq("rowExtent sums w + gaps, max h", JSON.stringify(rowExtent([S(40, 20), S(30, 50)], 10)), JSON.stringify(S(80, 50)));
strictEq("colExtent sums h + gaps, max w", JSON.stringify(colExtent([S(40, 20), S(30, 50)], 10)), JSON.stringify(S(40, 80)));
strictEq("rowExtent single item: no gap", rowExtent([S(40, 20)], 10).w, 40);

/* ---------- rowPlace: logical main axis ---------- */
const two = [S(40, 20), S(40, 20)];
const ltr = rowPlace(two, { gap: 10, cross: 40, dir: "ltr" });
strictEq("row ltr: first item left", ltr[0].x, 0);
strictEq("row ltr: second item right", ltr[1].x, 50);
const rtl = rowPlace(two, { gap: 10, cross: 40, dir: "rtl" });
strictEq("row rtl: first item at the RIGHT (packed extent 90)", rtl[0].x, 50);
strictEq("row rtl: second item to its left", rtl[1].x, 0);
ok(
  "row rtl preserves reading order (0 right of 1)",
  rtl[0].x > rtl[1].x
);
const centered = rowPlace([S(40, 20)], { gap: 10, main: 100, alignMain: "center" });
strictEq("row alignMain=center offsets by (main-extent)/2", centered[0].x, 30);
const stretch = rowPlace(two, { gap: 10, cross: 60, alignCross: "stretch" });
strictEq("row alignCross=stretch fills cross", stretch[0].h, 60);
const crossEnd = rowPlace(two, { gap: 10, cross: 60, alignCross: "end" });
strictEq("row alignCross=end bottoms the short child", crossEnd[0].y, 40);

/* ---------- colPlace: cross "start" is the READING start ---------- */
const col = colPlace([S(40, 20), S(40, 20)], { gap: 10, cross: 100, dir: "ltr", alignCross: "start" });
strictEq("col ltr cross=start → left edge", col[0].x, 0);
const colR = colPlace([S(40, 20), S(40, 20)], { gap: 10, cross: 100, dir: "rtl", alignCross: "start" });
strictEq("col rtl cross=start → RIGHT edge (100−40)", colR[0].x, 60);
strictEq("col stacks downward", col[1].y, 30);
const colCentered = colPlace([S(40, 20)], { gap: 10, main: 100, alignMain: "center" });
strictEq("col alignMain=center vertically centers", colCentered[0].y, 40);

/* ---------- gridPlace: reading-order cells ---------- */
const four = [S(40, 30), S(40, 30), S(40, 30), S(40, 30)];
const gridL = gridPlace(four, { cols: 2, gapH: 10, gapV: 12, dir: "ltr" });
strictEq("grid ltr: cell0 top-left", JSON.stringify([gridL[0].x, gridL[0].y]), JSON.stringify([0, 0]));
strictEq("grid ltr: cell1 top-right", gridL[1].x, 50);
strictEq("grid ltr: cell2 below cell0", gridL[2].y, 42);
const gridR = gridPlace(four, { cols: 2, gapH: 10, gapV: 12, dir: "rtl" });
strictEq("grid rtl: cell0 at the RIGHT of row 1", gridR[0].x, 50);
strictEq("grid rtl: cell1 at the LEFT of row 1", gridR[1].x, 0);
ok("grid rtl: rows still flow downward", gridR[2].y === 42 && gridR[3].y === 42);

/* ---------- anchor geometry ---------- */
const shape = R(400, 200, 120, 60);
const lbl = S(80, 16);
const top = anchorRect(shape, lbl, "top", 8, "ltr");
strictEq("anchor top: centered above with gap", top.y, 200 - 8 - 16);
strictEq("anchor top: x centers on the shape", top.x, 460 - 40);
const bottom = anchorRect(shape, lbl, "bottom", 8, "ltr");
strictEq("anchor bottom: below the shape", bottom.y, 260 + 8);
const startL = anchorRect(shape, lbl, "start", 8, "ltr");
strictEq("anchor start ltr: LEFT of the shape", startL.x + startL.w, 400 - 8);
const startR = anchorRect(shape, lbl, "start", 8, "rtl");
strictEq("anchor start rtl: RIGHT of the shape (reading start)", startR.x, 520 + 8);
strictEq("anchor start: vertically centered", startL.y, 200 + (60 - 16) / 2);

/* ---------- pickAnchorSide: clearance + preference ---------- */
ok("rectDist disjoint → positive", rectDist(R(0, 0, 10, 10), R(20, 0, 5, 5)) === 10);
ok("rectDist intersecting → 0", rectDist(R(0, 0, 10, 10), R(5, 5, 5, 5)) === 0);
ok("intersects basics", intersects(R(0, 0, 10, 10), R(9, 9, 2, 2)) && !intersects(R(0, 0, 10, 10), R(11, 0, 2, 2)));

const pick1 = pickAnchorSide(shape, lbl, { gap: 8, dir: "ltr" });
strictEq("no obstacles → preferred default 'bottom'", pick1.side, "bottom");
ok("no obstacles → unobstructed (Infinity clearance)", pick1.clearance === Infinity);
ok("first preference → not flipped", pick1.flipped === false);

/* an obstacle sitting on the bottom pushes the label to the next best side */
const blocker = R(380, 268, 160, 60);
const pick2 = pickAnchorSide(shape, lbl, { gap: 8, dir: "ltr", avoid: [blocker] });
ok("blocked bottom → label flips", pick2.flipped === true);
ok("flipped pick does not touch the blocker", !intersects(pick2.rect, blocker));

/* preference order respected */
const pick3 = pickAnchorSide(shape, lbl, { gap: 8, prefer: ["top"], dir: "ltr" });
strictEq("prefer [top] → top wins with no obstacles", pick3.side, "top");
const pick4 = pickAnchorSide(shape, lbl, { gap: 8, prefer: ["start"], dir: "rtl" });
strictEq("prefer start rtl → start (right side)", pick4.side, "start");

/* bounds clamp keeps the label inside */
const pick5 = pickAnchorSide(
  R(40, 40, 120, 60),
  lbl,
  { gap: 8, prefer: ["top"], dir: "ltr", bounds: R(0, 0, 300, 200) }
);
ok(
  "bounds clamp keeps the label inside",
  pick5.rect.y >= 0 && pick5.rect.x >= 0 && pick5.rect.x + pick5.rect.w <= 300
);

/* colliding candidate loses against a clear one */
const pick6 = pickAnchorSide(R(100, 100, 80, 40), S(200, 16), {
  gap: 8,
  prefer: ["bottom", "top"],
  dir: "ltr",
  avoid: [R(60, 148, 260, 40)],
});
strictEq("blocked bottom → clear top chosen", pick6.side, "top");

/* ---------- Q4.3: grow-aware card height laws ---------- */
/* Note law: legacy inline formula was (title?26:0)+rows*lineH+padY*2−6 —
   the extracted helper MUST reproduce it exactly (shipped == tested). */
strictEq(
  "noteHeight untitled single row = legacy formula (22+28−6)",
  noteHeight({ titled: false, rows: 1, lineH: 22 }),
  44
);
strictEq(
  "noteHeight titled 2 rows = legacy formula (26+44+22)",
  noteHeight({ titled: true, rows: 2, lineH: 22 }),
  92
);
strictEq(
  "noteHeight respects custom lineH/padY",
  noteHeight({ titled: true, rows: 3, lineH: 20, padY: 16 }),
  26 + 60 + 32 - 6
);
/* Card law: top+title band+gap+rows·lineH+bottom, floored at minH */
strictEq(
  "cardHeight titled composes pad+title+gap+rows+pad",
  cardHeight({ titled: true, rows: 2, lineH: 19.5, titleH: 21 }),
  96
);
strictEq(
  "cardHeight untitled drops BOTH title band and gap",
  cardHeight({ titled: false, rows: 2, lineH: 19.5, titleH: 21 }),
  67
);
strictEq(
  "cardHeight minH floors short content",
  cardHeight({ titled: false, rows: 0, lineH: 19.5, minH: 80 }),
  80
);
strictEq(
  "cardHeight minH never floors taller content",
  cardHeight({ titled: true, rows: 2, lineH: 19.5, titleH: 21, minH: 80 }),
  96
);
/* the positioning law the whole task exists for: the sibling after a
   grow-aware card starts at measuredH + gap — same number from the
   afterHeight escape hatch and from the Column kernel */
strictEq(
  "afterHeight/colPlace: sibling at measured h + gap",
  afterHeight(92, 38),
  colPlace([S(210, 92), S(480, 92)], { gap: 38 })[1].y
);

/* ---------- Q4.4: layer taxonomy laws ---------- */
import { LAYER_ORDER, layerRank, occlusionIntentional } from "../../src/components/animations/layout/geometry.ts";
strictEq("LAYER_ORDER paints bg first, chrome last", JSON.stringify(LAYER_ORDER), JSON.stringify(["bg", "mid", "fg", "chrome"]));
strictEq("layerRank monotonic bg<mid<fg<chrome", JSON.stringify(["bg", "mid", "fg", "chrome"].map(layerRank)), JSON.stringify([0, 1, 2, 3]));
ok("fg label over mid card = intentional", occlusionIntentional("mid", "fg") === true);
ok("chrome dock over anything = intentional", occlusionIntentional("fg", "chrome") && occlusionIntentional("bg", "chrome"));
ok("same-layer cover is NOT intentional", occlusionIntentional("mid", "mid") === false);
ok("lower layer covering higher = NOT intentional", occlusionIntentional("fg", "mid") === false);

/* ---------- Q4.5: layout debug overlay laws ---------- */
import { debugLayoutActive, stackBounds } from "../../src/components/animations/layout/geometry.ts";
strictEq("debug: no param → off (dev)", debugLayoutActive("", "development"), false);
strictEq("debug: ?debug=layout activates in dev", debugLayoutActive("?debug=layout", "development"), true);
strictEq("debug: leading ? stripped by URLSearchParams", debugLayoutActive("debug=layout", "development"), true);
strictEq("debug: coexists with other params", debugLayoutActive("?proto=specimen&debug=layout&lang=ar", "development"), true);
strictEq("debug: wrong value inert", debugLayoutActive("?debug=grid", "development"), false);
strictEq("debug: production NEVER — audit law", debugLayoutActive("?debug=layout", "production"), false);
strictEq("debug: test env without param off", debugLayoutActive("?step=2", "test"), false);
strictEq("stackBounds: empty → zero rect", JSON.stringify(stackBounds([])), JSON.stringify(R(0, 0, 0, 0)));
strictEq("stackBounds: single passthrough", JSON.stringify(stackBounds([R(10, 20, 30, 40)])), JSON.stringify(R(10, 20, 30, 40)));
strictEq("stackBounds: union of two", JSON.stringify(stackBounds([R(10, 10, 20, 20), R(40, 50, 15, 5)])), JSON.stringify(R(10, 10, 45, 45)));
ok(
  "stackBounds: order independent",
  JSON.stringify(stackBounds([R(40, 50, 15, 5), R(10, 10, 20, 20)])) === JSON.stringify(R(10, 10, 45, 45))
);
ok(
  "stackBounds: Stack container outline = union of translated child rects",
  JSON.stringify(stackBounds([R(0, 0, 40, 34), R(48, 3, 60, 34)])) === JSON.stringify(R(0, 0, 108, 37))
);

process.exit(failures() === 0 ? 0 : 1);
