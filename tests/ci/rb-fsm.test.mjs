/*
 * RB-FSM — the D13 state-machine + corridor laws as a test
 * (Director 09:37 order, item 1; master pattern: rb-slam.test.mjs).
 *
 *   Run: bun tests/ci/rb-fsm.test.mjs   (bun imports TS natively)
 *
 * The scene draws ONLY from src/lib/fsm/fsm.ts, so these asserts
 * pin the module itself — the machine table it runs and the metre
 * corridor world its steps render:
 *   - TABLE TRUTH: five ordered states, six transitions pinned as
 *     data (from → to + event), the loop hop sequence chains hop to
 *     hop starting at the initial state;
 *   - GUARDS FIRE EXACTLY: the input space is enumerated (all 2^6 =
 *     64 FsmInput combos) — every guard is true exactly when its own
 *     bit is set, and from+guard → to holds for every (state, input)
 *     firing pair; nothing fires on the empty input;
 *   - NO DEAD STATE: every state is reachable from the initial state
 *     through the table, and every non-terminal state (all of them —
 *     mission done closes the cycle) has ≥ 1 outgoing transition;
 *   - CORRIDOR GEOMETRY: the 8 m route, the 0.5 × 0.30 m obstacle
 *     rect, the 0.6 m detour waypoints, the 0.10 m-short freeze
 *     (front edge, footprint clear), and the 0.15 m box-top clearance
 *     are the module's exact numbers; the mission + detour rides are
 *     continuous (no jumps between consecutive samples) and every
 *     sampled pose — plus the freeze — stays inside BOUNDS; from the
 *     event step on (ride + freeze) the chassis never overlaps the
 *     box; the rides are deterministic;
 *   - HYDRATION: every exported float (constants + sampled pose
 *     outputs) carries ≤ 2 decimals (q2);
 *   - KIT TRUTH: the scene imports its world from the module (poses,
 *     corridor, table) and hand-places NO metre numbers; its glyphs
 *   still come from "./rb-kit" through ONE module-scope fitView view;
 *   - HYGIENE: /drone/i → zero in the fsm module + scene + labels.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";
import {
  ROUTE_LEN, CHASSIS_LEN, CHASSIS_WID, HALF_LEN, HALF_W,
  OBS, DETOUR_Y, DETOUR, MARGIN, BOUNDS, FREEZE, FREEZE_GAP_M,
  MISSION_X0, MISSION_X1, BOB_M, RIDE_TIMES, RIDE_WAYPOINTS,
  missionPose, ridePose,
  STATES, INITIAL_STATE, TERMINAL_STATES, TRANSITIONS, EVENT_FLAG,
  nextState, LOOP_SEQUENCE,
} from "../../src/lib/fsm/fsm.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const near = (a, b, eps) => Math.abs(a - b) <= eps;

/* ---------- A. TABLE TRUTH: the machine is the data ---------- */
const FLAG_KEYS = ["started", "obstacleAhead", "avoidCommanded", "pathClear", "routeReacquired", "missionDone"];
strictEq("five states, in the scene's pill order", JSON.stringify(STATES),
  JSON.stringify(["idle", "patrol", "obstacle", "avoid", "resume"]));
ok("INITIAL_STATE is a real state (idle)", STATES.includes(INITIAL_STATE) && INITIAL_STATE === "idle");
strictEq("no terminal state — mission done closes the cycle back to idle", TERMINAL_STATES.length, 0);
strictEq("six transitions (the six beats the steps teach)", TRANSITIONS.length, 6);
strictEq("the table pinned exactly (from → to via event)",
  JSON.stringify(TRANSITIONS.map((t) => [t.from, t.to, t.event])),
  JSON.stringify([
    ["idle", "patrol", "start"],
    ["patrol", "obstacle", "see"],
    ["obstacle", "avoid", "avoidCmd"],
    ["avoid", "resume", "clear"],
    ["resume", "patrol", "resume"],
    ["patrol", "idle", "done"],
  ]));
ok("every transition's from/to is a real state, every event has its one flag",
  TRANSITIONS.every((t) => STATES.includes(t.from) && STATES.includes(t.to)
    && EVENT_FLAG[t.event] !== undefined
    && TRANSITIONS.filter((u) => u.event === t.event).length === 1));
strictEq("EVENT_FLAG maps each event to a distinct FsmInput bit (all six flags, one per event)",
  JSON.stringify(TRANSITIONS.map((t) => EVENT_FLAG[t.event]).sort()),
  JSON.stringify(FLAG_KEYS.slice().sort()));
ok("the loop hop sequence chains hop to hop and starts at the initial state",
  LOOP_SEQUENCE.length === 6 && LOOP_SEQUENCE[0].from === INITIAL_STATE
  && LOOP_SEQUENCE.every((h, k) => k === 0 || h.from === LOOP_SEQUENCE[k - 1].to));

/* P1 (16:16Z): the loop's pills and event chips rendered 8.5 px at 390
   (12 u on the measured 0.708 shell scale — 480 u → 340 px). Every pill
   label and event chip is now 18 u = 12.7 px rendered, and the pills
   grew to hold the widest lang string + 14 u padding. The law pins the
   SOURCE sizes so the px ratchet holds. */
{
  const loopSrc = readFileSync(join(ROOT, "src/components/animations/ambient/robotics/rb-fsm-loop.tsx"), "utf8");
  const alblSizes = [...loopSrc.matchAll(/<ALbl[^>]*size=\{\s*([\d.]+)\s*\}/g)].map((m) => Number(m[1]));
  const worstLbl = alblSizes.length ? Math.min(...alblSizes) : 0;
  ok(`fsm loop: every pill ALbl size ≥ 18 u (worst ${worstLbl} of ${alblSizes.length} source elements → 5 pills drawn ≥ ${(worstLbl * 0.708).toFixed(1)} px rendered at 390 — PRODUCT §2)`,
    alblSizes.length >= 1 && worstLbl >= 18);
  const chipSizes = [...loopSrc.matchAll(/fontSize=\{\s*([\d.]+)\s*\}/g)].map((m) => Number(m[1]));
  const worstChip = chipSizes.length ? Math.min(...chipSizes) : 0;
  ok(`fsm loop: every event chip fontSize ≥ 18 u (worst ${worstChip} of ${chipSizes.length} source elements → 5 chips drawn)`, chipSizes.length >= 1 && worstChip >= 18);
  const pills = [...loopSrc.matchAll(/\{ x: (\d+), y: (\d+), w: (\d+), color/g)].map((m) => ({ x: +m[1], y: +m[2], w: +m[3] }));
  ok("fsm loop: every pill ⊂ the 480×270 canvas with its 18 u text inside (width ≥ widest string + 14 u, half-width fit)",
    pills.length === 5 && pills.every((p) => p.x - p.w / 2 >= 0 && p.x + p.w / 2 <= 480 && p.y - 16 >= 0 && p.y + 16 <= 270 && p.w >= 58));
}

/* ---------- B. GUARDS FIRE EXACTLY (enumerate the 2^6 input space) ---------- */
const allInputs = [];
for (let mask = 0; mask < 64; mask++) {
  const input = {};
  FLAG_KEYS.forEach((k, i) => { input[k] = Boolean(mask & (1 << i)); });
  allInputs.push(input);
}
strictEq("input space enumerated: 2^6 = 64 FsmInput combos", allInputs.length, 64);
{
  let checked = 0;
  let wrong = 0;
  for (const t of TRANSITIONS) {
    const flag = EVENT_FLAG[t.event];
    let tWrong = 0;
    for (const input of allInputs) {
      checked++;
      /* the guard is true EXACTLY when its own bit is set — no other
         input bit may flip it, and it must not hold on silence */
      if (t.guard(input) !== input[flag] || typeof t.guard(input) !== "boolean") tWrong++;
    }
    if (tWrong > 0) wrong++;
    ok(`guard "${t.event}" fires exactly on its "${flag}" bit (all 64 combos)`, tWrong === 0);
  }
  ok(`guard law over all ${checked} (transition, input) pairs: 0 violations`, wrong === 0 && checked === 384);
}
{
  /* from + guard → to: on the empty input nothing fires anywhere;
     on each single-bit input, exactly the owning transition fires
     and the machine lands on ITS `to` — nowhere else moves */
  const empty = Object.fromEntries(FLAG_KEYS.map((k) => [k, false]));
  let pairs = 0;
  let wrong = 0;
  const inputs = [empty, ...TRANSITIONS.map((t) => Object.fromEntries(FLAG_KEYS.map((k) => [k, k === EVENT_FLAG[t.event]])))];
  for (const input of inputs) {
    const firing = TRANSITIONS.filter((t) => t.guard(input));
    if (firing.length > 1) wrong++; /* no input may fire two guards */
    for (const state of STATES) {
      pairs++;
      const t = firing.find((tr) => tr.from === state);
      if (nextState(state, input) !== (t ? t.to : null)) wrong++;
    }
  }
  ok(`firing law over ${pairs} (state, input) pairs (7 inputs × 5 states): exactly one guard per event, from+guard → to everywhere, 0 wrong landings`,
    wrong === 0 && pairs === 35);
}
ok("the empty input holds the machine at every state (guards need their event)",
  STATES.every((s) => nextState(s, { started: false, obstacleAhead: false, avoidCommanded: false, pathClear: false, routeReacquired: false, missionDone: false }) === null));

/* ---------- C. NO DEAD STATE ---------- */
{
  const edges = (s) => TRANSITIONS.filter((t) => t.from === s).map((t) => t.to);
  const seen = new Set([INITIAL_STATE]);
  const queue = [INITIAL_STATE];
  while (queue.length > 0) {
    for (const nxt of edges(queue.shift())) if (!seen.has(nxt)) { seen.add(nxt); queue.push(nxt); }
  }
  ok(`every state reachable from "${INITIAL_STATE}" through the table (${[...seen].join(" → ")})`,
    STATES.every((s) => seen.has(s)));
  for (const s of STATES) {
    const outs = edges(s);
    const terminal = TERMINAL_STATES.includes(s);
    ok(`state "${s}" has ${outs.length} outgoing transition(s)${terminal ? " (terminal)" : ""}`,
      terminal || outs.length >= 1);
  }
  ok("every transition lands on a reachable state (no orphan targets)",
    TRANSITIONS.every((t) => seen.has(t.to)));
}

/* ---------- D. CORRIDOR GEOMETRY (metres, y-up) ---------- */
strictEq("patrol route is 8 m", ROUTE_LEN, 8);
strictEq("the chassis is the rb-kit 0.40 × 0.30 m box",
  JSON.stringify([CHASSIS_LEN, CHASSIS_WID, HALF_LEN, HALF_W]), JSON.stringify([0.4, 0.3, 0.2, 0.15]));
strictEq("obstacle rect pinned: x 4.0..4.5, 0.30 m tall, base on the route",
  JSON.stringify(OBS), JSON.stringify({ x0: 4, x1: 4.5, h: 0.3 }));
ok("the obstacle sits ON the route (inside 0..8)", OBS.x0 >= 0 && OBS.x1 <= ROUTE_LEN && OBS.x0 < OBS.x1);
strictEq("detour path height 0.6 m", DETOUR_Y, 0.6);
strictEq("detour waypoints pinned (leave, climb, cross, rejoin)",
  JSON.stringify(DETOUR.map((w) => [...w])),
  JSON.stringify([[2.9, 0], [3.2, 0.6], [4.8, 0.6], [5.1, 0]]));
ok(`detour clears the box top: chassis bottom ${DETOUR_Y - HALF_W} − box top ${OBS.h} = ${(DETOUR_Y - HALF_W - OBS.h).toFixed(2)} m ≥ 0.15`,
  near(DETOUR_Y - HALF_W - OBS.h, 0.15, 1e-9));
strictEq("freeze pose pinned on the route (y 0, facing east)", JSON.stringify(FREEZE), JSON.stringify({ x: 3.7, y: 0, th: 0 }));
strictEq("freeze gap is the module's worked number: 0.10 m", FREEZE_GAP_M, 0.1);
ok(`freeze footprint clear: front edge ${FREEZE.x + HALF_LEN} m sits ${OBS.x0 - (FREEZE.x + HALF_LEN)} m short of the box`,
  FREEZE.x + HALF_LEN < OBS.x0 && near(OBS.x0 - (FREEZE.x + HALF_LEN), 0.1, 1e-9));
strictEq("view bounds pinned: the corridor + detour + 0.2 m margin",
  JSON.stringify(BOUNDS), JSON.stringify({ minX: -0.2, minY: -0.2, maxX: 8.2, maxY: 0.8 }));
ok("the bounds enclose route, obstacle and detour",
  BOUNDS.minX <= 0 && BOUNDS.maxX >= ROUTE_LEN && BOUNDS.minY <= 0
  && BOUNDS.maxY >= DETOUR_Y && BOUNDS.maxY >= OBS.h && BOUNDS.maxX >= OBS.x1);
ok(`bounds extents: ${(BOUNDS.maxX - BOUNDS.minX).toFixed(1)} × ${(BOUNDS.maxY - BOUNDS.minY).toFixed(1)} m`,
  near(BOUNDS.maxX - BOUNDS.minX, 8.4, 1e-9) && near(BOUNDS.maxY - BOUNDS.minY, 1, 1e-9));

/* --- the rides: deterministic, continuous, inside the bounds --- */
ok("missionPose is deterministic (two calls, same stepT, deep-equal)",
  JSON.stringify(missionPose(0.37)) === JSON.stringify(missionPose(0.37)));
ok("ridePose is deterministic (two calls, same stepT, deep-equal)",
  JSON.stringify(ridePose(0.5)) === JSON.stringify(ridePose(0.5)));
strictEq("the ride keeps the old wall-clock shape (times [0,.12,.3,.55,.7,.85])",
  JSON.stringify(RIDE_TIMES), JSON.stringify([0, 0.12, 0.3, 0.55, 0.7, 0.85]));
strictEq("ride waypoints pinned: hold at the detour entry, climb, cross, rejoin, roll east",
  JSON.stringify(RIDE_WAYPOINTS.map((w) => [...w])),
  JSON.stringify([[2.9, 0], [2.9, 0], [3.2, 0.6], [4.8, 0.6], [5.1, 0], [5.9, 0]]));
strictEq("mission ride spans the corridor run 0.3 → 6.5 m", JSON.stringify([MISSION_X0, MISSION_X1]), JSON.stringify([0.3, 6.5]));
strictEq("suspension bob amplitude 5 cm", BOB_M, 0.05);
{
  const N = 400;
  const inBounds = (p) => p.x >= BOUNDS.minX - 1e-9 && p.x <= BOUNDS.maxX + 1e-9
    && p.y >= BOUNDS.minY - 1e-9 && p.y <= BOUNDS.maxY + 1e-9;
  const samples = (fn, key) => Array.from({ length: N + 1 }, (_, k) => fn(k / N)[key]);
  let maxJumpMission = 0;
  let maxJumpRide = 0;
  let outside = 0;
  let overlap = 0;
  let prevM = null;
  let prevR = null;
  for (let k = 0; k <= N; k++) {
    const t = k / N;
    const m = missionPose(t);
    const r = ridePose(t).pose;
    if (prevM) maxJumpMission = Math.max(maxJumpMission, Math.hypot(m.x - prevM.x, m.y - prevM.y));
    if (prevR) maxJumpRide = Math.max(maxJumpRide, Math.hypot(r.x - prevR.x, r.y - prevR.y));
    if (!inBounds(m) || !inBounds(r)) outside++;
    /* from the event step on (ride), the chassis footprint never
       overlaps the box: if the x-spans touch, the chassis bottom
       must be at or above the box top */
    if (r.x + HALF_LEN > OBS.x0 && r.x - HALF_LEN < OBS.x1 && r.y - HALF_W < OBS.h - 1e-9) overlap++;
    prevM = m;
    prevR = r;
  }
  ok(`poses continuous along both rides (max consecutive jump mission ${maxJumpMission.toFixed(3)} m, ride ${maxJumpRide.toFixed(3)} m ≤ 0.1 over ${N} samples — no teleports)`,
    maxJumpMission <= 0.1 && maxJumpRide <= 0.1);
  ok(`all ${2 * (N + 1)} sampled poses (mission + ride) stay inside BOUNDS`, outside === 0);
  ok("the freeze pose stays inside BOUNDS too", inBounds(FREEZE));
  ok(`from the event step on the chassis never overlaps the box (0 overlaps over ${N + 1} ride samples, ${HALF_LEN} m half-length footprint)`,
    overlap === 0);
  ok("the ride ends east of the box, back on the route (rejoined)",
    ridePose(1).pose.x > OBS.x1 && ridePose(1).pose.y === 0);
  ok("the ride holds at the detour entry before it starts (op 0, parked at the first waypoint)",
    ridePose(0).pose.x === RIDE_WAYPOINTS[0][0] && ridePose(0).pose.y === RIDE_WAYPOINTS[0][1] && ridePose(0).op === 0);
  ok("the mission ride starts at MISSION_X0 on the route", missionPose(0).x === MISSION_X0 && missionPose(0).y === 0);
}

/* ---------- E. HYDRATION: every exported float is q2 ---------- */
{
  const twoDec = (v) => Math.abs(v * 100 - Math.round(v * 100)) <= 1e-6;
  const floats = [];
  const walk = (v) => {
    if (typeof v === "number") { if (Number.isFinite(v)) floats.push(v); return; }
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v && typeof v === "object") { Object.values(v).forEach(walk); return; }
    /* functions, strings, booleans carry no exported float */
  };
  for (const v of [ROUTE_LEN, CHASSIS_LEN, CHASSIS_WID, HALF_LEN, HALF_W, OBS, DETOUR_Y, DETOUR,
    MARGIN, BOUNDS, FREEZE, FREEZE_GAP_M, MISSION_X0, MISSION_X1, BOB_M, RIDE_TIMES, RIDE_WAYPOINTS]) walk(v);
  for (let k = 0; k <= 40; k++) {
    walk(missionPose(k / 40));
    const r = ridePose(k / 40);
    walk(r.pose);
    walk([r.op]);
  }
  const bad = floats.filter((v) => !twoDec(v));
  ok(`all ${floats.length} module floats (corridor constants + 41-sample pose outputs) pass q2 — v·100 integral within 1e-6`,
    bad.length === 0);
}

/* ---------- F. KIT TRUTH: the scene draws the module, not its own metres ---------- */
{
  const SCENE = join(ROOT, "src/components/animations/robotics/rb-fsm-scene.tsx");
  const source = existsSync(SCENE) ? readFileSync(SCENE, "utf8") : "";
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  ok("rb-fsm-scene imports its world from @/lib/fsm/fsm (the ONE pure module)",
    source.includes('from "@/lib/fsm/fsm"'));
  ok("the scene imports its poses from the module (missionPose, ridePose, FREEZE)",
    /\bmissionPose\b/.test(code) && /\bridePose\b/.test(code) && /\bFREEZE\b/.test(code));
  const handPlaced = code.match(/\b(OBS|DETOUR_Y|DETOUR|BOUNDS|FREEZE|MISSION_X0|MISSION_X1|BOB_M|RIDE_TIMES|RIDE_WAYPOINTS|HALF_W|HALF_LEN|CHASSIS_LEN|CHASSIS_WID|ROUTE_LEN|MARGIN)\s*=[^=]/g) ?? [];
  ok(`the scene hand-places NO metre numbers (${handPlaced.length} owned-constant assignments in live code)`,
    handPlaced.length === 0);
  ok("the scene runs the module's transition table (LOOP_SEQUENCE drives the loop beat)",
    /\bLOOP_SEQUENCE\b/.test(code));
  ok("the scene's glyphs still come from ./rb-kit (the D13 kit swap holds)",
    source.includes('from "./rb-kit"') && code.includes("view={"));
  strictEq("rb-fsm-scene derives ONE view via fitView (module-scope, the d13 metre-view law)",
    (source.match(/fitView\(/g) ?? []).length, 1);
}

/* ---------- G. HYGIENE: no "drone" in the fsm module + scene + labels ---------- */
{
  const files = [
    join(ROOT, "src/lib/fsm/fsm.ts"),
    join(ROOT, "src/components/animations/robotics/rb-fsm-scene.tsx"),
    join(ROOT, "src/components/animations/robotics/rb-fsm-scene-labels.ts"),
  ];
  const scanned = [];
  let droneHits = 0;
  for (const f of files) {
    if (!existsSync(f)) continue;
    const n = (readFileSync(f, "utf8").match(/drone/gi) ?? []).length;
    droneHits += n;
    scanned.push(`${f.replace(`${ROOT}/`, "")} (${n})`);
  }
  ok(`hygiene: /drone/i → 0 matches across fsm module + scene + labels [${scanned.join(", ")}]`, droneHits === 0);
}


/* ---------- RENDERED-PX LAWS (Director 11:13 + 12:20 verdict) ----------
   The phone composition keeps the 960×540 stage viewBox rendered at
   ≈ 338 px at 390×844 (scale ≈ 0.352, measured — MOBILE_SCALE_390),
   so in-svg text needs ≥ 34 u for 12 px. The 12:20 order adds:
   the state map scaled to the card width, pill font ≥ 12 px rendered,
   and the strip bodies (rover + box) ≥ 24 px rendered. The mobile
   steps export their real composition constants, so these asserts
   read the numbers the pixels actually draw. */
{
  const readS = (f) => (existsSync(f) ? readFileSync(f, "utf8") : "");
  const MOBILE = [
    join(ROOT, "src/components/animations/robotics/rb-fsm-scene-mobile.tsx"),
    join(ROOT, "src/components/animations/robotics/rb-fsm-scene-mobile-steps.tsx")
  ].filter(existsSync);
  ok("the phone composition file(s) exist", MOBILE.length >= 1);
  const srcs = MOBILE.map((f) => readS(f)).join("\n");
  const geo = await import("../../src/components/animations/robotics/rb-fsm-scene-mobile-steps.tsx");
  const S = geo.MOBILE_SCALE_390;
  const fonts = [geo.PILL_FONT_U, geo.STRIP_PILL_FONT_U, geo.CHIP_FONT_U];
  const worstFont = Math.min(...fonts);
  ok(`every in-svg text ≥ 12 px rendered at 390 (pills ${geo.PILL_FONT_U}/${geo.STRIP_PILL_FONT_U} u, chips ${geo.CHIP_FONT_U} u → worst ${(worstFont * S).toFixed(1)} px)`,
    fonts.every((f) => Number.isFinite(f) && f >= 34));
  ok(`the state map spans the card width (pills ${geo.PILL_W_U} u full / ${geo.STRIP_PILL_W_U} u strip ≥ 600 u of the 960 u stage)`,
    geo.PILL_W_U >= 600 && geo.STRIP_PILL_W_U >= 600);
  /* the zoom strip: the 0.40 m chassis and the 0.30 m box ≥ 24 px rendered */
  const pxm = geo.STRIP_PXM;
  const roverPx = CHASSIS_LEN * pxm * S;
  const boxHpx = OBS.h * pxm * S;
  const boxWpx = (OBS.x1 - OBS.x0) * pxm * S;
  ok(`strip rover ≥ 24 px rendered (0.40 m × ${pxm} px/m × ${S} = ${roverPx.toFixed(1)} px)`, roverPx >= 24);
  ok(`strip box ≥ 24 px rendered on its smallest side (0.30 m × ${pxm} × ${S} = ${boxHpx.toFixed(1)} px high, ${boxWpx.toFixed(1)} px wide)`,
    boxHpx >= 24 && boxWpx >= 24);
  const htmlSizes = [...srcs.matchAll(/text-\[(\d+(?:\.\d+)?)px\]/g)].map((m) => Number(m[1]));
  const worstHtml = htmlSizes.length ? Math.min(...htmlSizes) : 999;
  ok(`every HTML panel font ≥ 12 CSS px (worst ${worstHtml}; ${htmlSizes.length} classes)`,
    htmlSizes.length >= 1 && worstHtml >= 12);
  const desktopSrc = readS(join(ROOT, "src/components/animations/robotics/rb-fsm-scene.tsx"));
  ok("the desktop scene carries the useNarrowViewport(640) phone switch",
    desktopSrc.includes("useNarrowViewport(640)"));
}

/* ============================================================
   RB3-w5 — the event-chip STAGE-FIT law (Director IM Nov 1 05:45;
   w0's D18-rtl finding "rb-fsm s3 right-edge label clip", re-pointed
   to w5 by GAPS §1.1). The mobile strip steps ride event chips out
   of the state pills; RideChip pauses at max(xs) and Chip centers
   its pill there with w = max(46, measuredText + 22) (text-prims.tsx,
   the Q3.6 measured width + 22 u). The law: for EVERY RideChip call
   site, in BOTH locales, the chip's extreme right edge stays inside
   the 960 u stage with an 8 u pad — max(xs) + (textW + 22)/2 ≤ 952.

   Text measure: the repo's calibration tables, verbatim from
   firewall-scene.test.mjs (ADV400/ADV700/ARADV, measured off the
   shipped woff2 via scripts/team/font-calibration.mjs; re-run it and
   copy here after any font change). Chip renders Lbl at weight 500
   → 500 < 550 → the ADV400 table, the firewall/dns convention.
   CHIP_FONT is parsed from the scene so a font change cannot
   silently invalidate the model; the xs tokens (CHIP_RX[0/1],
   PILL_X, literals) are resolved from the scene's own constants.

   BORN RED (2026-11-01, tip 4f724cea): 5 firings — evStart EN 967.2,
   evSee AR 989.3 + EN 1066.2 (the s3 site w0 saw), evAvoidCmd EN
   993.6, evClear AR 966.0 — all past 952 at the pause x 840.
   (The block was re-applied verbatim after a tree-advance wipe —
   the sources come back from the same edit set; the law text and
   the fix are unchanged. Disclosed in REPORTS 0645Z.)
   ============================================================ */
{
  const readS = (f) => (existsSync(f) ? readFileSync(f, "utf8") : "");
  const stepsSrc = readS(join(ROOT, "src/components/animations/robotics/rb-fsm-scene-mobile-steps.tsx"));
  const stageSrc = readS(join(ROOT, "src/components/animations/robotics/rb-mobile-stage.tsx"));
  const LBL = (await import(new URL("../../src/components/animations/robotics/rb-fsm-scene-labels.ts", import.meta.url).href)).RB_FSM_SCENE_LABELS;

  const ARre = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
  const ADV400 = { "0":0.6,"1":0.6,"2":0.6,"3":0.6,"4":0.6,"5":0.6,"6":0.6,"7":0.6,"8":0.6,"9":0.6,a:0.53,b:0.58,c:0.5,d:0.58,e:0.55,f:0.32,g:0.53,h:0.57,i:0.25,j:0.25,k:0.53,l:0.27,m:0.87,n:0.57,o:0.56,p:0.58,q:0.58,r:0.37,s:0.49,t:0.35,u:0.57,v:0.49,w:0.77,x:0.51,y:0.5,z:0.46,A:0.64,B:0.65,C:0.62,D:0.67,E:0.58,F:0.56,G:0.7,H:0.71,I:0.4,J:0.51,K:0.63,L:0.5,M:0.81,N:0.71,O:0.71,P:0.61,Q:0.71,R:0.64,S:0.58,T:0.57,U:0.68,V:0.61,W:0.89,X:0.61,Y:0.59,Z:0.58," ":0.24,".":0.27,",":0.27,":":0.29,";":0.29,"·":0.33,"!":0.28,"?":0.48,"'":0.24,"’":0.27,"(":0.34,")":0.34,"[":0.32,"]":0.32,"/":0.38,"+":0.6,"-":0.4,"=":0.6,"×":0.6,"→":1,"…":0.8,"«":0.51,"»":0.51,"—":0.78,"–":0.59,"≥":0.549,"≈":0.549,"↔":1,"←":1,"−":0.6,"é":0.55,"✓":0.84,"✗":0.84,"⟳":0.84,"✕":0.84,"÷":0.6,"؟":0.48,"،":0.27,"؛":0.27,"*":0.45,"#":0.55,"&":0.6,"§":0.55,"^":0.55,"_":0.5,"⁦":0,"⁩":0 };
  const ARADV = { "ا":0.22,"ب":0.84,"ت":0.84,"ث":0.84,"ج":0.59,"ح":0.59,"خ":0.59,"د":0.47,"ذ":0.47,"ر":0.27,"ز":0.27,"س":1.13,"ش":1.13,"ص":1.25,"ض":1.25,"ط":0.78,"ظ":0.78,"ع":0.6,"غ":0.6,"ف":0.9,"ق":0.72,"ك":0.75,"ل":0.66,"م":0.56,"ن":0.66,"ه":0.45,"و":0.46,"ي":0.73,"ء":0.39,"ئ":0.73,"ؤ":0.46,"آ":0.22,"أ":0.22,"إ":0.22,"ة":0.45,"ى":0.73 };
  const AR_SHAPING = 0.85, FALLBACK_ADV = 0.54;
  const unmodeled = new Set();
  const textW = (s, size) => {
    let units = 0;
    for (const ch of s.replace(DIACRITICS, "")) {
      if (ARre.test(ch)) units += (ARADV[ch] ?? FALLBACK_ADV) * AR_SHAPING;
      else { const a = ADV400[ch]; if (a == null) unmodeled.add(ch); units += a ?? FALLBACK_ADV; }
    }
    return units * size;
  };

  const stageM = stageSrc.match(/export const STAGE_W = (\d+(?:\.\d+)?)/);
  ok("the shared mobile stage width constant is 960 u", !!stageM && Number(stageM[1]) === 960, `STAGE_W ${stageM ? stageM[1] : "missing"}`);
  const EDGE = stageM ? Number(stageM[1]) : 960;
  const PAD = 8;

  const fontM = stepsSrc.match(/const CHIP_FONT = (\d+(?:\.\d+)?)/);
  ok("the chip font constant is present in the mobile steps", !!fontM, `CHIP_FONT ${fontM ? fontM[1] : "missing"}`);
  const CHIP_FONT = fontM ? Number(fontM[1]) : 40;
  ok("the event chips render at the accepted 40 u", CHIP_FONT === 40, `CHIP_FONT ${CHIP_FONT}`);

  const rx = stepsSrc.match(/const CHIP_RX = \[(\d+(?:\.\d+)?),\s*(\d+(?:\.\d+)?)\]/);
  const px = stepsSrc.match(/const PILL_X = (\d+(?:\.\d+)?)/);
  ok("CHIP_RX and PILL_X are present", !!rx && !!px);
  const consts = {
    "CHIP_RX[0]": rx ? Number(rx[1]) : NaN,
    "CHIP_RX[1]": rx ? Number(rx[2]) : NaN,
    "PILL_X": px ? Number(px[1]) : NaN,
  };

  const sites = [...stepsSrc.matchAll(/<RideChip\s+label=\{L\.([A-Za-z0-9_]+)\}[\s\S]*?xs=\{([^}]*)\}\s*,?\s*ys=\{([^}]*)\}/g)];
  ok("every RideChip call site is caught by the law (5: s2 start, s3 see, s4 avoidCmd + clear, s5 resume)", sites.length === 5, `found ${sites.length}`);

  /* the ride arrays: resolve consts + the strip row aliases (y1..y5 = STRIP_YS) + simple ± arithmetic */
  const ysM = stepsSrc.match(/const STRIP_YS = \[([\d.,\s]+)\]/);
  ok("STRIP_YS is present", !!ysM);
  const stripYs = ysM ? ysM[1].split(",").map((s) => Number(s.trim())) : [];
  const pillHM = stepsSrc.match(/const STRIP_H_PILL = (\d+(?:\.\d+)?)/);
  const stripHM = stepsSrc.match(/const STRIP_H = (\d+(?:\.\d+)?)/);
  const stripPadM = stepsSrc.match(/const STRIP_PAD = (\d+(?:\.\d+)?)/);
  const winMm = stepsSrc.match(/const STRIP_WIN_M = ([\d.]+)/);
  const stripWM = stepsSrc.match(/const STRIP_W = (\d+(?:\.\d+)?)/);
  ok("the strip constants are present (H_PILL/H/PAD/WIN_M/W)", !!pillHM && !!stripHM && !!stripPadM && !!winMm && !!stripWM);
  const pillH = pillHM ? Number(pillHM[1]) : 46;
  const stripH = stripHM ? Number(stripHM[1]) : 260;
  const stripPad = stripPadM ? Number(stripPadM[1]) : 12;
  const winLen = winMm ? Number(winMm[1]) : 4.0;
  const stripW = stripWM ? Number(stripWM[1]) : 600;
  const stripYM = stepsSrc.match(/const STRIP_Y = (\d+(?:\.\d+)?)/);
  ok("STRIP_Y is present", !!stripYM);
  const stripY = stripYM ? Number(stripYM[1]) : 276;
  const pxm = Math.min((EDGE - 2 * stripPad) / winLen, (stripH - 2 * stripPad) / (BOUNDS.maxY - BOUNDS.minY));
  ok("the corridor is width-bound at 234 px/m (the accepted STRIP_PXM)", Math.abs(pxm - 234) < 0.5, `pxm ${pxm.toFixed(1)}`);
  const cyM = (BOUNDS.minY + BOUNDS.maxY) / 2;
  const routeStageY = stripY + stripH / 2 + cyM * pxm; /* fitView: the metre origin's stage y (width-bound) */
  const detourStageY = routeStageY - DETOUR_Y * pxm;
  ok("the corridor mapping: the detour peak at 335.8, the route at 476.2 (derived, ±1)",
    Math.abs(detourStageY - 335.8) < 1 && Math.abs(routeStageY - 476.2) < 1, `detour ${detourStageY.toFixed(1)} route ${routeStageY.toFixed(1)}`);
  const pillsBottom = Math.max(...stripYs) + pillH / 2;
  const bandTop = pillsBottom + 8;
  const bandBottom = detourStageY - 8;
  ok("the clear band fits the 48 u chip (pills bottom + 8 … detour top − 8)", bandBottom - bandTop >= 48, `band [${bandTop.toFixed(1)}, ${bandBottom.toFixed(1)}] = ${(bandBottom - bandTop).toFixed(1)} u`);

  /* the row-region connector envelope: the elbows' stubs + the 828→840 rail + the arrowheads */
  const rowConn = { x1: consts["PILL_X"] + stripW / 2, x2: 840, y1: stripYs[0] - pillH / 2, y2: stripYs[4] + pillH / 2 };
  const pillRects = stripYs.map((y) => ({ x1: consts["PILL_X"] - stripW / 2, x2: consts["PILL_X"] + stripW / 2, y1: y - pillH / 2, y2: y + pillH / 2 }));
  const hit = (a, b) => a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2;

  /* the sites with their step (the MStep function each tag sits in) */
  const segments = stepsSrc.split(/export function (MStep\w+)/);
  const fullSites = [];
  for (let i = 1; i < segments.length; i += 2) {
    for (const m of segments[i + 1].matchAll(/<RideChip\s+label=\{L\.([A-Za-z0-9_]+)\}[\s\S]*?xs=\{([^}]*)\}\s*,?\s*ys=\{([^}]*)\}/g)) {
      fullSites.push({ step: segments[i], key: m[1], xsRaw: m[2], ysRaw: m[3] });
    }
  }
  ok("the step-attributed ride sites match the flat parse (5)", fullSites.length === sites.length && fullSites.length === 5, `found ${fullSites.length}`);

  const yAlias = { y1: stripYs[0], y2: stripYs[1], y3: stripYs[2], y4: stripYs[3], y5: stripYs[4] };
  for (let i = 0; i < 5; i++) yAlias[`STRIP_YS[${i}]`] = stripYs[i];
  const resolveTok = (raw) => {
    const k = raw.trim();
    if (k in consts) return consts[k];
    if (k in yAlias) return yAlias[k];
    const num = Number(k);
    if (k !== "" && Number.isFinite(num)) return num;
    const ar = /^([\S]+)\s*([+-])\s*([\S]+)$/.exec(k);
    if (ar) {
      const a = resolveTok(ar[1]), b = resolveTok(ar[3]);
      if (Number.isFinite(a) && Number.isFinite(b)) return ar[2] === "+" ? a + b : a - b;
    }
    return NaN;
  };
  const arr = (s) => s.replace(/^\s*\[/, "").replace(/\]\s*$/, "").split(",").map(resolveTok);

  const chipHM = stepsSrc.match(/const CHIP_H = (\d+(?:\.\d+)?)/);
  ok("the chip height constant is present", !!chipHM, `CHIP_H ${chipHM ? chipHM[1] : "missing"}`);
  const CHIP_H = chipHM ? Number(chipHM[1]) : 48;

  const boxes = [];
  for (const site of fullSites) {
    const xs = arr(site.xsRaw), ys = arr(site.ysRaw);
    ok(`chip ${site.key} (${site.step}): every ride token resolved`, xs.concat(ys).every((v) => Number.isFinite(v)), `xs ${site.xsRaw.trim()} | ys ${site.ysRaw.trim()}`);
    for (const loc of ["ar", "en"]) {
      const label = LBL[loc][site.key];
      ok(`chip ${site.key} label resolves in ${loc}`, typeof label === "string" && label.length > 0);
      const w = textW(label, CHIP_FONT) + 22;
      const box = { x1: Math.min(...xs) - w / 2, x2: Math.max(...xs) + w / 2, y1: Math.min(...ys) - CHIP_H / 2, y2: Math.max(...ys) + CHIP_H / 2 };
      boxes.push({ ...box, key: site.key, loc, step: site.step });
      ok(`chip ${site.key} (${loc}): bbox inside the stage (x ${box.x1.toFixed(1)}..${box.x2.toFixed(1)}, y ${box.y1.toFixed(1)}..${box.y2.toFixed(1)})`,
        box.x1 >= 8 && box.x2 <= EDGE - PAD && box.y1 >= 8 && box.y2 <= 532);
      const pillHits = pillRects.filter((r) => hit(box, r)).length;
      ok(`chip ${site.key} (${loc}): clears all 5 state pills (${pillHits} rect hits)`, pillHits === 0);
      ok(`chip ${site.key} (${loc}): clears the elbow/arrow envelope (x ${rowConn.x1}..${rowConn.x2})`, !hit(box, rowConn));
      ok(`chip ${site.key} (${loc}): stays below the pill column (top ${box.y1.toFixed(1)} ≥ ${bandTop.toFixed(1)})`, box.y1 >= bandTop);
      ok(`chip ${site.key} (${loc}): stays above the detour peak (bottom ${box.y2.toFixed(1)} ≤ ${(bandBottom).toFixed(1)})`, box.y2 <= bandBottom);
    }
  }
  /* the coexisting chips must also clear EACH OTHER (same step, same locale) */
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.step !== b.step || a.loc !== b.loc) continue;
    ok(`chips ${a.key}/${b.key} (${a.loc}) bboxes disjoint`, !hit(a, b), `${a.key} x ${a.x1.toFixed(0)}..${a.x2.toFixed(0)} vs ${b.key} x ${b.x1.toFixed(0)}..${b.x2.toFixed(0)}`);
  }
  ok("every chip-label character is modeled by the calibration tables (no fallback guesses)", unmodeled.size === 0, `unmodeled: ${[...unmodeled].join(" ") || "none"}`);
}

process.exit(failures() === 0 ? 0 : 1);
