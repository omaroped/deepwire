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

/* motion-map baseline: py-types declares no motionIdeas, so the
   loop claims none — the unknown-idea gate can never trip */
const yaml = readFileSync(new URL("../../courses/python/concepts/py-types/content.yaml", import.meta.url), "utf8");
ok("py-types declares no motionIdeas — the loop holds no motion-map claims", !/motionIdeas:/.test(yaml) && !loopSrc.includes("data-motion-map"));

ok("no user-visible literals — the component holds no Arabic text", !/[\u0600-\u06FF]/.test(loopSrc));
ok("labels render from the texts file", loopSrc.includes("L.values") && loopSrc.includes("L.onward") && loopSrc.includes("L.theNameOwns") && loopSrc.includes("L.theBadgeRides"));
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-types-loop-texts.ts", import.meta.url), "utf8");
ok("the texts file keeps its inherited keys (additive-only contract)", ["values:", "onward:", "theNameOwns:", "theBadgeRides:"].every((k) => textsSrc.includes(k)));

const f = failures();
if (f) {
  console.error(`✗ py-types-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-types-loop: all §6 loop laws green");
