/*
 * SUBNETTING SCENE — the L13 phone-composition laws (ORDERS 17:11
 * phone-scenes lane, w2 slice; claim D14-net-phone-w2).
 *
 *   Run: bun tests/ci/subnetting-scene.test.mjs
 *
 * The guided subnetting scene renders an authored phone composition
 * below 640 px (subnetting-scene-mobile.tsx + -steps.tsx). This test
 * pins the rendered-px laws the 390 bar demands:
 *   - the composition is wired (useNarrowViewport(640) + MSubnetStage);
 *   - every in-SVG label is ≥ 38 u → ≥ 12.7 px rendered at 390 AND
 *     ≥ 12.3 px at 360 (the audit row must never fall back);
 *   - s1 keeps the ONE broadcast domain honest: the /24 · 256 chip and
 *     8 host cards that light danger-red together;
 *   - s2 keeps the borrow honest: divider 24 → 25 → 26, exactly two
 *     borrowed cells, /24 → /25 → /26 chips, ×2/×4 annotations;
 *   - s3 keeps the arithmetic honest: 2 bits → 4 subnets,
 *     256 ÷ 4 = 64, 4 × 64 = 256, /26;
 *   - s4 keeps the reserved pair honest: .0 network / .63 broadcast
 *     cells, the two reserved cards (192.168.1.0 / 192.168.1.63);
 *   - s5 keeps the map honest: four fenced subnets (real ranges) under
 *     one router, broadcast contained (the MRow carries the range);
 *   - the desktop scene stays within its 400-line budget;
 *   - deterministic — no Math.random anywhere.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { readFileSync } from "node:fs";

const STEPS = readFileSync(
  new URL("../../src/components/animations/networking/subnetting-scene-mobile-steps.tsx", import.meta.url),
  "utf8",
);
const SCENE = readFileSync(
  new URL("../../src/components/animations/networking/subnetting-scene.tsx", import.meta.url),
  "utf8",
);
const BARREL = readFileSync(
  new URL("../../src/components/animations/networking/subnetting-scene-mobile.tsx", import.meta.url),
  "utf8",
);

/* ---------- the composition is wired ---------- */
ok("the scene switches to the phone composition below 640 px", SCENE.includes("useNarrowViewport(640)"));
ok("the scene renders MSubnetStage when narrow", SCENE.includes("<MSubnetStage"));
ok("the barrel carries the DWG tag", BARREL.includes("DWG NET-09 · SUBNETTING"));
strictEq("five mobile steps exist", (STEPS.match(/export function MStep/g) || []).length, 5);

/* ---------- Law 2: the in-SVG text floor (≥ 38 u) ---------- */
const sizes = [...STEPS.matchAll(/(?:size|fontSize)=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`the steps author ${sizes.length} sized text sites`, sizes.length >= 20);
sizes.forEach((s, i) => ok(`text ${i} is ${s} u ≥ 38 u (≥ 12.7 px at 390, ≥ 12.3 px at 360)`, s >= 38));

/* ---------- Law 3: one huge network, one broadcast ---------- */
ok("the broadcast-domain label rides the stage", STEPS.includes("{L.broadcastDomain}"));
ok("the /24 · 256 chip stays real", STEPS.includes('"/24 · 256"'));
ok("8 host cards light danger-red together", (STEPS.match(/animate=\{\{ stroke: DANGER/g) || []).length === 1);
ok("the broadcast ripple keeps its one-shot pulse", STEPS.includes("animate={{ opacity: [0, 0.8, 0.3] }}"));

/* ---------- Law 4: the borrow is exact ---------- */
ok("the divider slides 24 → 25 → 26", STEPS.includes("x: [0, 0, 25, 25, 50, 50]"));
ok("exactly two host cells flip (bits 24 and 25)", STEPS.includes("i === 24 || i === 25"));
ok("the 32-bit bar keeps 32 cells", (STEPS.match(/length: 32/).length === 1));
ok("the mask chips /24 /25 /26 ride the bar", STEPS.includes('"/24"') && STEPS.includes('"/25"') && STEPS.includes('"/26"'));
ok("the borrowed-bits label rides under the flip", STEPS.includes("{L.borrowed}"));
ok("the doubling/halving annotations ride the chips", STEPS.includes("×2 · ÷2") && STEPS.includes("×4 · ÷4"));

/* ---------- Law 5: the arithmetic panel ---------- */
ok("the three math rows ride the panel (borrow → divide → return)", STEPS.includes("L.borrowedTwo") && STEPS.includes("L.mathLine2") && STEPS.includes("L.mathNote"));
ok("the /26 result chip rides the stage", STEPS.includes('label="/26"'));
ok("the panel row rides the check-sum", STEPS.includes("L.mathNote"));

/* ---------- Law 6: the two reserved addresses ---------- */
ok("the .0 network cell and the .63 broadcast cell ride the bar", STEPS.includes(".0") && STEPS.includes(".63"));
ok("the two reserved cards carry the real addresses", STEPS.includes("192.168.1.0") && STEPS.includes("192.168.1.63"));
ok("the reserved tag rides both cards", (STEPS.match(/\{L\.reservedTag\}/g) || []).length === 2);
ok("the usable-count note rides the panel", STEPS.includes("{L.usableChip}"));

/* ---------- Law 7: the neighborhood map ---------- */
ok("all four subnets ride the map", STEPS.includes("L.accounting") && STEPS.includes("L.engineering") && STEPS.includes("L.admin") && STEPS.includes("L.guests"));
ok("the real ranges ride the fences", STEPS.includes("{L.rangeOf(q.i)}"));
ok("the router rides its own top lane", STEPS.includes('kind="router"') && STEPS.includes("{L.routerLabel}"));
ok("the broadcast-containment note rides the panel as prose", (STEPS.match(/MHint text=\{L\.containedChip\}/g) || []).length === 1);

/* ---------- Law 8 (R7): authored geometry stays disjoint ----------
 * Phone-layout laws reading the authored constants — RED on any
 * regression that would put one label under another. */
{
  /* s3: the math panel must span the stage's usable width — the longest
   * row (EN mathNote, 43 chars) really renders 724 u wide (measured in
   * the live DOM at 390: text bbox 118..842), so the panel (100..860)
   * and the row band (112..848) must never narrow back inside it. */
  const panelX = Number(STEPS.match(/rect x=\{(\d+)\} y=\{150\} width=\{(\d+)\} height=\{250\}/)[1]);
  const panelW = Number(STEPS.match(/rect x=\{\d+\} y=\{150\} width=\{(\d+)\} height=\{250\}/)[1]);
  /* pin moved WITH the Law 10 fix (disclosed): the row rects grew to
     y = l.y − 27, h 54 (w4's remedies) — the checked property (the band
     spans ≥ 112..848 in x, the panel floor) is unchanged; the old
     −24/48 literal cannot return. */
  const rowBand = STEPS.match(/rect x=\{(\d+)\} y=\{l\.y - \d+\} width=\{(\d+)\} height=\{\d+\}/);
  const rowX = Number(rowBand[1]);
  const rowW = Number(rowBand[2]);
  ok("the s3 panel contains the measured EN mathNote row (panel 100..860 vs text 118..842)", panelX <= 100 && panelX + panelW >= 860, `panel ${panelX}..${panelX + panelW}`);
  ok("the s3 row band spans the panel floor (112..848)", rowX <= 112 && rowX + rowW >= 848, `band ${rowX}..${rowX + rowW}`);
  /* s2: the borrowed label must clear the mask-chip row (y-disjoint) */
  const borrowedY = Number(STEPS.match(/Lbl x=\{725\} y=\{(\d+)\} size=\{38\} fill=\{ACC\}/)[1]);
  const chipY = Number(STEPS.match(/Chip x=\{150\} y=\{(\d+)\} label="\/24"/)[1]);
  const HALF = 22;
  const CHIP_HALF = 27;
  ok("the borrowed label clears the /24 chip row (label bottom < chip top)", borrowedY + HALF < chipY - CHIP_HALF, `bottom ${borrowedY + HALF} vs top ${chipY - CHIP_HALF}`);

  /* s4: the .0/.63 labels must clear the reserved-card row (y-disjoint) */
  const dotY = Number(STEPS.match(/Lbl x=\{222\} y=\{(\d+)\} size=\{38\} fill=\{DANGER\}/)[1]);
  const cardY = Number(STEPS.match(/rect x=\{70\} y=\{(\d+)\} width=\{390\}/)[1]);
  ok("the .0/.63 labels clear the reserved cards (label bottom < card top)", dotY + HALF < cardY, `bottom ${dotY + HALF} vs top ${cardY}`);

  /* s5: every quad name must clear its range chip (y-disjoint) */
  const nameY = Number(STEPS.match(/Lbl x=\{cx\} y=\{q\.y \+ (\d+)\} size=\{38\} weight=\{700\} fill=\{q\.color\}/)[1]);
  const rangeY = Number(STEPS.match(/Chip x=\{cx\} y=\{q\.y \+ (\d+)\} label=\{L\.rangeOf\(q\.i\)\}/)[1]);
  ok("the quad name clears its range chip (name bottom < chip top)", nameY + HALF < rangeY - CHIP_HALF, `bottom ${nameY + HALF} vs top ${rangeY - CHIP_HALF}`);

  /* s5: the router label must start clear of the router glyph (x-disjoint) */
  const routerLblX = Number(STEPS.match(/Lbl x=\{(\d+)\} y=\{100\} size=\{38\} weight=\{700\} anchor="start" fill=\{ACC\}/)[1]);
  ok("the router label starts clear of the router glyph (label left > glyph right)", routerLblX > 508, `left ${routerLblX} vs glyph right 508`);
}

/* ---------- Law 8a (un-hide audit 2026-10-30): s1 zone containment ----------
 * The s1 broadcast card is the composition's container; the /24 · 256 chip
 * rides its top edge and the ripple origin dot its centre. RED on any
 * regression of the gate's retired riders: the chip must sit FULLY inside
 * the card (the old 840 u card let the chip's right edge poke 15 u past the
 * card's stroke — the "Chip@790,166 vs rect@60,125 840×335" ALLOWED rider,
 * retired 2026-10-30 by widening the card to 880 u), the dot stays a
 * composition marker ≥ 40 u inside every card edge (the gate's remaining
 * allow-listed glyph, re-measured this round), and the card itself may not
 * over-widen into the stage margin.
 */
{
  const card = STEPS.match(/rect x=\{(\d+)\} y=\{125\} width=\{(\d+)\} height=\{335\} rx=\{18\} fill="var\(--card\)"/);
  const chip = STEPS.match(/Chip x=\{(\d+)\} y=\{(\d+)\} label="\/24 · 256"[^\n]*?h=\{(\d+)\} w=\{(\d+)\}/);
  const dot = STEPS.match(/circle cx=\{(\d+)\} cy=\{(\d+)\} r=\{(\d+)\} fill=\{DANGER\} opacity=\{0\.9\}/);
  if (card && chip && dot) {
    const [, cardX, cardW] = card.map(Number);
    const [chipX, chipY, chipH, chipW] = chip.slice(1).map(Number);
    const [dotCx, dotCy, dotR] = dot.slice(1).map(Number);
    const cardX1 = cardX, cardX2 = cardX + cardW, cardY1 = 125, cardY2 = 125 + 335;
    const chipX1 = chipX - chipW / 2, chipX2 = chipX + chipW / 2, chipY1 = chipY - chipH / 2, chipY2 = chipY + chipH / 2;
    ok(
      "s1 the /24 · 256 chip sits fully inside the broadcast card (≥ 8 u per side)",
      chipX1 - cardX1 >= 8 && cardX2 - chipX2 >= 8 && chipY1 - cardY1 >= 8 && cardY2 - chipY2 >= 8,
      `chip ${chipX1}..${chipX2} vs card ${cardX1}..${cardX2}`,
    );
    ok(
      "s1 the ripple origin dot stays ≥ 40 u inside the card edges (composition pin)",
      dotCx - dotR - cardX1 >= 40 && cardX2 - (dotCx + dotR) >= 40 && dotCy - dotR - cardY1 >= 40 && cardY2 - (dotCy + dotR) >= 40,
      `dot box ${dotCx - dotR}..${dotCx + dotR} × ${dotCy - dotR}..${dotCy + dotR}`,
    );
    ok(
      "s1 the broadcast card keeps ≥ 16 u stage margin right (over-widening guard)",
      960 - cardX2 >= 16,
      `card right ${cardX2} vs stage 960`,
    );
  } else {
    ok("s1 containment: card + chip + ripple dot all parsed from source", false, "a pattern went missing — the law cannot hold");
  }
}

/* ---------- Law 9: deterministic + barrel complete + budget ---------- */
ok("no Math.random anywhere in the mobile steps", (STEPS.match(/Math\.random\(/g) || []).length === 0);
ok("the barrel re-exports every step the scene wires", ["MStepOne", "MStepBorrow", "MStepMath", "MStepReserved", "MStepMap"].every((s) => BARREL.includes(s)));
ok("the desktop scene stays within its 400-line budget", SCENE.split("\n").length <= 400);
ok("no mobile-steps line exceeds 160 chars (readable headers law; the desktop file's pre-existing long lines are w3's wired-law lane)", STEPS.split("\n").every((l) => l.length <= 160));

/* ---------- Law 10 (w4 → w2b 0310Z finding 4 — the strict-unroll CONTAIN
   class on the s3 math rows, re-derived from the authored literals +
   the gate's own model): every math row's LABEL must sit inside its
   row rect. The scene-overlap gate cannot see these sites today (the
   `l.y` member attrs of the step-local `lines` array stay unresolved —
   its skips counter carries them), and w4's strict pipeline resolves
   them: his trial measured «L:mathNote» poking 4.2 u out of
   `rect@112,301 736×48` (TOL 4).
   Model (the house constants): the label's measured 38 u INK band is
   [y − 30, y + 13] (Law 8b's ascent/descent constants over in the
   router-switch file) — conservative for Latin-only strings, exact for
   the AR rows. TOL 4 (the gate's CONTAIN tolerance).
   RED BIRTH (the live tree before the fix): the labels are authored
   y = l.y + 1 while the row rect spans [l.y − 24, l.y + 24] — the ink
   band pokes 30 − 25 = 5 u ABOVE every row's top edge (all three rows;
   w4's trial resolved the last map entry and cited the mathNote row).
   The fix (w4's own two remedies, both): the rect grows taller
   (y = l.y − 27, h 54) AND the label re-centers (y = l.y) — worst poke
   3 u ≤ TOL 4, and w4's 0.715-halfH model lands fully inside. ---------- */
{
  const rows = [...STEPS.matchAll(/\{ y: (\d+), text: L\.(\w+), color: [A-Z_]+ \}/g)].map((m) => ({ y: Number(m[1]), key: m[2] }));
  const rect = STEPS.match(/rect x=\{112\} y=\{l\.y - (\d+)\} width=\{736\} height=\{(\d+)\}/);
  const lbl = STEPS.match(/Lbl x=\{480\} y=\{l\.y(?: ([+-]) (\d+))?\} size=\{38\}/);
  ok("Law 10: the s3 math literals parse (3 rows + rect + label)", rows.length === 3 && !!rect && !!lbl);
  if (rows.length === 3 && rect && lbl) {
    const TOL = 4; /* the scene-overlap CONTAIN tolerance */
    const ASC = 30, DESC = 13; /* the measured 38 u ink band */
    const rectDy = Number(rect[1]); /* rect top = l.y − rectDy */
    const rectH = Number(rect[2]);
    const lblDy = lbl[1] ? (lbl[1] === "-" ? -Number(lbl[2]) : Number(lbl[2])) : 0; /* label y = l.y + lblDy */
    const worst = { poke: 0, key: "", side: "" };
    for (const r of rows) {
      const lblY = r.y + lblDy;
      const top = r.y - rectDy;
      const pokeTop = Math.max(0, top - (lblY - ASC)); /* AR ascenders above the row top */
      const pokeBot = Math.max(0, lblY + DESC - (top + rectH));
      if (pokeTop > worst.poke) { worst.poke = pokeTop; worst.key = r.key; worst.side = "top"; }
      if (pokeBot > worst.poke) { worst.poke = pokeBot; worst.key = r.key; worst.side = "bottom"; }
    }
    ok(
      `Law 10: all 3 s3 math labels' ink bands sit inside their rows (worst poke ${worst.poke.toFixed(1)} u ≤ TOL ${TOL})`,
      worst.poke <= TOL,
    );
    if (worst.poke > TOL) console.log(`   ✗ Law 10: worst poke ${worst.poke.toFixed(1)} u on «L:${worst.key}» (${worst.side}) — TOL ${TOL}`);
    /* composition pins so the fix cannot stack the bands or leave the panel */
    const gaps = [];
    for (let i = 1; i < rows.length; i++) gaps.push(rows[i].y - rectDy - (rows[i - 1].y - rectDy + rectH));
    ok(`Law 10: the grown row bands keep ≥ 4 u gaps (${gaps.join(", ")})`, gaps.every((g) => g >= 4));
    ok("Law 10: the row bands stay inside the arithmetic card (150..400)", rows[0].y - rectDy >= 150 && rows[2].y - rectDy + rectH <= 400);
  }
}

process.exit(failures() === 0 ? 0 : 1);
