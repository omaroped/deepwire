/*
 * PY-DICTS LOOP — the §6 loop laws as a test (D14-py-c).
 *
 *   Run: bun tests/ci/py-dicts-loop.test.mjs
 *
 * The loop shows ONE real dict key lookup per 24 s cycle. The
 * schedule comes from src/lib/python/dicts-clock.ts — the SAME
 * pure module the component renders. This test re-derives every
 * number independently and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real lookup over the real dict (the
 *         module's pairs are the stage's pairs): the scan starts
 *         at pair 0, compares keys IN ORDER, stops at the first
 *         match (early exit — no visit past the hit), and the
 *         answer opens only after the comparisons that reached it;
 *   - L3  every visibility window holds FULL contrast ≥ 2.5 s
 *         after its edge fades;
 *   - L4  the outro closes exactly at the wrap: the last frame
 *         equals the first (the complete dict), no jump;
 *   - the component file states the period, renders the pure
 *         module, keeps the inherited SMIL inventory (1
 *         animateTransform + 3 animate + 0 animateMotion — the
 *         motion-map baseline identity) and holds no literals.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  PY_LOOP_DUR, OUTRO_GLIDE_S, FADE_S, PLATEAU_FLOOR_S, plateauS,
} from "../../src/lib/python/iteration.ts";
import {
  DICT, ASK_INDEX, INTRO_S, ASK_S, CMP_S, ANS_S,
  compareSteps, askWindow, answerWindow, outroWindow, plateauOk,
} from "../../src/lib/python/dicts-clock.ts";
import { DRAWERS } from "../../src/components/animations/ambient/python/py-dicts-loop-texts.ts";
import { readFileSync } from "node:fs";

const near = (a, b) => Math.abs(a - b) < 1e-9;

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", Math.abs((PY_LOOP_DUR * 4) % 1) < 1e-9);

/* ---------- L5: the beats ARE the real lookup ---------- */
strictEq("the clock's dict IS the stage's dict (keys)", DICT.map((p) => p.k).join("|"), DRAWERS.map((d) => d.k).join("|"));
strictEq("the clock's dict IS the stage's dict (values)", DICT.map((p) => p.v).join("|"), DRAWERS.map((d) => d.v).join("|"));
ok("the asked key exists in the dict", ASK_INDEX >= 0 && ASK_INDEX < DICT.length);
const asked = DICT[ASK_INDEX].k;
let realHit = -1;
for (let i = 0; i < DICT.length; i++) {
  if (DICT[i].k === asked) { realHit = i; break; }
}
strictEq("the real scan's first match is the asked key's pair", realHit, ASK_INDEX);
const steps = compareSteps();
strictEq("one visit per compared pair — early exit, none past the match", steps.length, ASK_INDEX + 1);
steps.forEach((s, i) => {
  ok(`visit ${i} is pair ${i} — the scan is in order`, s.index === i);
  if (i > 0) ok(`visit ${i} opens when visit ${i - 1} closes (contiguous)`, near(s.at, steps[i - 1].until));
  ok(`visit ${i}'s verdict is the REAL key comparison`, s.verdict === (DICT[s.index].k === asked ? "hit" : "miss"));
});
strictEq("exactly one hit — the first match stops the lookup", steps.filter((s) => s.verdict === "hit").length, 1);
const hit = steps[steps.length - 1];
strictEq("the hit lands on the asked key's pair", hit.index, ASK_INDEX);
ok("the answer opens exactly when the hit closes — after the comparisons that reached it", near(answerWindow().at, hit.until) && answerWindow().at > steps[0].at);

/* ---------- the beat math fills exactly one 24 s clock ---------- */
strictEq("intro is 2 s", INTRO_S, 2);
strictEq("the ask beat is 3.8 s", ASK_S, 3.8);
strictEq("one comparison is 4 s", CMP_S, 4);
strictEq("the answer holds 6.6 s", ANS_S, 6.6);
const total = INTRO_S + ASK_S + steps.length * CMP_S + ANS_S + OUTRO_GLIDE_S;
ok(`intro + ask + ${steps.length} comparisons + answer + outro = the 24 s clock`, near(total, PY_LOOP_DUR));

/* ---------- L3: full-contrast plateaus ---------- */
const wins = [askWindow(), ...steps, answerWindow()];
for (const w of wins) {
  const p = plateauS(w.at, w.until);
  ok(`window [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S && plateauOk(w));
}
ok("the edge fades are symmetric and sub-second", FADE_S > 0 && FADE_S < 1);

/* ---------- L4: the seam by construction ---------- */
const out = outroWindow();
ok("the answer hands off exactly at the outro", near(out.at, answerWindow().until));
ok("the outro closes exactly at the wrap — last frame equals the first", near(out.until, PY_LOOP_DUR));
ok("the outro is the shared glide length", near(out.until - out.at, OUTRO_GLIDE_S));
ok("the cycle opens on the complete dict — the seam state, not mid-lookup", askWindow().at > 0);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-dicts-loop.tsx", import.meta.url), "utf8");
const clockSrc = readFileSync(new URL("../../src/lib/python/dicts-clock.ts", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = PY_LOOP_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", loopSrc.includes("compareSteps()") && loopSrc.includes("askWindow()") && loopSrc.includes("answerWindow()"));
ok("the dial rides the module's ask window", loopSrc.includes("frac(ask.at)") && loopSrc.includes("frac(ask.until)"));
ok("the windows use the shared FADE_S edge fades", loopSrc.includes("fade = FADE_S"));
ok("the clock reuses the shared iteration standard", clockSrc.includes('from "./iteration"') && clockSrc.includes("PY_LOOP_DUR - OUTRO_GLIDE_S") && clockSrc.includes("plateauS"));
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=`\$\{DUR\}s`/g, "")));
ok("one clock: no begin= side-phasing", !/begin="/.test(loopSrc));
ok("the SMIL inventory is preserved (1 animateTransform + 3 animate)", (loopSrc.match(/<animate[\s>]/g) || []).length === 3 && (loopSrc.match(/<animateTransform[\s>]/g) || []).length === 1);
ok("no animateMotion — the inherited inventory is exact", (loopSrc.match(/<animateMotion[\s>]/g) || []).length === 0);
ok("no motion-map claims — py-dicts declares no motionIdeas (unknown-idea would fail the gate)", !loopSrc.includes("data-motion-map"));
ok("no user-visible literals — the component holds no Arabic text", !/[\u0600-\u06FF]/.test(loopSrc));
ok("labels render from the texts file (additive keys)", loopSrc.includes("L.gate") && loopSrc.includes("L.idea") && loopSrc.includes("L.theCabinet"));

const f = failures();
if (f) {
  console.error(`✗ py-dicts-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-dicts-loop: all §6 loop laws green");
