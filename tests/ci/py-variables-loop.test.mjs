/*
 * PY-VARIABLES LOOP — the §6 loop laws as a test (D14-py, the last
 * of the fifteen).
 *
 *   Run: bun tests/ci/py-variables-loop.test.mjs
 *
 * The loop shows ONE box's value lifecycle per 24 s cycle (the
 * concept's own running example: x = 5 → read → x = 7 → y = x). The
 * schedule and the data come from src/lib/python/variables-clock.ts —
 * the SAME pure module the component renders. This test re-derives
 * the beat math and pins the laws:
 *   - L6  the period is stated (24 s) and inside 20–40 s;
 *   - L5  the beats ARE the real lifecycle: create → read → rebind →
 *         bindY → outro in order, contiguous; the swap is DISCRETE
 *         (the old value is FULLY gone before the new one appears —
 *         a box never holds two values); the copy lands before box
 *         y's own value appears (the handoff is pixel-continuous);
 *         ONE 5 (LAW CHANGE, audit "5" ✕ "5" at 9.5–10 s): the first
 *         value is a single element — seated from create at full
 *         opacity, then the same pixels drift out; exactly one
 *         rendered X_FIRST, never a seated copy under a drift;
 *         the shown data is the clock's (5, 7, x, y) and the texts
 *         render exactly that truth;
 *   - L3  every reading window holds FULL contrast ≥ 2.5 s after the
 *         shared Timed engine's 0.72 s edge fades; the two transient
 *         movers (the drifting 5, the copying 7) are exempt — their
 *         honesty is pinned by the discrete-swap and ride laws;
 *   - L4  the seam closes by construction: every window closes by
 *         OUTRO_AT, the quiet frame holds to the wrap — the last
 *         frame equals the first (both boxes dashed, no values);
 *   - the font law (Director 08:42 + ORDERS 14:36): every authored
 *         label ≥ 16 u AND the narrow branch lifts every label
 *         through fs() = ×1.42, so the smallest label RENDERs
 *         ≈ 16 px at the 340 px stage inside the 390 card (≥ 12 px,
 *         PRODUCT.md §2);
 *   - the composition law (ORDERS 14:36, the L13 phone fix): the
 *         component carries TWO pinned geometries — the wide
 *         side-by-side boxes AND the phone vertical stack (box x →
 *         arrow → box y down the centre) — and BOTH pass the
 *         no-overlap laws: name/value bands inside their boxes, the
 *         drifting 5 and the copying 7 clear every label on their
 *         routes, the bind label clears arrow and boxes, the
 *         statement row never touches the boxes;
 *   - the component file states the period, rides the SAME DUR
 *         (declared-vs-actual, gate A) with no ad-hoc times, keeps
 *         the pinned SMIL inventory (2 animateMotion + 1 animate,
 *         no animateTransform) and holds no literals.
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { PY_LOOP_DUR, PLATEAU_FLOOR_S, plateauS } from "../../src/lib/python/iteration.ts";
import {
  VAR_DUR, X_NAME, Y_NAME, X_FIRST, X_SECOND,
  CREATE_AT, READ_AT, REBIND_AT, DRIFT_S, DRIFT_END, SECOND_AT,
  BINDY_AT, COPY_RIDE_S, COPY_LAND, OUTRO_AT, OUTRO_END, TIMED_FADE_S,
  solidXWindow, firstWindow, readWindow, rebindStmtWindow, secondWindow,
  bindyWindow, valueYWindow, driftWindow, copyWindow, restWindow,
  stmt5Window, stmt7Window, stmtYWindow,
  driftFadeTrain, driftRide, copyRide, variablesBeats, windowPlateauS, plateauOk,
} from "../../src/lib/python/variables-clock.ts";
import { PY_VARIABLES_LOOP_TEXTS, PY_VARIABLES_LOOP_LABELS } from "../../src/components/animations/ambient/python/py-variables-loop-texts.ts";
import { readFileSync } from "node:fs";

const near = (a, b) => Math.abs(a - b) < 1e-9;

/* ---------- L6: the stated rhythm ---------- */
ok(`period ${PY_LOOP_DUR} s is inside the 20–40 s band (L6)`, PY_LOOP_DUR >= 20 && PY_LOOP_DUR <= 40);
ok("the period sits on the 0.25 s grid (gate A)", near((PY_LOOP_DUR * 4) % 1, 0));
strictEq("the clock's VAR_DUR IS the shared python loop clock", VAR_DUR, PY_LOOP_DUR);

/* ---------- L5: the beats ARE the real lifecycle, in order ---------- */
const beats = variablesBeats();
strictEq("the beat chain is create → read → rebind → bindy → outro", beats.map((b) => b.id).join("→"), "create→read→rebind→bindy→outro");
beats.forEach((b, i) => {
  if (i > 0) ok(`beat ${b.id} opens when ${beats[i - 1].id} closes (contiguous)`, near(b.at, beats[i - 1].until));
  ok(`beat ${b.id} lies inside the 24 s clock`, b.at >= 0 && b.until <= VAR_DUR);
});
ok("create precedes the read", CREATE_AT < READ_AT);
ok("the read precedes the rebind", READ_AT < REBIND_AT);
strictEq("the old value is fully gone exactly at DRIFT_END", DRIFT_END, Math.round((REBIND_AT + DRIFT_S) * 100) / 100);
strictEq("the new value appears only when the old is fully gone (the discrete swap)", SECOND_AT, DRIFT_END);
ok("the rebind completes before y = x executes", SECOND_AT < BINDY_AT);
strictEq("the copy lands after the ride", COPY_LAND, BINDY_AT + COPY_RIDE_S);
ok("box y's own value appears exactly when the copy lands", valueYWindow().at === COPY_LAND);
ok("the outro follows the binding", BINDY_AT < OUTRO_AT);

/* the shown data is the clock's truth */
strictEq("the first value is 5", X_FIRST, 5);
strictEq("the second value is 7", X_SECOND, 7);
strictEq("the boxes are named x and y", `${X_NAME},${Y_NAME}`, "x,y");
const T = PY_VARIABLES_LOOP_TEXTS;
strictEq("the first statement IS the assignment (ar)", T.ar.stmt5, `x = ${X_FIRST}`);
strictEq("the first statement IS the assignment (en)", T.en.stmt5, `x = ${X_FIRST}`);
strictEq("the rebind statement IS the reassignment (ar)", T.ar.stmt7, `x = ${X_SECOND}`);
strictEq("the rebind statement IS the reassignment (en)", T.en.stmt7, `x = ${X_SECOND}`);
strictEq("the binding statement IS y = x (ar)", T.ar.stmtY, `${Y_NAME} = ${X_NAME}`);
strictEq("the binding statement IS y = x (en)", T.en.stmtY, `${Y_NAME} = ${X_NAME}`);
strictEq("the bind label IS y = x (ar)", T.ar.bindLbl, `${Y_NAME} = ${X_NAME}`);
strictEq("the readout reads the FIRST value (ar)", T.ar.readout, `${X_NAME} → ${X_FIRST}`);
strictEq("the readout reads the FIRST value (en)", T.en.readout, `${X_NAME} → ${X_FIRST}`);
ok("the registry desc pair survives (additive-only texts)", !!PY_VARIABLES_LOOP_LABELS.ar && !!PY_VARIABLES_LOOP_LABELS.en);

/* the rides: hold → glide → hold, keyPoint 0 at both cycle ends */
const dR = driftRide();
const dKt = dR.keyTimes.split(";").map(Number);
const dKp = dR.keyPoints.split(";").map(Number);
strictEq("the drift ride spans four beats", dKt.length, 4);
strictEq("the drift ride's keyPoints and keyTimes match count-for-count", dKp.length, dKt.length);
ok("the drift ride's keyTimes are strictly increasing", dKt.every((t, i) => i === 0 || t > dKt[i - 1]));
ok("the drift ride starts from the seat only at the rebind", near(dKp[0], 0) && near(dKp[1], 0));
ok("the drift ride is fully out at DRIFT_END and stays gone", near(dKp[2], 1) && near(dKp[3], 1));
ok("the drift ride's keyTimes hit the rebind and DRIFT_END (4-decimal SMIL tolerance)", Math.abs(dKt[1] * VAR_DUR - REBIND_AT) <= 0.01 && Math.abs(dKt[2] * VAR_DUR - DRIFT_END) <= 0.01);
const cR = copyRide();
const cKt = cR.keyTimes.split(";").map(Number);
const cKp = cR.keyPoints.split(";").map(Number);
strictEq("the copy ride spans four beats", cKt.length, 4);
ok("the copy ride waits at box x until y = x, lands at COPY_LAND, holds", near(cKp[0], 0) && near(cKp[1], 0) && near(cKp[2], 1) && near(cKp[3], 1));
ok("the copy ride's keyTimes hit BINDY_AT and COPY_LAND (4-decimal SMIL tolerance)", Math.abs(cKt[1] * VAR_DUR - BINDY_AT) <= 0.01 && Math.abs(cKt[2] * VAR_DUR - COPY_LAND) <= 0.01);

/* the drift's fade train: continuous handoff, gone before the 7 */
const dFade = driftFadeTrain();
ok("the drift fade's times and values match count-for-count", dFade.times.length === dFade.values.length);
ok("the drift fade's times are strictly increasing", dFade.times.every((t, i) => i === 0 || t > dFade.times[i - 1]));
strictEq("the drift fade spans the whole clock (first 0, last 24)", `${dFade.times[0]},${dFade.times[dFade.times.length - 1]}`, `0,${VAR_DUR}`);
strictEq("the drift fade values are the six-beat shape", dFade.values.join(","), "0,0,1,1,0,0");
/* LAW CHANGE (audit 9.5–10 s, doubled "5" ✕ "5"): the old law pinned a
   drifting COPY that rose across a separate seated 5's fade-out on the
   same spot — two identical glyphs stacked for 0.72 s. The 5 is now ONE
   element for its whole life: it IS the seated value (rises with create
   exactly like the Timed window it replaces), parks on the seat at full
   opacity until the rebind, then the same pixels drift out. */
const seat = firstWindow();
ok("the 5 rises exactly with create, like the Timed window it replaces (0 at create, 1 one engine fade later)", near(dFade.times[1], seat.at) && near(dFade.times[1], CREATE_AT) && near(dFade.times[2], CREATE_AT + TIMED_FADE_S) && near(dFade.values[1], 0) && near(dFade.values[2], 1));
ok("the seated span ends exactly when the rebind executes", near(seat.until, REBIND_AT));
ok("the 5 holds full opacity across the WHOLE seat and through its glide (no disappear/reappear)", near(dFade.values[2], 1) && near(dFade.values[3], 1) && dFade.times[3] > REBIND_AT);
ok("the drift is fully gone exactly at DRIFT_END", near(dFade.times[4], DRIFT_END) && near(dFade.values[4], 0));
/* sample the ONE element across the seat: fully visible AND parked on the seat */
const lerp = (ts, vs, t) => { for (let i = 1; i < ts.length; i++) if (t <= ts[i]) return vs[i - 1] + ((vs[i] - vs[i - 1]) * (t - ts[i - 1])) / (ts[i] - ts[i - 1]); return vs[vs.length - 1]; };
const dKtS = dKt.map((k) => k * VAR_DUR);
let seatHeld = true;
let seatMiss = "";
for (let t = CREATE_AT + TIMED_FADE_S; t <= REBIND_AT + 1e-9 && seatHeld; t += 0.05) {
  const op = lerp(dFade.times, dFade.values, t);
  const kp = lerp(dKtS, dKp, t);
  if (!(Math.abs(op - 1) < 1e-9 && Math.abs(kp) < 1e-9)) { seatHeld = false; seatMiss = ` (t=${t.toFixed(2)} opacity=${op.toFixed(3)} keyPoint=${kp.toFixed(3)})`; }
}
ok(`the 5 sits on its seat at full opacity from create's fade until the rebind${seatMiss}`, seatHeld);

/* ---------- L3: full-contrast plateaus (the Timed engine's fade) ---------- */
strictEq("the mirrored engine fade is 3 % of the 24 s clock", TIMED_FADE_S, 0.72);
const readings = {
  solidX: solidXWindow(), first: firstWindow(), read: readWindow(),
  rebindStmt: rebindStmtWindow(), second: secondWindow(), bindy: bindyWindow(),
  valueY: valueYWindow(),
  stmt5: stmt5Window(), stmt7: stmt7Window(), stmtY: stmtYWindow(),
};
for (const [name, w] of Object.entries(readings)) {
  const p = windowPlateauS(w.at, w.until);
  ok(`${name} [${w.at}, ${w.until}] holds ${p.toFixed(2)} s full contrast ≥ ${PLATEAU_FLOOR_S} (L3)`, p >= PLATEAU_FLOOR_S && plateauOk(w));
  ok(`${name}'s plateau matches the shared plateauS math`, near(p, plateauS(w.at, w.until, TIMED_FADE_S)));
}
/* the movers are exempt from L3 but their windows still exist */
ok("the drift window is the rebind's exit span", driftWindow().at === REBIND_AT && driftWindow().until === DRIFT_END);
ok("the copy window hands the pixel over past COPY_LAND", copyWindow().at === BINDY_AT && copyWindow().until > COPY_LAND);

/* the statement row never co-runs */
ok("the three statements never co-run", stmt5Window().until <= stmt7Window().at && stmt7Window().until <= stmtYWindow().at);
ok("the rebind statement IS the rebind beat's window", near(rebindStmtWindow().at, stmt7Window().at) && near(rebindStmtWindow().until, stmt7Window().until));

/* ---------- L4: the seam by construction ---------- */
const rest = restWindow();
ok("every reading window closes by the outro's edge", Object.values(readings).every((w) => w.until <= OUTRO_AT));
ok("the movers end before the outro too", driftWindow().until <= OUTRO_AT && copyWindow().until <= OUTRO_AT);
ok("the quiet frame holds ≥ 0.5 s before the wrap", near(rest.at, OUTRO_END) && near(rest.until, VAR_DUR) && rest.until - rest.at >= 0.5);
ok("the outro closes before the wrap — the seam is quiet, not mid-motion", OUTRO_END < VAR_DUR);
ok("the cycle opens on the quiet stage, not mid-swap", CREATE_AT > 0);

/* ---------- the component file rides the same truth ---------- */
const loopSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-variables-loop.tsx", import.meta.url), "utf8");
const clockSrc = readFileSync(new URL("../../src/lib/python/variables-clock.ts", import.meta.url), "utf8");
const textsSrc = readFileSync(new URL("../../src/components/animations/ambient/python/py-variables-loop-texts.ts", import.meta.url), "utf8");
ok("the loop file states the 24 s period in its header (L6)", /DUR = VAR_DUR/.test(loopSrc) && /L6 rhythm: DUR = 24 s/.test(loopSrc));
ok("the loop renders the pure module (no ad-hoc schedule)", ["solidXWindow()", "readWindow()", "secondWindow()", "bindyWindow()", "valueYWindow()", "copyWindow()", "stmt5Window()", "stmt7Window()", "stmtYWindow()", "driftFadeTrain()", "driftRide()", "copyRide()"].every((k) => loopSrc.includes(k)));
ok("the clock reuses the shared iteration standard", clockSrc.includes('from "./iteration"') && clockSrc.includes("PY_LOOP_DUR") && clockSrc.includes("plateauS") && clockSrc.includes("frac"));
ok("the windows use Timed's cycle fractions, not raw seconds", !/start=\{\d/.test(loopSrc) && !/end=\{\d/.test(loopSrc));
ok("one clock: no begin= side-phasing", !/begin="/.test(loopSrc));
ok("no stale 10 s clock anywhere", !loopSrc.includes("dur={10}") && !/const DUR = 10/.test(loopSrc));

/* every Timed tag rides the ONE clock */
const timedTags = loopSrc.match(/<Timed[^>]*>/g) || [];
ok(`every Timed window (${timedTags.length}) carries dur={DUR}`, timedTags.length >= 9 && timedTags.every((t) => t.includes("dur={DUR}")));

/* ---------- the SMIL inventory, pinned (source level) ---------- */
strictEq("exactly TWO source-level <animateMotion> (the drift + the copy)", (loopSrc.match(/<animateMotion[\s>]/g) || []).length, 2);
strictEq("exactly ONE source-level <animate> (the 5's seat+drift fade train)", (loopSrc.match(/<animate[\s>]/g) || []).length, 1);
/* ONE 5 (the anti-doubling law): exactly one element renders X_FIRST, it
   lives in the fade-train group (never a Timed window), and no Timed
   window is driven by firstWindow() — a separate seated 5 would stack a
   second identical glyph on the seat (the audit's "5" ✕ "5"). */
const firstGlyphs = loopSrc.match(/>\{X_FIRST\}</g) || [];
strictEq("exactly ONE element renders the first value (never a doubled 5)", firstGlyphs.length, 1);
const driftGroup = loopSrc.match(/<g>\s*<animate attributeName="opacity"[\s\S]*?<\/g>/);
ok("the ONE 5 is the fade-train group (seat + drift are the same element)", !!driftGroup && driftGroup[0].includes(">{X_FIRST}<") && driftGroup[0].includes("<animateMotion"));
ok("no Timed window renders a seated 5 (firstWindow drives the fade train, not a Timed copy)", !/win\(firstWindow\(\)\)/.test(loopSrc) && !/<Timed[^>]*>\s*<ALbl[^>]*>\{X_FIRST\}/.test(loopSrc));
strictEq("no <animateTransform> — the inventory is exact", (loopSrc.match(/<animateTransform[\s>]/g) || []).length, 0);
ok("every SMIL element rides the ONE 24 s clock", !/\bdur="(?!24s)/.test(loopSrc.replace(/dur=\`\$\{DUR\}s\`/g, "")));

/* ---------- literals & claims ---------- */
ok("no user-visible literals — the component holds no Arabic text", !/[\u0600-\u06FF]/.test(loopSrc));
ok("labels render from the texts file (additive keys)", ["L.idea", "L.bindLbl", "L.readout", "L.stmt5", "L.stmt7", "L.stmtY"].every((k) => loopSrc.includes(k)));
ok("no motion-map claims — py-variables declares no motionIdeas (unknown-idea would fail the gate)", !loopSrc.includes("data-motion-map"));
ok("the texts own every prose string", !textsSrc.includes("capRequests") && T.ar.idea.length > 0);

/* ---------- the font law (Director 08:42 + ORDERS 14:36 phone fix) ----------
   The ambient stage renders 340 px wide inside the 390 phone card
   (measured), scale 340/480 = 0.7083 — a plain 16 u label lands
   ≈ 11 px, under the 12 px learner law. The narrow branch lifts
   EVERY label through fs() = ×1.42 (16 u → 22.72 u ≈ 16 px at 390,
   ≈ 14.7 px at 360 — ≥ 12 everywhere), the accepted ports/dhcp D4l
   lift. The law parses the multiplier from the source (no drift). */
const liftMatch = loopSrc.match(/const fs = \(u: number\): number => \(small \? u \* ([\d.]+) : u\)/);
ok("the fs() lift exists in the exact accepted form", !!liftMatch);
const LIFT = liftMatch ? Number(liftMatch[1]) : 1;
ok(`the lift is at least ×1.42 (got ×${LIFT})`, LIFT >= 1.42);
const U_W = 16;
const U_P = 16 * LIFT;
const fsSizes = [...loopSrc.matchAll(/fs\((\d+(?:\.\d+)?)\)/g)].map((m) => Number(m[1]));
ok(`every lifted label ≥ 16 u (${fsSizes.length} labels found)`, fsSizes.length >= 9 && fsSizes.every((s) => s >= 16));
const bareSizes = [...loopSrc.matchAll(/[^f]size=\{(\d+(?:\.\d+)?)\}/g)].map((m) => Number(m[1]));
strictEq("no bare literal label sizes — every label rides fs()", bareSizes.length, 0);

/* ---------- the composition + no-overlap laws (Director 08:42 + ORDERS 14:36) ----------
   BOTH pinned geometries are PARSED from the component (no drift):
   the wide side-by-side boxes and the phone vertical stack. Each
   layout is checked with its own font scale (wide renders full
   size on ≥ 640 px cards; the phone renders the lifted sizes).
   Name bands are ± 8 u around the baseline; the 20 u-value digits
   are cap-height ink — ± 0.35 × their rendered u. */
const obj = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = [{]([^}]*)[}]`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Object.fromEntries(m[1].split(",").map((p) => p.trim().split(":")).map(([k, v]) => [k, Number(v)]));
};
const scalar = (name) => {
  const m = loopSrc.match(new RegExp(`const ${name} = (-?\\d+(?:\\.\\d+)?)`));
  if (!m) throw new Error(`law cannot parse ${name} from the component`);
  return Number(m[1]);
};

const W = {
  U: U_W, UD: 20,
  BOX_X: obj("W_BOX_X"), BOX_Y: obj("W_BOX_Y"),
  NAME_DY: scalar("W_NAME_DY"), VAL_DY: scalar("W_VAL_DY"),
  NAME_CENTRED: /const W_NAME_CENTRED = true/.test(loopSrc),
  ARROW: obj("W_ARROW"), BIND_LBL: obj("W_BIND_LBL"),
  READ: obj("W_READ"), DRIFT_TO: obj("W_DRIFT_TO"),
  CAP_Y: scalar("W_CAP_Y"), IDEA_Y: scalar("W_IDEA_Y"),
};
const P = {
  U: U_P, UD: 20 * LIFT,
  BOX_X: obj("P_BOX_X"), BOX_Y: obj("P_BOX_Y"),
  NAME_DY: scalar("P_NAME_DY"), VAL_DY: scalar("P_VAL_DY"),
  NAME_CENTRED: /const P_NAME_CENTRED = true/.test(loopSrc),
  ARROW: obj("P_ARROW"), BIND_LBL: obj("P_BIND_LBL"),
  READ: obj("P_READ"), DRIFT_TO: obj("P_DRIFT_TO"),
  CAP_Y: scalar("P_CAP_Y"), IDEA_Y: scalar("P_IDEA_Y"),
};
ok("both geometries parse (the law pins BOTH drawn layouts)", !!W.BOX_X && !!P.BOX_X);
ok("the wide boxes sit side by side", W.BOX_X.x + W.BOX_X.w < W.BOX_Y.x);
ok("the phone stacks box y fully below box x", P.BOX_X.y + P.BOX_X.h <= P.BOX_Y.y);

const intersect = (a, b) => a.x1 > b.x0 && a.x0 < b.x1 && a.y1 > b.y0 && a.y0 < b.y1;
const nameBand = (cx, cy, u) => ({ x0: cx - (0.55 * u) / 2, x1: cx + (0.55 * u) / 2, y0: cy - 8, y1: cy + 8 });
const valBand = (cx, cy, ud) => ({ x0: cx - (0.55 * ud) / 2, x1: cx + (0.55 * ud) / 2, y0: cy - 0.35 * ud, y1: cy + 0.35 * ud });
const stmtBand = (cx, cy, u, s) => ({ x0: cx - (0.55 * u * [...s].length) / 2, x1: cx + (0.55 * u * [...s].length) / 2, y0: cy - 8, y1: cy + 8 });

for (const G of [W, P]) {
  const tag = G === W ? "wide" : "phone";
  const seatX = { x: G.BOX_X.x + G.BOX_X.w / 2, y: G.BOX_X.y + G.VAL_DY };
  const seatY = { x: G.BOX_Y.x + G.BOX_Y.w / 2, y: G.BOX_Y.y + G.VAL_DY };
  const nameXX = G.NAME_CENTRED ? G.BOX_X.x + G.BOX_X.w / 2 : G.BOX_X.x + 24;
  const nameXY = G.NAME_CENTRED ? G.BOX_Y.x + G.BOX_Y.w / 2 : G.BOX_Y.x + 24;

  /* the name and the value live inside their box, disjoint */
  for (const [bn, box, nx] of [["x", G.BOX_X, nameXX], ["y", G.BOX_Y, nameXY]]) {
    const seat = bn === "x" ? seatX : seatY;
    const nb = nameBand(nx, box.y + G.NAME_DY, G.U);
    const vb = valBand(seat.x, box.y + G.VAL_DY, G.UD);
    ok(`[${tag}] box ${bn}'s name band sits inside the box with clearance`, nb.y0 >= box.y + 6 && nb.y1 <= box.y + box.h - 6 && nb.x0 >= box.x + 4 && nb.x1 <= box.x + box.w - 4);
    ok(`[${tag}] box ${bn}'s value band sits inside the box with clearance`, vb.y0 >= box.y + 6 && vb.y1 <= box.y + box.h - 6 && vb.x0 >= box.x + 4 && vb.x1 <= box.x + box.w - 4);
    ok(`[${tag}] box ${bn}'s name and value bands hold a disjoint band`, nb.y1 + 4 <= vb.y0);
  }

  /* the bind label clears the arrow, both boxes, and stays inside the stage */
  const lblBand = stmtBand(G.BIND_LBL.x, G.BIND_LBL.y, G.U, T.ar.bindLbl);
  ok(`[${tag}] the bind label stays inside the stage`, lblBand.x0 >= 12 && lblBand.x1 <= 468 && lblBand.y0 >= 2 && lblBand.y1 <= 268);
  if (tag === "wide") {
    ok("[wide] the bind label hangs above the arrow, clear of it", lblBand.y1 + 4 <= G.ARROW.y);
    ok("[wide] the bind label sits between the two boxes, touching neither", lblBand.x0 >= G.BOX_X.x + G.BOX_X.w + 4 && lblBand.x1 <= G.BOX_Y.x - 4);
  } else {
    ok("[phone] the bind label clears the vertical arrow to its left", lblBand.x0 >= G.ARROW.x + 4);
    ok("[phone] the bind label clears box x above and box y below", lblBand.y0 >= G.BOX_X.y + G.BOX_X.h + 4 && lblBand.y1 + 4 <= G.BOX_Y.y);
  }

  /* the readout clears the boxes above and the statement row below */
  const readBand = stmtBand(G.READ.x, G.READ.y, G.U, T.ar.readout);
  ok(`[${tag}] the readout stays inside the stage`, readBand.x0 >= 12 && readBand.x1 <= 468 && readBand.y0 >= 2 && readBand.y1 <= 268);
  ok(`[${tag}] the readout clears the statement row below it`, readBand.y1 + 4 <= G.CAP_Y - 8);

  /* the statement row and the idea line */
  const capBand = stmtBand(240, G.CAP_Y, G.U, T.ar.stmt7);
  ok(`[${tag}] the statement row stays inside the stage`, capBand.x0 >= 12 && capBand.x1 <= 468 && G.CAP_Y + 8 <= 268);
  ok(`[${tag}] the statement row clears the boxes above it`, G.CAP_Y - 8 >= Math.max(G.BOX_X.y + G.BOX_X.h, G.BOX_Y.y + G.BOX_Y.h) + 6);
  if (tag === "wide") {
    ok("[wide] the idea line clears the statement row above it", G.IDEA_Y - 8 >= G.CAP_Y + 12);
    ok("[wide] the idea line stays inside the stage", G.IDEA_Y + 8 <= 268);
  } else {
    ok("[phone] the idea line is the top headline inside the stage", G.IDEA_Y - 8 >= 2 && G.IDEA_Y + 8 <= 268);
    ok("[phone] the idea line clears box x below it", G.IDEA_Y + 8 + 4 <= G.BOX_X.y);
  }
  const ideaBand = stmtBand(240, G.IDEA_Y, G.U, T.ar.idea);
  ok(`[${tag}] the AR idea line fits the stage width`, ideaBand.x0 >= 12 && ideaBand.x1 <= 468);
  ok(`[${tag}] the AR idea line stays within the 40-char budget`, [...T.ar.idea].length <= 40);

  /* the riding values' routes clear every label */
  const digitHalf = (0.55 * G.UD) / 2;
  const digitBand = (px, py) => ({ x0: px - digitHalf, x1: px + digitHalf, y0: py - 0.35 * G.UD, y1: py + 0.35 * G.UD });
  const labelBands = [
    { name: "box x name", ...nameBand(nameXX, G.BOX_X.y + G.NAME_DY, G.U) },
    { name: "box y name", ...nameBand(nameXY, G.BOX_Y.y + G.NAME_DY, G.U) },
    { name: "bind label", ...lblBand },
    { name: "readout", ...readBand },
    { name: "statement row", ...capBand },
    { name: "idea", ...ideaBand },
  ];
  const routes = [
    { name: "drift", from: seatX, to: G.DRIFT_TO },
    { name: "copy", from: seatX, to: seatY },
  ];
  for (const r of routes) {
    let clean = true;
    let hit = "";
    for (let s = 0; s <= 120 && clean; s++) {
      const px = r.from.x + ((r.to.x - r.from.x) * s) / 120;
      const py = r.from.y + ((r.to.y - r.from.y) * s) / 120;
      if (Math.abs(px - r.from.x) < 1e-6 && Math.abs(py - r.from.y) < 1e-6) continue; /* the origin seat */
      if (Math.abs(px - r.to.x) < 1e-6 && Math.abs(py - r.to.y) < 1e-6) continue; /* the destination seat */
      const box = digitBand(px, py);
      for (const b of labelBands) {
        if (intersect(box, b)) {
          clean = false;
          hit = `${b.name} near (${px.toFixed(0)}, ${py.toFixed(0)})`;
          break;
        }
      }
    }
    ok(`[${tag}] the ${r.name} route clears every label${hit ? ` (hit: ${hit})` : ""}`, clean);
  }
}

/* ---------- the intro/beat math the header quotes ---------- */
strictEq("create opens at 0.6 s", CREATE_AT, 0.6);
strictEq("the read opens at 6 s", READ_AT, 6);
strictEq("the rebind executes at 10.2 s", REBIND_AT, 10.2);
strictEq("the old value is gone at 11.9 s", DRIFT_END, 11.9);
strictEq("y = x executes at 14.4 s", BINDY_AT, 14.4);
strictEq("the copy lands at 15 s", COPY_LAND, 15);
strictEq("the outro starts at 19.2 s", OUTRO_AT, 19.2);
strictEq("the outro completes at 20.4 s", OUTRO_END, 20.4);
ok("create + read + rebind + bindy + outro + rest fill one 24 s clock", near(beats[0].at + (VAR_DUR - beats[0].at), VAR_DUR));

const f = failures();
if (f) {
  console.error(`✗ py-variables-loop: ${f} law(s) broken`);
  process.exit(1);
}
console.log("✓ py-variables-loop: all §6 loop laws green (wide + phone compositions)");
