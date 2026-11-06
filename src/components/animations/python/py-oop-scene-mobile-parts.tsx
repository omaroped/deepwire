"use client";

/* py-oop MOBILE scene — PARTS module (the ≤400-line split, the
   py-sets/py-functions precedent). The shared mobile primitives plus
   the later steps live here; the mobile scene file imports them back.
   Same 390×680 truth, zero copied data. One importer:
   py-oop-scene-mobile.tsx.

   D15-line round 13 (FINISH-LINE 20, ORDERS 21:00): steps 3–5 run the
   SHARED PyCodePanel (bar on the running statement, size 16) +
   PyVarsTable (rowH 22, size 16, titleSize 16) at the accepted
   py-dicts/py-sets phone idiom — panel y110, table below, the geometry
   band re-stacked under the cell; the hand-drawn MCode band retires.
   s3 the wings/core re-stack to 246..400 under the 2-row table (the
   vars keep r1.name/r1.battery — no fresh row, the write happened on
   s2); s4 the parent/child frames drop under the 1-row class table
   (the class OBJECT binding Drone → <class '__main__.Drone'>, the
   desktop's own truth); s5 the two-row panel keeps the authored green
   flash on the super() row (re-tracked to the panel's own row pitch),
   the §8 table GROWS with the dive (self rows appear as each init
   writes them, the desktop ReturnVars gating), the two MClassBoxes
   follow at 292..428, the duplicate floating superChip retires (the
   MCard carries the same truth — the py-functions precedent). */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, MotionTrail } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyOopLabels } from "./py-oop-labels";
import { PY_OOP_SCENE_X1 } from "./py-oop-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, clamp01, win, routeAt, arrowHead, Pop, Fade, GhostSlot, RobotGlyph } from "./py-oop-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel, PyVarsTable } from "./py-code-panel";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";

/* the quoted instance name as the vars-cell CODE-ORDER literal (the
   desktop's own NAME_V derivation over the shared texts constant) */
const NAME_V = `\u2066${PY_OOP_SCENE_X1}\u2069`;

/* greedy wrap at 40 chars — lines stay ≤ 333 px inside the 358 px stage */
export const wrapLines = (s: string): string[] => {
  if (s.length <= 40) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > 40 && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 3);
  /* ORDERS 20:58 title-card air: the 3-line lane lifts so line 3 clears
     the code surface (y 106/118) by >= 4 px — was [54, 76, 98] */
  const ys = lines.length >= 3 ? [50, 70, 90] : lines.length === 2 ? [58, 80] : [62];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

export function MCard({ children }: { children: React.ReactNode }) {
  return (
    <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
      <rect x={16} y={446} width={358} height={190} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} />
      {children}
    </motion.g>
  );
}

/* phone-local class run box (the kit ClassBox renders 12 u text — under
   the phone floor, so s5 redraws it at 16 u with the same tint/rowGlow;
   h=58 so the three-row panel + table + two boxes clear the MCard) */
function MClassBox({ x, y, w, h, color, title, sub, tint = 0, rowGlow = 0 }: {
  x: number; y: number; w: number; h: number; color: string; title: string; sub: string; tint?: number; rowGlow?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill="var(--card)" stroke={color} strokeWidth={2.2} />
      {tint > 0 ? <rect x={x} y={y} width={w} height={h} rx={12} fill={color} opacity={tint * 0.16} /> : null}
      <g data-dw-code="true"><Lbl x={x + w / 2} y={y + 22} size={16} weight={700} fill={color}>{title}</Lbl></g>
      {rowGlow > 0 ? <rect x={x + 20} y={y + 32} width={w - 40} height={22} rx={6} fill={GREEN} opacity={rowGlow * 0.14} /> : null}
      <g data-dw-code="true"><Lbl x={x + w / 2} y={y + 46} size={16} fill={INK2} opacity={0.55 + 0.45 * rowGlow}>{sub}</Lbl></g>
    </g>
  );
}

/* ---------- step 3: attributes & methods — a call rides to move() ---------- */
export function StepCard({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* D15-line r13: the method call RUNS (bar on it) + the §8 table */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["r1", "var(--stage-ink)"], [".move()", CYAN]],
      ]} />
      <PyVarsTable x={16} y={152} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100" },
      ]} />
      {/* attributes wing (left) — 16 u rows (the kit FieldRow renders 12.5 u) */}
      <Fade delay={0.5} y={12}>
        <rect x={16} y={246} width={129} height={154} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={80} y={268} size={16} weight={700} fill={VIOLET}>{L.attributes}</Lbl>
        <g data-dw-code="true"><Lbl x={80} y={300} size={16}><tspan fill={VIOLET} fontWeight={600}>name</tspan><tspan fill={INK2}> = </tspan><CodeTspan text={PY_OOP_SCENE_X1} fill={GREEN} /></Lbl></g>
        <line x1={26} y1={314} x2={134} y2={314} stroke={VIOLET} strokeWidth={1.2} opacity={0.5} />
        <g data-dw-code="true"><Lbl x={80} y={338} size={16}><tspan fill={VIOLET} fontWeight={600}>battery</tspan><tspan fill={INK2}> = </tspan><tspan fill={CYAN} fontWeight={700}>100</tspan></Lbl></g>
        <line x1={26} y1={352} x2={134} y2={352} stroke={VIOLET} strokeWidth={1.2} opacity={0.5} />
        <g data-dw-code="true"><Lbl x={76} y={378} size={16} fill={INK3}>_battery</Lbl></g>
        <g stroke="var(--danger)" strokeWidth={1.5} fill="none">
          <rect x={120} y={375} width={11} height={9} rx={2} /><path d="M 122.5 375 v -3.2 a 3.5 3.5 0 0 1 7 0 v 3.2" />
        </g>
      </Fade>
      {/* the object core */}
      <Fade delay={0.25}>
        <rect x={153} y={256} width={84} height={96} rx={14} fill="var(--card)" stroke={ACC} strokeWidth={2.4} />
        <rect x={161} y={242} width={68} height={26} rx={9} fill={ACC} />
        <Lbl x={195} y={255} size={16} weight={800} fill="var(--card)">r1</Lbl>
      </Fade>
      <Fade delay={0.4}>
        <RobotGlyph x={195} y={312} lamp={false} />
        <motion.circle cx={195} cy={280} r={3.6} fill={AMBER} initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 1, 0.2, 1, 0.35] }} transition={{ delay: 2.75, duration: 1.0, times: [0, 0.25, 0.5, 0.75, 1] }} />
      </Fade>
      {/* methods wing (right) */}
      <Fade delay={0.75} y={12}>
        <rect x={245} y={246} width={129} height={154} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={2} />
        <Lbl x={310} y={268} size={16} weight={700} fill={GREEN}>{L.methods}</Lbl>
        <rect x={251} y={288} width={118} height={32} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={310} y={304} size={16} weight={600} fill={GREEN}>charge()</Lbl></g>
        <rect x={251} y={330} width={118} height={32} rx={9} fill="var(--panel)" stroke={GREEN} strokeWidth={1.8} />
        <g data-dw-code="true"><Lbl x={310} y={346} size={16} weight={600} fill={GREEN}>move()</Lbl></g>
      </Fade>
      {/* the call: route draws, the dot rides, the button glows */}
      <motion.path d="M 195 424 C 240 418 296 372 310 346" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.55} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.8, duration: 0.4, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 195, y: 424 }} animate={{ opacity: [0, 1, 1, 0], x: [195, 258, 310], y: [424, 380, 346] }}
        transition={{ delay: 2.25, duration: 0.45, times: [0, 0.5, 1], ease: "linear", opacity: { delay: 2.25, duration: 0.45, times: [0, 0.1, 0.85, 1] } }}>
        <circle r={7} fill={CYAN} className="dw-glow-python" />
      </motion.g>
      <motion.rect x={251} y={330} width={118} height={32} rx={9} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.07, 0.16] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      <motion.rect x={251} y={330} width={118} height={32} rx={9} fill="none" stroke={GREEN} strokeWidth={2.4} className="dw-glow-python" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.75, 1] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      <Pop x={120} y={420} delay={3.3}><Chip x={120} y={420} label={L.moveResult} color={GREEN} fontSize={16} h={28} /></Pop>
      <Pop x={232} y={420} delay={3.5}><Check x={232} y={420} size={16} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.moveResult}</Lbl>
        <Check x={330} y={478} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={516} size={16}><tspan fill={VIOLET} fontWeight={700}>r1</tspan><tspan fill={CYAN} fontWeight={600}>.move()</tspan></Lbl></g>
        <Lbl x={195} y={554} size={16} fill={INK2}>{L.privateNote}</Lbl>
        <Lbl x={195} y={592} size={16} fill={INK3}>{L.attributes} · {L.methods}</Lbl>
      </MCard>
    </motion.g>
  );
}

/* ---------- step 4: inheritance bridges across ---------- */
const KIT = [
  { label: "name", px: 105, lx: 105, ly: 362, color: VIOLET },
  { label: "battery", px: 195, lx: 255, ly: 362, color: VIOLET },
  { label: "move()", px: 285, lx: 105, ly: 396, color: GREEN },
];
const FLY_D = [1.95, 2.2, 2.45];

export function StepInherit({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* D15-line r13: the child's class statement RUNS + the class OBJECT
          binding (the desktop's own truth, Drone → <class …>) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["class ", AMBER], ["Drone", CYAN], ["(", "var(--ink-2)"], ["Robot", VIOLET], ["):", "var(--ink-2)"]],
      ]} />
      <PyVarsTable x={16} y={152} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        { name: "Drone", value: "<class '__main__.Drone'>" },
      ]} />
      {/* the parent frame + its toolkit (tab y220 — 6u clear of the
          class-object table's bottom 214; frame 234..280) */}
      <motion.rect x={45} y={234} width={300} height={46} rx={12} fill="var(--card)" stroke={ACC} strokeWidth={2.4} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.8, ease: "linear", opacity: { delay: 0.25, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "195px 233px" }}>
        <rect x={110} y={220} width={170} height={26} rx={8} fill={ACC} />
        <g data-dw-code="true"><Lbl x={195} y={233} size={16} weight={800} fill="var(--card)">{L.className}</Lbl></g>
      </motion.g>
      {KIT.map((c, i) => (
        <Fade key={`p-${c.label}`} delay={0.55 + i * 0.25} y={8}>
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ delay: FLY_D[i], duration: 0.25 }}>
            <Chip x={c.px} y={257} label={c.label} color={c.color} fontSize={16} h={28} /></motion.g>
        </Fade>
      ))}
      {/* the bridge draws itself */}
      <motion.path d="M 195 280 L 195 316" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 0.5, ease: "linear" }} />
      <Fade delay={1.8}>{arrowHead(195, 320, 90, ACC)}</Fade>
      <Fade delay={1.7}>
        <g stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.55}>
          <line x1={155} y1={280} x2={155} y2={306} /><line x1={235} y1={280} x2={235} y2={306} />
          <line x1={155} y1={288} x2={235} y2={288} /><line x1={155} y1={298} x2={235} y2={298} />
        </g>
      </Fade>
      <Fade delay={1.0}><Chip x={330} y={296} label={L.inheritance} color={ACC} fontSize={16} h={28} /></Fade>
      {/* the child frame + landing docks */}
      <motion.rect x={45} y={322} width={300} height={92} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2.4} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "linear", opacity: { delay: 0.8, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, ...EASE }} style={{ transformOrigin: "195px 321px" }}>
        <rect x={100} y={308} width={190} height={26} rx={8} fill={AMBER} />
        <g data-dw-code="true"><Lbl x={195} y={321} size={16} weight={800} fill="var(--card)">{L.childClass}</Lbl></g>
      </motion.g>
      <Fade delay={1.0}>
        <GhostSlot x={65} y={334} w={80} h={26} /><GhostSlot x={215} y={334} w={80} h={26} />
        <GhostSlot x={65} y={368} w={80} h={26} />
      </Fade>
      {/* toolkit chips COPY across the bridge, staggered */}
      {KIT.map((c, i) => (
        <g key={`f-${c.label}`}>
          <motion.g initial={{ opacity: 0, x: c.px, y: 257 }} animate={{ opacity: [0, 1, 1, 0], x: [c.px, 195, c.lx], y: [257, 290, c.ly] }}
            transition={{ delay: FLY_D[i], duration: 0.65, times: [0, 0.38, 0.6, 1], ease: "linear", opacity: { delay: FLY_D[i], duration: 0.65, times: [0, 0.08, 0.88, 1] } }}>
            <Chip x={0} y={0} label={c.label} color={c.color} fontSize={16} h={28} lift />
          </motion.g>
          <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: FLY_D[i] + 0.58, ...EASE }} style={{ transformOrigin: `${c.lx}px ${c.ly}px` }}>
            <Chip x={c.lx} y={c.ly} label={c.label} color={c.color} fontSize={16} h={28} />
          </motion.g>
        </g>
      ))}
      {/* the child's own addition stamps in */}
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 3.2, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: "255px 396px" }}>
        <Chip x={255} y={396} label="fly()" color={AMBER} fontSize={16} h={28} />
      </motion.g>
      <Fade delay={3.45}><Chip x={195} y={430} label={L.ownAdd} color={AMBER} fontSize={16} h={26} /></Fade>
      <Pop x={245} y={298} delay={3.55}><Check x={245} y={298} size={16} color={GREEN} /></Pop>
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={ACC}>{L.inheritedKit}</Lbl>
        <Check x={330} y={478} size={16} color={GREEN} />
        <g data-dw-code="true"><Lbl x={195} y={516} size={16} weight={700} fill={AMBER}>{L.childClass}</Lbl></g>
        {wrapLines(L.droneInherits).slice(0, 2).map((ln, i) => (
          <Lbl key={i} x={195} y={554 + i * 28} size={16} fill={INK2}>{ln}</Lbl>
        ))}
      </MCard>
    </motion.g>
  );
}

/* ---------- step 5: super() — the stepT-driven dive ---------- */
const DIVE_M: Array<[number, number]> = [[195, 420], [250, 390], [250, 356], [195, 324]];
const BACK_M: Array<[number, number]> = [[195, 340], [195, 386], [195, 424]];

export function StepSuper({ labels: L, stepT }: { labels: PyOopLabels; stepT: number }) {
  const u = clamp01(stepT);
  const flash = win(u, 0.05, 0.06) * (1 - win(u, 0.14, 0.06));
  const diveF = win(u, 0.06, 0.22);
  const pFlash = win(u, 0.3, 0.08) * (1 - win(u, 0.44, 0.08));
  const pRow = win(u, 0.34, 0.06);
  const backF = win(u, 0.48, 0.2);
  const cFlash = win(u, 0.68, 0.06) * (1 - win(u, 0.78, 0.06));
  const aRow = win(u, 0.72, 0.06);
  const dive = routeAt(DIVE_M, diveF);
  const back = routeAt(BACK_M, backF);
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s5Hint} />
      {/* D15-line r13 + SPRINT c58ed614: the THREE-row panel RUNS — the
          bar marks super() during the dive, then STEPS to line 3
          `self.altitude = 0` when the child continues (u >= 0.72, the
          same window that writes the fresh altitude row); the authored
          green flash stays on the super() row (re-tracked to the
          panel's own row pitch) */}
      <PyCodePanel x={16} y={110} w={358} lineNumbers={false} size={16} active={u >= 0.72 ? 2 : 1} lines={[
        [["def ", AMBER], ["__init__", CYAN], ["(", "var(--ink-2)"], ["self, name", VIOLET], ["):", "var(--ink-2)"]],
        [["super()", GREEN], [".__init__", CYAN], ["(", "var(--ink-2)"], ["name", VIOLET], [")", "var(--ink-2)"]],
        [["self", VIOLET], [".altitude", VIOLET], [" = ", "var(--ink-2)"], ["0", CYAN]],
      ]} />
      <motion.rect x={64} y={139} width={262} height={20} rx={6} fill={GREEN} opacity={flash * 0.16} />
      {/* D15 §8: self's attributes appear as each init writes them (the
          desktop ReturnVars gating, the table GROWS with the dive) */}
      <PyVarsTable x={16} y={202} w={358} rowH={22} size={16} titleSize={16} title={L.varsTitle} rows={[
        ...(pRow > 0 ? [{ name: "self.name", value: NAME_V }, { name: "self.battery", value: "100", fresh: aRow <= 0 }] : []),
        ...(aRow > 0 ? [{ name: "self.altitude", value: "0", fresh: true }] : []),
      ]} />
      {/* parent runs first, then the child continues (pure fns of stepT;
          316/382 under the 3-row table, 6u clear of the MCard) */}
      <Fade delay={0.5} y={10}>
        <MClassBox x={60} y={316} w={270} h={58} color={ACC} title="Robot.__init__" sub="name · battery = 100" tint={pFlash} rowGlow={pRow} />
      </Fade>
      <Fade delay={0.65} y={10}>
        <MClassBox x={60} y={382} w={270} h={58} color={AMBER} title="Drone.__init__" sub="altitude = 0" tint={cFlash} rowGlow={aRow} />
      </Fade>
      {/* the call dot dives child → parent … then returns */}
      {diveF > 0 && diveF < 1 ? (
        <g transform={`translate(${dive[0]} ${dive[1]})`} opacity={Math.min(1, diveF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={ACC} width={4} len={22} /><circle r={7} fill={ACC} className="dw-glow-python" />
        </g>
      ) : null}
      {backF > 0 && backF < 1 ? (
        <g transform={`translate(${back[0]} ${back[1]})`} opacity={Math.min(1, backF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={AMBER} width={4} len={22} /><circle r={7} fill={AMBER} className="dw-glow-python" />
        </g>
      ) : null}
      {/* order readout: ① parent · ② child */}
      <MCard>
        <Lbl x={195} y={478} size={16} weight={700} fill={GREEN}>{L.superChip}</Lbl>
        <g opacity={win(u, 0.78, 0.06)}><Chip x={140} y={518} label={`① ${L.parentRuns}`} color={GREEN} fontSize={16} h={30} /></g>
        <g opacity={win(u, 0.86, 0.06)}><Chip x={140} y={558} label={`② ${L.thenChild}`} color={AMBER} fontSize={16} h={30} /></g>
        <g opacity={win(u, 0.92, 0.06)}><Check x={316} y={538} size={16} color={GREEN} /></g>
      </MCard>
    </motion.g>
  );
}
