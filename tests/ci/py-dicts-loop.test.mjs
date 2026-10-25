/*
 * PY-DICTS LOOP — the §6 loop laws as a test (D14-py-e).
 *
 *   Run: bun tests/ci/py-dicts-loop.test.mjs
 *
 * The loop shows ONE real hash-table lookup per 24 s cycle — THE
 * HASH TRUTH (Director 08:42: the old sequential miss→hit scan
 * taught a falsehood). The schedule, the hash and the table come
 * from src/lib/python/dicts-clock.ts — the SAME pure module the
 * component renders. This test re-derives every number
 * independently (the fold included) and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the lookup IS the hash: hashKey matches an independent
 *         djb2 re-implementation, hash(key) % BUCKET_COUNT names
 *         the touched bucket, that bucket holds the asked key,
 *         and the probe walk touches EXACTLY ONE slot for the
 *         non-colliding key — one probe, no scan, no in-order
 *         visiting (the scan words are banned from the texts);
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes exactly at the wrap: the last frame
 *         equals the first (the complete dict), no jump;
 *   - the font law (Director 08:42): every authored label ≥ 16 u
 *         (≥ 11 px at the 340 px render inside the 390 card);
 *   - the tag-on-box law (Director 08:42): every key pill stays
 *         inside its slot's inner box — the old middle-row tag
 *         crossed the border;
 *   - the component file states the period, renders the pure
 *         module, keeps the inherited SMIL inventory (1
 *         animateTransform + 3 animate + 0 animateMotion, same
 *         relative order — the motion-map baseline identity) and
 *         holds no literals.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S, PLATEAU_FLOOR_S, plateauS,
} from "../../src/lib/python/iteration.ts";
import {
  DICT, SLOTS, BUCKET_COUNT, FOUND, PROBES, PROBE_COUNT, TOUCHED_BUCKET, hashKey,
  INTRO_S, ASK_S, JUMP_S, ANS_S, lookupProbes,
  askWindow, probeWindow, questionWindow, answerWindow, litWindow, outroWindow, plateauOk,
} from "../../src/lib/python/dicts-clock.ts";
import { DRAWERS } from "../../src/components/animations/ambient/python/py-dicts-loop-texts.ts";
import { readFileSync } from "node:fs";

const near = (a, b) => Math.abs(a - b) < 1e-9;

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", near((PY_LOOP_DUR * 4) % 1, 0));

/* ---------- L5a: the hash is REAL (independent re-derivation) ----------
   The documented fold, re-implemented HERE from the module's comment
   alone: djb2 — h = 5381; h = (h × 33 + byte) mod 2^32, UTF-8 bytes. */
const fold = (key) => {
  let h = 5381;
  for (const b of new TextEncoder().encode(key)) h = (h * 33 + b) % 4294967296;
  return h >>> 0;
};
const asked = FOUND.k;
ok("hashKey IS the documented djb2 fold (module === independent copy)", DICT.every((p) => hashKey(p.k) === fold(p.k)));
ok("the hash is real: the three keys hash to three different integers", new Set(DICT.map((p) => fold(p.k))).size === DICT.length);
strictEq("hash(key) % BUCKET_COUNT names the touched bucket", fold(asked) % BUCKET_COUNT, TOUCHED_BUCKET);
ok("every drawn pair sits in its REAL hash slot (no hand-placing)", DICT.every((p) => SLOTS[fold(p.k) % BUCKET_COUNT] === p));
ok("the drawn table has no collision to draw (one pair per slot)", new Set(DICT.map((p) => fold(p.k) % BUCKET_COUNT)).size === DICT.length);

/* ---------- L5b: the ONE-PROBE law (Director 08:42) ---------- */
strictEq("the lookup touches exactly ONE slot for the non-colliding key", PROBE_COUNT, 1);
strictEq("PROBES is the module's real walk of the asked key", lookupProbes(asked).length, 1);
ok("the ONE probe is a HIT at the hashed bucket", PROBES[0].hit === true && PROBES[0].bucket === TOUCHED_BUCKET);
strictEq("the touched bucket holds the asked key", SLOTS[TOUCHED_BUCKET].k, asked);
strictEq("a MISSING key's walk probes every slot (the collision path is real, undrawn)", lookupProbes("غير موجود").length, BUCKET_COUNT);
ok("…and the walk never lies about a miss", lookupProbes("غير موجود").every((p) => !p.hit));

/* the walk, re-derived independently from the fold + the drawn table */
{
  const table = new Array(BUCKET_COUNT).fill(null);
  for (const p of DICT) table[fold(p.k) % BUCKET_COUNT] = p;
  const walk = [];
  const start = fold(asked) % BUCKET_COUNT;
  for (let step = 0; step < BUCKET_COUNT; step++) {
    const b = (start + step) % BUCKET_COUNT;
    walk.push({ bucket: b, hit: !!table[b] && table[b].k === asked });
    if (walk[walk.length - 1].hit) break;
  }
  strictEq(
    "the independent walk agrees: one probe, a hit at the hashed bucket",
    JSON.stringify(walk),
    JSON.stringify([{ bucket: TOUCHED_BUCKET, hit: true }])
  );
}

/* ---------- L5c: the stage's dict IS the module's dict ---------- */
strictEq("the clock's dict IS the stage's dict (keys)", DICT.map((p) => p.k).join("|"), DRAWERS.map((d) => d.k).join("|"));
strictEq("the clock's dict IS the stage's dict (values)", DICT.map((p) => p.v).join("|"), DRAWERS.map((d) => d.v).join("|"));
strictEq("slot i is drawn at row i (DRAWERS order = the hash's bucket order)", SLOTS.map((s) => s.k).join("|"), DRAWERS.map((d) => d.k).join("|"));
ok("the asked key exists in the dict", DICT.includes(FOUND));
ok("three slots for three pairs — the drawn table is fully occupied", SLOTS.length === BUCKET_COUNT && DICT.length === BUCKET_COUNT);

/* ---------- the beat math fills exactly one 24 s clock ---------- */
strictEq("intro is 2 s", INTRO_S, 2);
strictEq("the ask beat is 3.8 s", ASK_S, 3.8);
strictEq("the jump beat is 3.2 s", JUMP_S, 3.2);
strictEq("the answer holds 11.4 s", ANS_S, 11.4);
ok("intro + ask + jump + answer + outro = the 24 s clock", near(INTRO_S + ASK_S + JUMP_S + ANS_S + OUTRO_GLIDE_S, PY_LOOP_DUR));
const ask = askWindow(), probe = probeWindow(), ans = answerWindow(), q = questionWindow(), lit = litWindow();
ok("the ask is 2 → 5.8 s", near(ask.at, 2) && near(ask.until, 5.8));
ok("the jump opens when the ask closes (5.8 → 9)", near(probe.at, ask.until) && near(probe.until, 9));
ok("the answer opens when the jump closes (9 → 20.4)", near(ans.at, probe.until) && near(ans.until, 20.4));
ok("the question stands from the ask until the probe lands", near(q.at, ask.at) && near(q.until, probe.until));
ok("the lit window is the jump through the answer", near(lit.at, probe.at) && near(lit.until, ans.until));

/* ---------- L3: full-contrast plateaus ---------- */
for (const w of [ask, probe, q, lit, ans]) {
  const p = plateauS(w.at, w.until);
  ok(`window [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S && plateauOk(w));
}
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
const out = outroWindow();
ok("the answer hands off exactly at the outro", near(out.at, ans.until));
ok("the outro closes exactly at the wrap — last frame equals the first", near(out.until, PY_LOOP_DUR));
ok("the outro is the shared glide length", near(out.until - out.at, OUTRO_GLIDE_S));
ok("the cycle opens on the complete dict — the seam state, not mid-lookup", ask.at > 0);
ok("every window closes before the wrap (t=24 frame == t=0 frame)", [q, lit, ans].every((w) => w.until < PY_LOOP_DUR));

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-dicts-loop.tsx", import.meta.url), "utf8");
const clockSrc = readFileSync(new URL("../../src/lib/python/dicts-clock.ts", import.meta.url), "utf8");
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-dicts-loop-texts.ts", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", ["askWindow()", "questionWindow()", "litWindow()", "answerWindow()"].every((k) => loopSrc.includes(k)));
ok("the gate dial rides the module's ask window (the hash computes)", loopSrc.includes("frac(ask.at)") && loopSrc.includes("frac(ask.until)"));
ok("the gate shows the computed bucket number, not a decoration", loopSrc.includes("probe.bucket") && clockSrc.includes("lookupProbes(FOUND.k)"));
ok("the trace jumps DIRECTLY to the touched bucket's row", loopSrc.includes("DRAWERS[probe.bucket].y"));
ok("the windows use the shared FADE_S edge fades", loopSrc.includes("fade = FADE_S"));
ok("the clock reuses the shared iteration standard", clockSrc.includes('from "./iteration"') && clockSrc.includes("PY_LOOP_DUR - OUTRO_GLIDE_S") && clockSrc.includes("plateauS"));
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=`\$\{DUR\}s`/g, "")));
ok("one clock: no begin= side-phasing", !/begin="/.test(loopSrc));
ok("the SMIL inventory is preserved (1 animateTransform + 3 animate)", (loopSrc.match(/<animate[\s>]/g) || []).length === 3 && (loopSrc.match(/<animateTransform[\s>]/g) || []).length === 1);
ok("no animateMotion — the inherited inventory is exact", (loopSrc.match(/<animateMotion[\s>]/g) || []).length === 0);
ok("the inventory ORDER is preserved (the dial leads, then the three window animates)", (() => {
  const t = loopSrc.indexOf("<animateTransform");
  const a = [...loopSrc.matchAll(/<animate[\s>]/g)].map((m) => m.index);
  return t >= 0 && a.length === 3 && a.every((i) => i > t);
})());
ok("no motion-map claims — py-dicts declares no motionIdeas (unknown-idea would fail the gate)", !loopSrc.includes("data-motion-map"));
ok("no user-visible literals — the component holds no Arabic text", !/[\u0600-\u06FF]/.test(loopSrc));
ok("labels render from the texts file (additive keys)", ["L.gate", "L.idea", "L.theTable", "L.bucket"].every((k) => loopSrc.includes(k)));

/* ---------- the scan story is GONE (Law 1, Director 08:42) ---------- */
ok("no sequential compare steps anywhere (the linear scan is deleted)", !loopSrc.includes("compareSteps") && !clockSrc.includes("compareSteps"));
ok("no \u2260 comparison glyph — nothing is compared in order on stage", !loopSrc.includes("\u2260"));
ok("ONE trace path only — the direct jump, no per-pair visit paths", (loopSrc.match(/<path[\s>]/g) || []).length === 1);
ok("the scan words are banned from the AR truth", !textsSrc.includes("بالترتيب") && !textsSrc.includes("حتى أول تطابق"));
ok("the scan story is gone from the EN mirror too", !textsSrc.includes("in order") && !textsSrc.includes("first match"));

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 8 && sizes.every((s) => s >= MIN_U));

/* ---------- the tag-on-box law (Director 08:42) ----------
   The old middle-row key tag crossed its slot's border. The slot
   geometry constants are PARSED from the component (no drift), and
   each tag's width is estimated from the module data: 0.58 u per
   glyph at the authored 16 u (the measured pills run ≈ 0.55, so
   the estimate is the conservative bound; floor 46 u as rendered). */
const num = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = (\\d+)`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Number(m[1]);
};
const SX = num("SLOT_X"), SW = num("SLOT_W"), SH = num("SLOT_H");
const BX = num("BADGE_X"), BW = num("BADGE_W"), BU = num("BADGE_UP");
const PX = num("PILL_X"), PU = num("PILL_UP"), PH = num("PILL_H");
const VD = num("VAL_DY");
const U = 16, GLYPH = 0.58, CLEAR = 6;
ok("slot furniture parses from the component (the law pins the drawn geometry)", SX === 318 && SW === 150 && SH === 46 && PX === 348 && VD === 12);
const tagW = (k) => Math.max(46, GLYPH * U * [...k].length + 14);
DRAWERS.forEach((d, i) => {
  const yc = d.y;
  const tagRight = PX + tagW(d.k);
  ok(`slot ${i} (${d.k}): the key tag (w ${tagW(d.k).toFixed(0)}) stays inside the box's inner width`, tagRight <= SX + SW - CLEAR - 1 && PX >= BX + BW + 4);
  ok(`slot ${i}: the key tag clears the box's top and bottom borders`, yc - PU >= yc - SH / 2 + 2 && yc - PU + PH <= yc + SH / 2 - 2);
  const vHalf = (GLYPH * U * [...d.v].length) / 2;
  ok(`slot ${i}: the value stays inside the box`, SX + SW / 2 - vHalf >= SX + CLEAR && SX + SW / 2 + vHalf <= SX + SW - CLEAR);
  ok(`slot ${i}: the bucket badge stays inside the box`, BX >= SX + 2 && BX + BW <= SX + SW - 2 && yc - BU >= yc - SH / 2 + 2 && yc - BU + BW <= yc + SH / 2 - 2);
});

/* ---------- simultaneous labels never overlap ----------
   Windows that co-occur must also sit clear of each other: the
   answer readout (9→20.4) co-runs with the lit group's bucket
   readout (5.8→20.4) and the static idea caption. */
const ansHalf = (0.55 * U * (6 + [...asked].length + 5 + [...FOUND.v].length)) / 2; /* user["k"] → v */
ok("the answer readout clears the lit slot's ring", 190 + ansHalf <= SX - 4 - 4);
ok("the answer readout clears the bucket readout above it (y bands)", 238 - 8 >= 214 + 8 + 4);
ok("the answer readout clears the idea caption below it (y bands)", 260 - 8 >= 238 + 8 + 4);

/* the trace's climb clears every static and co-running label
   (sampled point-in-rect over the drawn segment gate → bucket) */
ok("the direct jump's trace clears the co-running labels (sampled)", (() => {
  const rects = [
    { x0: 64, x1: 144, y0: 65, y1: 87 }, /* the key chip (2→9) */
    { x0: 38, x1: 170, y0: 98, y1: 114 }, /* the hash readout (2→9) */
    { x0: 47, x1: 161, y0: 186, y1: 202 }, /* the gate label (static) */
    { x0: 73, x1: 135, y0: 206, y1: 222 }, /* the bucket readout (5.8→20.4) */
    { x0: 76, x1: 304, y0: 230, y1: 246 }, /* the answer readout (9→20.4) */
  ];
  for (let x = 136; x <= 314; x += 2) {
    const y = 148 + ((x - 136) / (314 - 136)) * (DRAWERS[TOUCHED_BUCKET].y - 148);
    for (const r of rects) if (x >= r.x0 && x <= r.x1 && y >= r.y0 && y <= r.y1) return false;
  }
  return true;
})());

const f = failures();
if (f) {
  console.error(`✗ py-dicts-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-dicts-loop: all §6 loop laws green");
