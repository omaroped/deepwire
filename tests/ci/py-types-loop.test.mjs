/*
 * PY-TYPES LOOP — the §6 loop laws as a test (D14-py-k).
 *
 *   Run: bun tests/ci/py-types-loop.test.mjs
 *
 * The loop shows type identification per 24 s cycle: a REAL
 * literal glides onto the inspection bench, settles, and type()
 * reads the type OFF THE VALUE; two turns, two DIFFERENT types;
 * then the bench clears. The schedule comes from
 * src/lib/python/types-clock.ts — the SAME pure module the
 * component renders. This test re-derives every number
 * independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real identification: every type is
 *         the REAL literal reading (re-derived here from the
 *         syntax rule), beat B is the first specimen of a
 *         DIFFERENT type, each announcement opens strictly
 *         after its value arrives, and the two announcements
 *         are disjoint (clearly separated beats);
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes before the wrap: every animated
 *         window has faded by 20.4 s and the ready bench holds
 *         to 24 s — the last frame equals the first;
 *   - the component file states the period, renders the pure
 *         module, keeps the inherited SMIL inventory (3
 *         animate + 1 animateMotion + 0 animateTransform, in
 *         that order) and holds no motion-map claims (py-types
 *         declares no motionIdeas) and no literals.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S, PLATEAU_FLOOR_S, plateauS,
} from "../../src/lib/python/iteration.ts";
import {
  SPECIMENS, BEAT_A, BEAT_B, INTRO_S, BEAT_S, TRAVEL_S, PROBE_S,
  typeOfLiteral, beats, announceWindow, outroWindow, plateauOk, lampDip,
} from "../../src/lib/python/types-clock.ts";
import { readFileSync } from "node:fs";
import { PY_TYPES_LOOP_TEXTS } from "../../src/components/animations/ambient/python/py-types-loop-texts.ts";

const near = (a, b) => Math.abs(a - b) < 1e-9;

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the real type identification ---------- */
/* the real literal rule, re-derived independently of the module */
const realType = (v) => {
  const s = v.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return "str";
  if (s === "True" || s === "False") return "bool";
  if (s.includes(".") || s.includes("e") || s.includes("E")) return "float";
  return "int";
};
strictEq("four real specimens in the module's zoo", SPECIMENS.length, 4);
strictEq("the four scalar types are all on the module", [...new Set(SPECIMENS.map((s) => s.t))].sort().join("|"), "bool|float|int|str");
SPECIMENS.forEach((s, i) => {
  ok(`specimen ${i} (${s.v}) carries its REAL type ${s.t} (derived, not labeled)`, s.t === realType(s.v) && s.t === typeOfLiteral(s.v));
});
strictEq("beat B is the first specimen of a DIFFERENT type", SPECIMENS.findIndex((s) => s.t !== SPECIMENS[BEAT_A].t), BEAT_B);
ok("the two beats announce two different types", SPECIMENS[BEAT_A].t !== SPECIMENS[BEAT_B].t);
ok("beat A exists in the zoo", BEAT_A >= 0 && BEAT_A < SPECIMENS.length);
ok("beat B exists in the zoo", BEAT_B >= 0 && BEAT_B < SPECIMENS.length);

const bs = beats();
strictEq("two clearly separated inspection beats per cycle", bs.length, 2);
strictEq("beat A inspects the module's specimen A", bs[0].index, BEAT_A);
strictEq("beat B inspects the module's specimen B", bs[1].index, BEAT_B);
bs.forEach((b, i) => {
  ok(`beat ${i}'s glide completes inside the beat`, b.arriveEnd > b.at && b.arriveEnd < b.until);
  ok(`beat ${i}'s announcement opens strictly AFTER its value arrives (cause → effect)`, b.announceAt > b.arriveEnd);
  ok(`beat ${i}'s announcement closes with the beat`, near(announceWindow(b).until, b.until) && announceWindow(b).at === b.announceAt);
  ok(`beat ${i}'s announcement lands inside the beat`, b.announceAt > b.at && b.announceAt < b.until);
});
ok("beat B opens when beat A closes — contiguous turns", near(bs[1].at, bs[0].until));
ok("the two announcements are disjoint (clearly separated beats)", announceWindow(bs[1]).at >= bs[0].until);

/* ---------- the beat math fills exactly one 24 s clock ---------- */
strictEq("the intro holds the ready bench 2 s", INTRO_S, 2);
strictEq("one inspection beat is 9.2 s", BEAT_S, 9.2);
strictEq("the glide onto the bench is 2 s", TRAVEL_S, 2);
strictEq("the settle probe is 0.8 s", PROBE_S, 0.8);
const total = INTRO_S + bs.length * BEAT_S + OUTRO_GLIDE_S;
ok(`intro + ${bs.length} beats + outro = the ${PY_LOOP_DUR} s clock`, near(total, PY_LOOP_DUR));

/* ---------- L3: full-contrast plateaus ---------- */
for (const b of bs) {
  for (const [name, w] of [["value", b], ["announce", announceWindow(b)]]) {
    const p = plateauS(w.at, w.until);
    ok(`the ${name} window [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S && plateauOk(w));
  }
}
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
const out = outroWindow();
ok("the last beat hands off exactly at the outro", near(out.at, bs[1].until));
ok("the outro is the shared glide length", near(out.until - out.at, OUTRO_GLIDE_S));
ok("the outro closes before the wrap", out.until <= PY_LOOP_DUR);
ok("every animated window has faded before the wrap — last frame = first", near(Math.max(...bs.map((b) => b.until)), out.at) && out.at < PY_LOOP_DUR);
ok("the cycle opens on the ready bench — the seam state, not mid-inspection", bs[0].at > 0);

/* ---------- the bench lamps' ambient sweep (module-driven) ---------- */
for (let i = 0; i < 10; i++) {
  const d = lampDip(i);
  ok(`lamp ${i}'s dip sits fully inside the cycle`, d.start > 0 && d.start + d.rise + d.fall < 1);
  if (i > 0) ok(`lamp ${i} dips after lamp ${i - 1} — the sweep is ordered`, d.start > lampDip(i - 1).start);
}

/* ---------- the SMIL shape the dynamic windows produce ---------- */
/* the scanner dynamic-skips brace values, so re-derive the hold
   shape here: every window must yield a lawful values/keyTimes
   pair (count, span, mono, seam) — the law-0 classes */
const holdShape = (at, until) => {
  const f = (t) => Math.min(1, Math.max(0, t / PY_LOOP_DUR));
  const f1 = f(at);
  const f3 = f(until);
  const kts = [0, f1, Math.min(f1 + FADE_S / PY_LOOP_DUR, f3), Math.max(f3 - FADE_S / PY_LOOP_DUR, f1), f3, 1];
  return { values: kts.map((t) => (t <= f1 || t >= f3 ? 0 : 1)), keyTimes: kts };
};
for (const b of bs) {
  for (const [name, w] of [["value", b], ["announce", announceWindow(b)]]) {
    const h = holdShape(w.at, w.until);
    ok(`the ${name} window's values and keyTimes counts match`, h.values.length === h.keyTimes.length);
    ok(`the ${name} window's window opens and closes at 0 (seam)`, h.values[0] === 0 && h.values[h.values.length - 1] === 0);
    ok(`the ${name} window's keyTimes span 0..1`, h.keyTimes[0] === 0 && h.keyTimes[h.keyTimes.length - 1] === 1);
    ok(`the ${name} window's keyTimes are strictly increasing`, h.keyTimes.every((t, i) => i === 0 || t > h.keyTimes[i - 1]));
  }
}

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-types-loop.tsx", import.meta.url), "utf8");
const clockSrc = readFileSync(new URL("../../src/lib/python/types-clock.ts", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", loopSrc.includes("beats()") && loopSrc.includes("SPECIMENS[b.index]") && loopSrc.includes("announceWindow("));
ok("the glides ride the module's windows (frac of at/arriveEnd)", loopSrc.includes("frac(b.at)") && loopSrc.includes("frac(b.arriveEnd)"));
ok("the lamp sweep is the module's, not ad-hoc", loopSrc.includes("lampDip(i)") && !loopSrc.includes("0.06 + i * 0.088"));
ok("the windows use the shared FADE_S edge fades", loopSrc.includes("fade = FADE_S"));
ok("the clock reuses the shared iteration standard", clockSrc.includes('from "./iteration"') && clockSrc.includes("PY_LOOP_DUR - OUTRO_GLIDE_S") && clockSrc.includes("plateauS"));
ok("the clock derives every type (no hand labels)", clockSrc.includes("typeOfLiteral") && clockSrc.includes("t: typeOfLiteral("));
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=`\$\{DUR\}s`/g, "")));
ok("one clock: no begin= side-phasing", !/begin="/.test(loopSrc));

/* the inherited SMIL inventory, counted the way law 0 counts it */
const smilTags = [...loopSrc.matchAll(/<(animate|animateMotion|animateTransform)\b[^>]*?\/>/gs)].map((m) => m[1]);
strictEq("the SMIL inventory keeps its exact order (animate, animate, motion, animate)", smilTags.join("|"), "animate|animate|animateMotion|animate");
ok("3 <animate> elements at source level", (loopSrc.match(/<animate[\s>]/g) || []).length === 3);
ok("1 <animateMotion> element", (loopSrc.match(/<animateMotion[\s>]/g) || []).length === 1);
ok("0 <animateTransform> elements", (loopSrc.match(/<animateTransform[\s>]/g) || []).length === 0);

/* motion-map baseline: the loop claims no motion idea. py-types declares
   exactly one (type-follows-value) and the guided scene — not the loop —
   carries it, so the unknown-idea gate can never trip on the loop */
const yaml = readFileSync(new URL("../../courses/python/concepts/py-types/content.yaml", import.meta.url), "utf8");
const ideaIds = [...yaml.matchAll(/^\s+- id: ([\w-]+)\s*$/gm)].map((m) => m[1]);
const sceneSrc = readFileSync(new URL("../../src/components/animations/python/py-types-scene.tsx", import.meta.url), "utf8");
ok("py-types' only motion idea lives in the scene — the loop holds no motion-map claims",
  ideaIds.includes("type-follows-value") && sceneSrc.includes('data-motion-map="rule-chip:type-follows-value"') && !loopSrc.includes("data-motion-map"));

ok("no user-visible literals — the component holds no Arabic text", !/[\u0600-\u06FF]/.test(loopSrc));
ok("labels render from the texts file", loopSrc.includes("L.values") && loopSrc.includes("L.onward") && loopSrc.includes("L.theNameOwns") && loopSrc.includes("L.theBadgeRides"));
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-types-loop-texts.ts", import.meta.url), "utf8");
ok("the texts file keeps its inherited keys (additive-only contract)", ["values:", "onward:", "theNameOwns:", "theBadgeRides:"].every((k) => textsSrc.includes(k)));

/* ---------- the font law (Director 08:42) ----------
   The ambient stage renders 340 px inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — an authored size u renders
   0.7083·u px, so ≥ 11 px needs u ≥ 15.53 → 16. */
const MIN_U = Math.ceil((11 * 480) / 340);
strictEq("the font floor is 16 u at the measured 340 px render", MIN_U, 16);
const sizes = [...loopSrc.matchAll(/size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
ok(`every authored label size ≥ ${MIN_U} u (${sizes.length} labels found)`, sizes.length >= 4 && sizes.every((s) => s >= MIN_U));

/* ---------- the no-overlap law (Director 08:42, estimator style) ----------
   Authored coords + the bbox estimator: ~0.55 u/char latin, ~0.52
   u/char arabic, vertical half-extent 0.6 u (dominant-baseline
   middle). The bench point parses from the component; the 76×44 value
   box, the 88×78 announce frame, the 44×22 type badge, the tag row
   (y 34..62) and the caption column (x 379) are restated here and
   PINNED to the source with includes() checks so the law cannot
   drift silently. */
const charW = (ch, u) => (/[\u0600-\u06FF]/.test(ch) ? 0.52 : 0.55) * u;
const textW = (s, u) => [...s].reduce((w, ch) => w + charW(ch, u), 0);
const halfH = (u) => 0.6 * u;
const span = (s, u, x) => [x - textW(s, u) / 2, x + textW(s, u) / 2];
const num = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = (\\d+)`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Number(m[1]);
};
const BENCH_X_C = num("BENCH_X"), BENCH_Y_C = num("BENCH_Y"), QUEUE_X_C = num("QUEUE_X");
ok("the bench point is the pinned inspection centre (240, 122)", BENCH_X_C === 240 && BENCH_Y_C === 122);
ok(
  "the font-law containers are authored in the source (tag y 34, caption x 379, box 76×44, frame 88×78 @ BENCH_Y−54, badge 44×22 @ BENCH_Y−51, three 16 u rows @ BENCH_Y+62, bottom caption y 236)",
  loopSrc.includes("x={206} y={34} width={68} height={28}") &&
  loopSrc.includes("x={379} y={44} size={16}") &&
  loopSrc.includes("x={-38} y={-22} width={76} height={44}") &&
  loopSrc.includes("BENCH_X - 44} y={BENCH_Y - 54} width={88} height={78}") &&
  loopSrc.includes("BENCH_Y - 51} width={44} height={22}") &&
  (loopSrc.match(/y=\{BENCH_Y \+ 62\} size=\{16\}/g) || []).length === 3 &&
  loopSrc.includes("y={236} size={16}"),
);

/* the value box honestly holds every REAL specimen at 16 u */
for (const b of bs) {
  const v = SPECIMENS[b.index].v;
  ok(`the value box holds "${v}" at ${MIN_U} u (76 wide, 8 padding)`, textW(v, MIN_U) <= 76 - 8 && 2 * halfH(MIN_U) <= 44);
}
/* the type badge honestly holds the REAL type name at 16 u */
for (const b of bs) {
  const t = SPECIMENS[b.index].t;
  ok(`the type badge holds "${t}" at ${MIN_U} u (44 wide, 8 padding)`, textW(t, MIN_U) <= 44 - 8 && 2 * halfH(MIN_U) <= 22);
}
/* the frame surrounds the settled box; the stacks keep their gaps:
   tag (34..62) → badge (71..93) → box (100..144), frame 68..146 */
ok("the announce frame surrounds the 76×44 value box",
  BENCH_X_C - 44 <= BENCH_X_C - 38 - 4 && BENCH_X_C + 44 >= BENCH_X_C + 38 + 4 &&
  BENCH_Y_C - 54 <= BENCH_Y_C - 22 - 8 && BENCH_Y_C - 54 + 78 >= BENCH_Y_C + 22 + 1);
ok("the type badge clears the value box below it (stack ≥ 2)", BENCH_Y_C - 51 + 22 <= BENCH_Y_C - 22 - 2);
ok("the name tag clears the badge stack below it (stack ≥ 6)", 34 + 28 <= BENCH_Y_C - 51 - 6);
ok("the value box enters from the queue inside the viewBox", QUEUE_X_C - 38 >= 2 && BENCH_X_C + 38 <= 478);

/* the static captions, both locales: inside the stage, and the
   co-visible rows never touch. The 184 row (values | type(x) |
   onward) holds for the WHOLE cycle in overlapping windows. */
const typeLine = `type(x) → <class '${SPECIMENS[bs[0].index].t}'>`;
for (const lang of ["ar", "en"]) {
  const T = PY_TYPES_LOOP_TEXTS[lang];
  for (const [key, x, y] of [["values", 90, BENCH_Y_C + 62], ["onward", 390, BENCH_Y_C + 62], ["theNameOwns", 379, 44], ["theBadgeRides", 240, 236]]) {
    const [l, r] = span(T[key], MIN_U, x);
    ok(`[${lang}] "${T[key]}" lies inside the 480 stage (x ${l.toFixed(0)}..${r.toFixed(0)})`, l >= 4 && r <= 476);
    ok(`[${lang}] "${T[key]}" sits inside the 270 stage (y band ${(y - halfH(MIN_U)).toFixed(1)}..${(y + halfH(MIN_U)).toFixed(1)})`, y - halfH(MIN_U) >= 2 && y + halfH(MIN_U) <= 268);
  }
  const vr = span(T.values, MIN_U, 90)[1];
  const [tl, tr] = span(typeLine, MIN_U, BENCH_X_C);
  const ol = span(T.onward, MIN_U, 390)[0];
  ok(`[${lang}] the readout row: values clears type(x) by ≥ 8 (gap ${(tl - vr).toFixed(1)})`, tl - vr >= 8);
  ok(`[${lang}] the readout row: type(x) clears onward by ≥ 8 (gap ${(ol - tr).toFixed(1)})`, ol - tr >= 8);
  const nl = span(T.theNameOwns, MIN_U, 379)[0];
  ok(`[${lang}] the name-owns caption clears the 68-wide tag by ≥ 8 (gap ${(nl - 274).toFixed(1)})`, nl - 274 >= 8);
  ok(`[${lang}] the name-owns caption clears the announce frame below it (≥ 6)`, 44 + halfH(MIN_U) <= BENCH_Y_C - 54 - 6);
  ok(`[${lang}] the bottom caption clears the readout row above it (≥ 6)`, 236 - halfH(MIN_U) >= BENCH_Y_C + 62 + halfH(MIN_U) + 6);
}

const f = failures();
if (f) {
  console.error(`✗ py-types-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-types-loop: all §6 loop laws green");
