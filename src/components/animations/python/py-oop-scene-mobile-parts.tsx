"use client";

/* py-oop MOBILE scene — PARTS module (the ≤400-line split, the
   py-sets/py-functions precedent). The shared compact pieces plus
   steps 3–5 live here; the mobile scene file imports them back.
   PHONE FIT (the py-dicts FL52 bounded-fit pattern): every step is a
   compact 390x230 redraw — geometry above the DWG plate (top 186),
   every Lbl/Chip >= 16 u. One importer: py-oop-scene-mobile.tsx.

   s3 the attributes wing / object core / methods wing sit side by
   side under the two r1 rows, the call route drops from the code row
   to move(); s4 the parent (Robot) and child (Drone) frames sit side
   by side, the toolkit chips copy across the bridge, fly() stamps in;
   s5 the three-row panel keeps the authored green flash on the
   super() row, the self rows GROW with the dive (the desktop
   ReturnVars gating) and the two init boxes carry the ① / ② order. */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Check, MotionTrail } from "../shared";
import { CodeTspan } from "../scene-text";
import type { PyOopLabels } from "./py-oop-labels";
import { PY_OOP_SCENE_X1 } from "./py-oop-scene-texts";
import { ACC, CYAN, GREEN, AMBER, VIOLET, clamp01, win, routeAt, arrowHead, Pop, Fade, GhostSlot, RobotGlyph } from "./py-oop-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { PyCodePanel } from "./py-code-panel";

const INK2 = "var(--ink-2)";
const INK3 = "var(--ink-3)";
const CARD = "var(--card)";

/* the quoted instance name as the vars-cell CODE-ORDER literal (the
   desktop's own NAME_V derivation over the shared texts constant) */
export const NAME_V = `⁦${PY_OOP_SCENE_X1}⁩`;

/* greedy wrap at 40 chars — lines stay clear of the corner brackets */
export const wrapLines = (s: string, width = 40): string[] => {
  if (s.length <= width) return [s];
  const out: string[] = [];
  let cur = "";
  for (const w of s.split(" ")) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cand.length > width && cur) { out.push(cur); cur = w; } else { cur = cand; }
  }
  if (cur) out.push(cur);
  return out;
};

/* the hint lane: two lines at [17, 38] (the py-dicts lane, +2 u air for the tall mixed AR line), three at
   the tight [17, 33.5, 50] pitch (s1 EN only — its panel rides y 66) */
export function Hint({ text, wrap = 40 }: { text: string; wrap?: number }) {
  const lines = wrapLines(text, wrap).slice(0, 3);
  const ys = lines.length >= 3 ? [17, 33.5, 50] : lines.length === 2 ? [17, 38] : [26];
  return <>{lines.map((ln, i) => <Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>)}</>;
}

/* the compact §8 binding rows (data-dw-vars per row, the py-dicts
   VarsRow shape): the NAME and the VALUE ride SEPARATE text nodes,
   green bar = the write that just happened */
export function VarsRows({ y0, rows, x0 = 16, x1 = 374, pitch = 20 }: {
  y0: number; rows: Array<{ name: string; value: string; fresh?: boolean }>; x0?: number; x1?: number; pitch?: number;
}) {
  return (
    <>
      {rows.map((r, i) => {
        const y = y0 + i * pitch;
        return (
          <g key={r.name} data-dw-vars="true">
            <rect x={x0 + 4} y={y - 8} width={4} height={16} rx={2} fill={r.fresh ? GREEN : INK3} opacity={r.fresh ? 1 : 0.5} />
            <g data-dw-code="true"><Lbl x={x0 + 16} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{r.name}</Lbl></g>
            <g data-dw-code="true"><Lbl x={x1 - 8} y={y} size={16} anchor="end" fill={r.fresh ? GREEN : INK2}>{r.value}</Lbl></g>
          </g>
        );
      })}
    </>
  );
}

/* phone-local init box: the ①/② order badge + the init title (s5) */
function MClassBox({ x, y, w, h, color, title, badge, badgeOpacity, tint = 0, rowGlow = 0 }: {
  x: number; y: number; w: number; h: number; color: string; title: string; badge: string; badgeOpacity: number; tint?: number; rowGlow?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={9} fill={CARD} stroke={color} strokeWidth={2.2} />
      {tint > 0 ? <rect x={x} y={y} width={w} height={h} rx={9} fill={color} opacity={tint * 0.16} /> : null}
      {rowGlow > 0 ? <rect x={x + 4} y={y + 3} width={w - 8} height={h - 6} rx={6} fill={GREEN} opacity={rowGlow * 0.14} /> : null}
      <g opacity={badgeOpacity}><Lbl x={x + 16} y={y + h / 2 + 0.5} size={16} weight={700} fill={color}>{badge}</Lbl></g>
      <g data-dw-code="true"><Lbl x={x + w / 2 + 10} y={y + h / 2 + 0.5} size={16} weight={700} fill={color}>{title}</Lbl></g>
    </g>
  );
}

/* ---------- step 3: attributes & methods — a call rides to move() ---------- */
export function StepCard({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s3Hint} />
      {/* the method call RUNS (bar on it) + the r1 rows (the stored data) */}
      <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["r1", "var(--stage-ink)"], [".move()", CYAN]],
      ]} />
      <VarsRows y0={96} pitch={19} rows={[{ name: "r1.name", value: NAME_V }, { name: "r1.battery", value: "100" }]} />
      {/* attributes wing (left): the private-by-convention field locks */}
      <Fade delay={0.5} y={6}>
        <rect x={16} y={128} width={116} height={54} rx={10} fill={CARD} stroke={VIOLET} strokeWidth={2} />
        <Lbl x={74} y={142} size={16} weight={700} fill={VIOLET}>{L.attributes}</Lbl>
        <g data-dw-code="true"><Lbl x={64} y={166} size={16} fill={INK3}>_battery</Lbl></g>
        <g stroke="var(--danger)" strokeWidth={1.5} fill="none">
          <rect x={104} y={163} width={11} height={9} rx={2} /><path d="M 106.5 163 v -3.2 a 3.5 3.5 0 0 1 7 0 v 3.2" />
        </g>
      </Fade>
      {/* the object core */}
      <Fade delay={0.25}>
        <rect x={138} y={128} width={54} height={54} rx={10} fill={CARD} stroke={ACC} strokeWidth={2.2} />
        <rect x={144} y={132} width={42} height={20} rx={7} fill={ACC} />
        <Lbl x={165} y={142.5} size={16} weight={800} fill={CARD}>r1</Lbl>
        <motion.circle cx={165} cy={166} r={4} fill={AMBER} initial={{ opacity: 0.35 }} animate={{ opacity: [0.35, 1, 0.2, 1, 0.35] }} transition={{ delay: 2.75, duration: 1.0, times: [0, 0.25, 0.5, 0.75, 1] }} />
      </Fade>
      {/* methods wing (right) */}
      <Fade delay={0.75} y={6}>
        <rect x={204} y={128} width={170} height={54} rx={10} fill={CARD} stroke={GREEN} strokeWidth={2} />
        <Lbl x={289} y={142} size={16} weight={700} fill={GREEN}>{L.methods}</Lbl>
        <rect x={212} y={156} width={72} height={21} rx={7} fill="var(--panel)" stroke={GREEN} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={248} y={167} size={16} weight={600} fill={GREEN}>move()</Lbl></g>
        <rect x={288} y={156} width={80} height={21} rx={7} fill="var(--panel)" stroke={GREEN} strokeWidth={1.6} />
        <g data-dw-code="true"><Lbl x={328} y={167} size={16} weight={600} fill={GREEN}>charge()</Lbl></g>
      </Fade>
      {/* the call: route drops from the code row down the core/wing gap, the dot rides, the button glows */}
      <motion.path d="M 198 84 L 198 167 L 212 167" fill="none" stroke={CYAN} strokeWidth={1.8} opacity={0.55} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.8, duration: 0.4, ease: "linear" }} />
      <motion.g initial={{ opacity: 0, x: 198, y: 84 }} animate={{ opacity: [0, 1, 1, 0], x: [198, 198, 212], y: [84, 167, 167] }}
        transition={{ delay: 2.25, duration: 0.45, times: [0, 0.8, 1], ease: "linear", opacity: { delay: 2.25, duration: 0.45, times: [0, 0.1, 0.85, 1] } }}>
        <circle r={4} fill={CYAN} className="dw-glow-python" />
      </motion.g>
      <motion.rect x={212} y={156} width={72} height={21} rx={7} fill={GREEN} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.16, 0.07, 0.16] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      <motion.rect x={212} y={156} width={72} height={21} rx={7} fill="none" stroke={GREEN} strokeWidth={2.4} className="dw-glow-python" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.75, 1] }} transition={{ delay: 2.7, duration: 1.1, times: [0, 0.3, 0.6, 1] }} />
      {/* the result rides the code row's free right end */}
      <Pop x={270} y={68} delay={3.3}><Chip x={270} y={68} label={L.moveResult} color={GREEN} fontSize={16} h={24} /></Pop>
      <Pop x={358} y={68} delay={3.5}><Check x={358} y={68} size={16} color={GREEN} /></Pop>
    </motion.g>
  );
}

/* ---------- step 4: inheritance bridges across ---------- */
const KIT = [
  { label: "name", px: 50, py: 146, lx: 234, ly: 146, color: VIOLET },
  { label: "battery", px: 126, py: 146, lx: 312, ly: 146, color: VIOLET },
  { label: "move()", px: 54, py: 170, lx: 240, ly: 170, color: GREEN },
];
const FLY_D = [1.95, 2.2, 2.45];

export function StepInherit({ labels: L }: { labels: PyOopLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Hint text={L.s4Hint} />
      {/* the child's class statement RUNS + the class OBJECT binding */}
      <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
        [["class ", AMBER], ["Drone", CYAN], ["(", INK2], ["Robot", VIOLET], ["):", INK2]],
      ]} />
      <VarsRows y0={96} rows={[{ name: "Drone", value: "<class '__main__.Drone'>" }]} />
      {/* the parent frame + its toolkit (left) */}
      <motion.rect x={16} y={108} width={154} height={74} rx={10} fill={CARD} stroke={ACC} strokeWidth={2.2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.8, ease: "linear", opacity: { delay: 0.25, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.55, ...EASE }} style={{ transformOrigin: "93px 122px" }}>
        <rect x={24} y={112} width={138} height={20} rx={7} fill={ACC} />
        <g data-dw-code="true"><Lbl x={93} y={122.5} size={16} weight={800} fill={CARD}>{L.className}</Lbl></g>
      </motion.g>
      {KIT.map((c, i) => (
        <Fade key={`p-${c.label}`} delay={0.55 + i * 0.25} y={6}>
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: 0.35 }} transition={{ delay: FLY_D[i], duration: 0.25 }}>
            <Chip x={c.px} y={c.py} label={c.label} color={c.color} fontSize={16} h={20} /></motion.g>
        </Fade>
      ))}
      {/* the bridge draws itself */}
      <motion.path d="M 170 146 L 192 146" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.35, duration: 0.4, ease: "linear" }} />
      <Fade delay={1.75}>{arrowHead(199, 146, 0, ACC, 8)}</Fade>
      {/* the child frame + landing docks (right) */}
      <motion.rect x={200} y={108} width={174} height={74} rx={10} fill={CARD} stroke={AMBER} strokeWidth={2.2} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: "linear", opacity: { delay: 0.8, duration: 0.3 } }} />
      <motion.g initial={{ opacity: 0, scale: 1.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, ...EASE }} style={{ transformOrigin: "287px 122px" }}>
        <rect x={206} y={112} width={162} height={20} rx={7} fill={AMBER} />
        <g data-dw-code="true"><Lbl x={287} y={122.5} size={16} weight={700} fill={CARD}>{L.childClass}</Lbl></g>
      </motion.g>
      <Fade delay={1.0}>
        <GhostSlot x={208} y={136} w={52} h={20} /><GhostSlot x={274} y={136} w={76} h={20} />
        <GhostSlot x={210} y={160} w={60} h={20} />
      </Fade>
      {/* toolkit chips COPY across the bridge, staggered */}
      {KIT.map((c, i) => (
        <g key={`f-${c.label}`}>
          <motion.g initial={{ opacity: 0, x: c.px, y: c.py }} animate={{ opacity: [0, 1, 1, 0], x: [c.px, 185, c.lx], y: [c.py, 146, c.ly] }}
            transition={{ delay: FLY_D[i], duration: 0.65, times: [0, 0.38, 0.6, 1], ease: "linear", opacity: { delay: FLY_D[i], duration: 0.65, times: [0, 0.08, 0.88, 1] } }}>
            <Chip x={0} y={0} label={c.label} color={c.color} fontSize={16} h={20} lift />
          </motion.g>
          <motion.g initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: FLY_D[i] + 0.58, ...EASE }} style={{ transformOrigin: `${c.lx}px ${c.ly}px` }}>
            <Chip x={c.lx} y={c.ly} label={c.label} color={c.color} fontSize={16} h={20} />
          </motion.g>
        </g>
      ))}
      {/* the child's own addition stamps in */}
      <motion.g initial={{ opacity: 0, scale: 1.4, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 3.2, duration: 0.4, ease: CURVE.standard }} style={{ transformOrigin: "306px 170px" }}>
        <Chip x={306} y={170} label="fly()" color={AMBER} fontSize={16} h={20} />
      </motion.g>
      <Pop x={185} y={126} delay={3.55}><Check x={185} y={126} size={16} color={GREEN} /></Pop>
    </motion.g>
  );
}

/* ---------- step 5: super() — the stepT-driven dive ---------- */
const DIVE_M: Array<[number, number]> = [[180, 168], [180, 155], [180, 141]];
const BACK_M: Array<[number, number]> = [[180, 141], [180, 155], [180, 168]];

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
      {/* the THREE-row panel RUNS — the bar marks super() during the
          dive, then STEPS to line 3 `self.altitude = 0` when the child
          continues (u >= 0.72, the window that writes the fresh
          altitude row); the green flash stays on the super() row */}
      <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} rowH={20} active={u >= 0.72 ? 2 : 1} lines={[
        [["def ", AMBER], ["__init__", CYAN], ["(", INK2], ["self, name", VIOLET], ["):", INK2]],
        [["super()", GREEN], [".__init__", CYAN], ["(", INK2], ["name", VIOLET], [")", INK2]],
        [["self", VIOLET], [".altitude", VIOLET], [" = ", INK2], ["0", CYAN]],
      ]} />
      <motion.rect x={22} y={75} width={346} height={14} rx={5} fill={GREEN} opacity={flash * 0.16} />
      {/* §8: self's attributes appear as each init writes them (left) */}
      <VarsRows y0={135} x1={172} pitch={19} rows={[
        { name: "self.name", value: NAME_V },
        { name: "self.battery", value: "100", fresh: pRow > 0 && aRow <= 0 },
        ...(aRow > 0 ? [{ name: "self.altitude", value: "0", fresh: true }] : []),
      ]} />
      {/* ① the parent runs first, ② then the child continues (right; pure fns of stepT) */}
      <Fade delay={0.5} y={6}>
        <MClassBox x={184} y={127} w={190} h={26} color={ACC} title="Robot.__init__" badge="①" badgeOpacity={win(u, 0.78, 0.06)} tint={pFlash} rowGlow={pRow} />
      </Fade>
      <Fade delay={0.65} y={6}>
        <MClassBox x={184} y={156} w={190} h={26} color={AMBER} title="Drone.__init__" badge="②" badgeOpacity={win(u, 0.86, 0.06)} tint={cFlash} rowGlow={aRow} />
      </Fade>
      {/* the call dot dives child → parent … then returns */}
      {diveF > 0 && diveF < 1 ? (
        <g transform={`translate(${dive[0]} ${dive[1]})`} opacity={Math.min(1, diveF / 0.1)}>
          <MotionTrail x={0} y={0} dir="up" color={ACC} width={3} len={12} /><circle r={4} fill={ACC} className="dw-glow-python" />
        </g>
      ) : null}
      {backF > 0 && backF < 1 ? (
        <g transform={`translate(${back[0]} ${back[1]})`} opacity={Math.min(1, backF / 0.1)}>
          <MotionTrail x={0} y={0} dir="down" color={AMBER} width={3} len={12} /><circle r={4} fill={AMBER} className="dw-glow-python" />
        </g>
      ) : null}
    </motion.g>
  );
}
