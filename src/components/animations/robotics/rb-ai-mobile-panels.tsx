"use client";

/* ============================================================
   Rb-ai MOBILE STEP COMPOSITIONS — file-size ratchet split
   (W6-P6.1 barrel pattern, the accepted rb-frames shape): the
   five MStep* components live here so rb-ai-scene-mobile.tsx
   stays small. Each step is the accepted rb-fsm phone pattern:
   ONE MStage svg (960×540 — the stage OWNS the first-view
   band) plus ONE MPanel HTML teaching card that PORTALS to the
   end of the overlay's narration card (OUTSIDE the bounded
   window — the rb-ai-phone-fit law's no-rest-overflow clause).
   All prose comes from rb-ai-scene-labels.ts (existing keys
   only); the panel head is ACapHead (title + DWG tag — the
   chrome the stage band no longer carries). In-svg text is
   authored ≥ 38 u (M_TXT_U / M_CAP_U) so nothing renders under
   12 css px — layout, never a text shrink. The phone stage IS
   the desktop 960×540 box: ScriptArm at its authored base, the
   desktop card geometry, the poses from rb-ai-poses (group A:
   one pose table, no hand-placed joints). One importer:
   rb-ai-scene-mobile.tsx (barrel re-export).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Lbl, Chip, Aura, Check, Cross } from "../shared";
import type { RbAiLabels } from "./rb-ai-scene-labels";
import {
  arrowHead, pathD, pointAt, ScriptArm, PickBox, Cookie,
  FlagGlyph, SimGrid, SkillGlyph, EyeGlyph, FlowDot, useDrawnAttempts,
} from "./rb-ai-kit";
import { ATTEMPT_DELAYS } from "./rb-ai-clock";
import { ARM_LINKS, METAL_Q, VLA_Q } from "./rb-ai-poses";
import { ArmGlyph, fitView, makeView, fk, type View } from "./rb-kit";
import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";
import { MStage, StageBg, MPanel, MHint, MRow, MSwatch, MPill } from "./rb-mobile-stage";
import { M_TXT_U, M_CAP_U } from "./rb-ai-scene-mobile";

const ACC = "var(--mod-robotics)";
const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const INK2 = "var(--ink-2)";

/* ---------- the teaching panel's head row (FL63-AI) ----------
   Title + DWG tag (15 px / 12 px): the caption-card chrome the
   stage band no longer carries — the svg owns the band, the
   panel owns the head (the accepted FCapHead pattern). */
export function ACapHead({ labels: L }: { labels: RbAiLabels }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <h3 dir="auto" className="text-[15px] font-bold leading-snug text-[var(--ink)]">{L.title}</h3>
      <span className="shrink-0 font-mono text-[12px] text-[var(--ink-3)]">DWG RBT-13 · ROBOT AI</span>
    </div>
  );
}

/* a muted footer line in the panel (12.5 px, existing label keys only) */
function MNote({ text }: { text: string }) {
  return <p dir="auto" className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-3)]">{text}</p>;
}

/* ---------- step 1 (idx 0) — the scripted rep (the kit's deterministic chain) ----------
   The phone stage IS the desktop box, so the arm rides its
   AUTHORED base (480, 218 — the rb-ai stage's documented
   construction) with NO transform: the pick spot (349, 335) and
   the bin (611, 335) are the same drawn truths the desktop and
   the static law B pin. The belt/bin labels re-ride at 38 u. */

export function MStepScripted({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15, duration: 0.5 }}>
          <line x1={96} y1={346} x2={864} y2={346} stroke="var(--ink-3)" strokeWidth={2.5} />
          {[120, 192, 264, 336, 408, 480, 552, 624, 696, 768, 840].map((x) => (
            <circle key={x} cx={x} cy={352} r={7} fill="var(--card)" stroke="var(--ink-3)" strokeWidth={1.8} />
          ))}
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05, duration: 0.4 }}>
          <rect x={464} y={228} width={32} height={108} rx={4} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.8} />
          <rect x={450} y={210} width={60} height={13} rx={4} fill="var(--card)" stroke="var(--ink-2)" strokeWidth={2} />
        </motion.g>
        {[0.5, 2.0, 3.5].map((t) => <ScriptArm key={t} delay={t} />)}
        <ScriptArm delay={5.0} dim carry={false} />
        {[2.0, 3.5].map((t) => <PickBox key={t} delay={t - 0.2} cx={349} cy={335} />)}
        <PickBox delay={4.8} cx={288} cy={335} off />
        {[1.25, 2.75, 4.25].map((t, k) => (
          <motion.g key={t} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: t, ...EASE }} style={{ transformOrigin: `611px ${335 - k * 22}px` }}>
            <rect x={595} y={324 - k * 22} width={32} height={22} rx={3} fill="var(--panel)" stroke={AMBER} strokeWidth={1.8} />
          </motion.g>
        ))}
        <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 5.25, ...EASE }}
          style={{ transformOrigin: "349px 335px" }}>
          <Cross x={349} y={335} size={24} color={DANGER} />
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 5.5, ...EASE }}>
          {/* LABELX: 430 -> 446 — the 38 u chip text box clipped the
              belt/bin label boxes (the census brittle ∩ the line/the bin) */}
          <Chip x={349} y={446} label={L.brittleness} color={DANGER} fontSize={M_CAP_U} h={56} />
        </motion.g>
        <Lbl x={210} y={396} size={M_TXT_U} fill={INK2}>{L.beltLabel}</Lbl>
        <Lbl x={615} y={396} size={M_TXT_U} fill={INK2}>{L.binLabel}</Lbl>
      </MStage>
      <MPanel>
        <ACapHead labels={L} />
        <MHint text={L.s1Hint} />
        <MNote text={L.scriptNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 2 (idx 1) — training by reward (ONE clock) ----------
   The desktop route/grid geometry verbatim; the attempts
   counter moves to the panel as an MRow whose value renders the
   SAME `drawn` state the trails gate on (the s2 one-clock law —
   the retired two-clock race stays dead). */

const M_RL_PATH: Array<[number, number]> = [[215, 330], [320, 272], [440, 232], [560, 214], [660, 196], [742, 186]];
const M_COOKIE_U = [0.2, 0.4, 0.6, 0.78, 0.92];
const M_GHOST_PATHS: Array<Array<[number, number]>> = [
  [[215, 330], [420, 375], [640, 368]],
  [[215, 330], [290, 225], [250, 165], [295, 145]],
  [[215, 330], [350, 410], [540, 400]],
];

export function MStepRl({ labels: L, stepT = 0 }: { labels: RbAiLabels; stepT?: number }) {
  const drawn = useDrawnAttempts(ATTEMPT_DELAYS);
  const pathT = Math.max(0, Math.min(1, (stepT - 0.2) / 0.65));
  const tip = pointAt(M_RL_PATH, pathT);
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.5 }}>
          <rect x={96} y={130} width={768} height={290} rx={12} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.8} />
        </motion.g>
        <Lbl x={480} y={170} size={M_TXT_U} weight={700} fill={CYAN}>{L.simCard}</Lbl>
        {M_GHOST_PATHS.map((pts, i) =>
          i < drawn ? (
            <g key={i}>
              <motion.path d={pathD(pts)} fill="none" stroke={AMBER} strokeWidth={2.5} strokeDasharray="5 6"
                initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ duration: 0.25 }} />
              <motion.g initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25, ...EASE }}
                style={{ transformOrigin: `${pts[pts.length - 1][0]}px ${pts[pts.length - 1][1]}px` }}>
                <Cross x={pts[pts.length - 1][0]} y={pts[pts.length - 1][1]} size={22} color={DANGER} />
              </motion.g>
            </g>
          ) : null,
        )}
        {M_COOKIE_U.map((u) => {
          const p = pointAt(M_RL_PATH, u);
          const op = pathT <= u ? 1 : Math.max(0, 1 - (pathT - u) * 14);
          return <Cookie key={u} x={p[0]} y={p[1]} op={op} />;
        })}
        <path d={pathD(M_RL_PATH)} fill="none" stroke={GREEN} strokeWidth={4} strokeLinecap="round"
          pathLength={1} strokeDasharray={`${pathT} 1`} />
        {pathT > 0 ? (
          <g transform={`translate(${tip[0]} ${tip[1]})`}>
            <Aura x={0} y={0} r={18} color={GREEN} pulse={false} peak={0.8} />
            <circle r={6} fill={GREEN} />
          </g>
        ) : null}
        <circle cx={215} cy={330} r={9} fill={ACC} />
        <FlagGlyph x={742} y={188} />
        <Lbl x={742} y={248} size={M_TXT_U} fill={GREEN}>{L.targetLabel}</Lbl>
      </MStage>
      <MPanel>
        <ACapHead labels={L} />
        <MHint text={L.s2Hint} />
        <MRow label={L.attemptsLabel} value={`${drawn}`} color={GREEN} />
        <MNote text={L.rlNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 3 (idx 2) — from fake to real (the module's metre poses) ----------
   The desktop sim/metal card geometry; the METAL arm reads the
   poses module's METAL_Q through ITS OWN fitView-derived view
   (no hand-placed joints). The randomisation legend (the three
   names the grid's cells draw) rides the PANEL as swatches —
   names live in the panel, never over the map. */

const M_METAL_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.62 }, 240, 160, 24);
/* the view origin IS the arm's base screen point — the card's floor
   line (the old-phone pattern); the fit supplies the SCALE only */
const M_METAL_VIEW: View = makeView({ x: 720, y: 376 }, M_METAL_FIT.pxPerM);

export function MStepSim2Real({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <motion.g initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
          <rect x={90} y={148} width={300} height={272} rx={12} fill="var(--card)" stroke={CYAN} strokeWidth={2} />
          <Lbl x={240} y={186} size={M_TXT_U} weight={700} fill={CYAN}>{L.colSim}</Lbl>
          <SimGrid x={122} y={216} />
        </motion.g>
        {/* LABELX: the three in-map randomisation chips are GONE — this
            file's own contract (above) says the names ride the PANEL
            swatches, never over the map; the chips' 38 u text boxes sat
            ON the SimGrid's cell strokes (the census's light/shadow/
            friction × grid class). The MSwatch rows below carry them. */}
        <motion.g initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, ...EASE }}>
          <rect x={570} y={148} width={300} height={272} rx={12} fill="var(--card)" stroke={AMBER} strokeWidth={2} />
          <Lbl x={720} y={196} size={M_TXT_U} weight={700} fill={AMBER}>{L.colReal}</Lbl>
          <line x1={598} y1={376} x2={842} y2={376} stroke="var(--ink-3)" strokeWidth={2.5} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <line key={i} x1={614 + i * 28} y1={384} x2={624 + i * 28} y2={392} stroke="var(--ink-3)" strokeWidth={1.4} opacity={0.55} />
          ))}
          <ArmGlyph q={METAL_Q} links={ARM_LINKS} view={M_METAL_VIEW} lang={L.lang} badges={false} />
        </motion.g>
        <motion.path d="M 352 262 C 410 182 552 182 610 262" fill="none" stroke="var(--ink-3)" strokeWidth={1.8} strokeDasharray="5 6"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.2, duration: 0.6, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, x: 352, y: 262 }} animate={{ opacity: [0, 1, 1], x: [352, 420, 481, 542, 610], y: [262, 208, 196, 208, 262] }}
          transition={{
            x: { delay: 1.7, duration: 1.2, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" },
            y: { delay: 1.7, duration: 1.2, times: [0, 0.25, 0.5, 0.75, 1], ease: "linear" },
            opacity: { delay: 1.6, duration: 0.3, times: [0, 0.5, 1] },
          }}>
          <SkillGlyph />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.95, duration: 0.35 }}>
          <Aura x={610} y={262} r={22} color={GREEN} pulse={false} />
          <Check x={610} y={222} size={22} color={GREEN} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.4 }}>
          <Chip x={480} y={480} label={L.skillChip} color={VIOLET} fontSize={M_CAP_U} h={56} />
        </motion.g>
      </MStage>
      <MPanel>
        <ACapHead labels={L} />
        <MHint text={L.s3Hint} />
        <MSwatch color={AMBER} label={L.texLight} />
        <MSwatch color={INK2} label={L.texShadow} />
        <MSwatch color={VIOLET} label={L.texFriction} />
        <MNote text={L.drNote} />
      </MPanel>
    </motion.div>
  );
}

/* ---------- step 4 (idx 3) — eye, tongue, hand — three streams, one model ----------
   The model card re-rides at the phone scale (240 u wide so the
   38 u heading fits whole); the arm reads the poses module's
   VLA_Q through its own fitView-derived view; the cup lands at
   the module's fk tip through the SAME view. */

const M_VLA_FIT = fitView({ minX: -0.35, minY: 0, maxX: 0.35, maxY: 0.6 }, 220, 170, 12);
/* the base sits right of the model card at its own floor line */
const M_VLA_VIEW: View = makeView({ x: 800, y: 380 }, M_VLA_FIT.pxPerM);
const M_VLA_TIP_PX = (() => {
  const tip = fk(VLA_Q, ARM_LINKS).joints[2];
  return { x: Math.round(800 + tip.x * M_VLA_FIT.pxPerM), y: Math.round(380 - tip.y * M_VLA_FIT.pxPerM) };
})();

export function MStepVla({ labels: L }: { labels: RbAiLabels }) {
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <motion.g initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, ...EASE }}
          style={{ transformOrigin: "480px 250px" }}>
          {/* title 222 / chip 282 (was 230 / 276): the AR title's glyph box
              crossed the VLA text by 3 px at 390 (rb-label-crossing-a) */}
          <rect x={340} y={190} width={280} height={128} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2.2} />
          <Lbl x={480} y={222} size={M_TXT_U} weight={700} fill={VIOLET}>{L.vlaModel}</Lbl>
          <Chip x={480} y={282} label="VLA" color={VIOLET} fontSize={M_CAP_U} h={56} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25, duration: 0.45 }}>
          <EyeGlyph x={110} y={244} />
          <Lbl x={110} y={330} size={M_TXT_U} fill={INK2}>{L.imageCap}</Lbl>
        </motion.g>
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, ...EASE }}>
          <Chip x={180} y={408} label={L.command} color={AMBER} fontSize={M_CAP_U} h={56} />
        </motion.g>
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.45 }}>
          <ArmGlyph q={VLA_Q} links={ARM_LINKS} view={M_VLA_VIEW} lang={L.lang} badges={false} />
          {/* LABELX: 430 -> 444 — the 38 u box top grazed the kit base
              plate line + hatches (the census motion × plate class) */}
          <Lbl x={800} y={444} size={M_TXT_U} fill={INK2}>{L.motionCap}</Lbl>
        </motion.g>
        <MCup x={M_VLA_TIP_PX.x + 9} y={M_VLA_TIP_PX.y - 5} />
        <FlowDot delay={0.9} from={[138, 240]} to={[336, 252]} color={CYAN} />
        <FlowDot delay={1.15} from={[200, 380]} to={[348, 296]} color={AMBER} />
        <FlowDot delay={1.5} from={[624, 266]} to={[706, 250]} color={GREEN} />
      </MStage>
      <MPanel>
        <ACapHead labels={L} />
        <MHint text={L.s4Hint} />
        <MNote text={L.vlaNote} />
      </MPanel>
    </motion.div>
  );
}

/* the blue cup: the VLA motion's target — the module's fk tip
   through the phone view lands the gripper exactly at its rim */
function MCup({ x, y }: { x: number; y: number }) {
  return (
    <motion.g initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, ...EASE }} style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M ${x - 12} ${y - 14} L ${x - 12} ${y + 8} Q ${x} ${y + 17} ${x + 12} ${y + 8} L ${x + 12} ${y - 14} Z`}
        fill="var(--net-cyan)" fillOpacity={0.25} stroke={CYAN} strokeWidth={2.4} />
      <path d={`M ${x + 12} ${y - 8} Q ${x + 23} ${y - 5} ${x + 12} ${y + 4}`} fill="none" stroke={CYAN} strokeWidth={2.2} />
    </motion.g>
  );
}

/* ---------- step 5 (idx 4) — where we are now (the desktop's horizontal timeline) ----------
   The desktop axis geometry (130→870 at y 290) with the four
   milestone tags at 38 u; the milestone NAMES ride the panel as
   colour-keyed swatches (names live in the panel, never over
   the drawing), the summary rides the panel as a pill. */

const M_MILESTONES = [
  { x: 180, tag: "1961", color: AMBER },
  { x: 390, tag: "RL", color: CYAN },
  { x: 600, tag: "sim2real", color: VIOLET },
  { x: 790, tag: "VLA", color: GREEN },
];

export function MStepToday({ labels: L }: { labels: RbAiLabels }) {
  const caps = [L.nodeScripted, L.nodeRL, L.nodeSim, L.nodeVLA];
  return (
    <motion.div initial={INTRO} animate={VISIBLE} transition={EASE}>
      <MStage ariaLabel={L.title}>
        <StageBg />
        <motion.path d="M 96 290 L 864 290" fill="none" stroke="var(--ink-3)" strokeWidth={2.5}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.15, duration: 0.7, ease: "linear" }} />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.3 }}>
          {arrowHead(870, 290, 0, "var(--ink-3)", 12)}
        </motion.g>
        {M_MILESTONES.map((m, i) => (
          <motion.g key={m.tag} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.55 + i * 0.3, ...EASE }} style={{ transformOrigin: `${m.x}px 290px` }}>
            <circle cx={m.x} cy={290} r={17} fill="var(--card)" stroke={m.color} strokeWidth={2.6} />
            <circle cx={m.x} cy={290} r={6} fill={m.color} />
            <Lbl x={m.x} y={236} size={M_TXT_U} weight={700} fill={m.color}>{m.tag}</Lbl>
          </motion.g>
        ))}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 0.4 }}>
          <Aura x={850} y={290} r={24} color={ACC} pulse={false} peak={0.7} />
          <circle cx={850} cy={290} r={7} fill={ACC} />
          <Chip x={850} y={352} label={L.todayLabel} color={ACC} fontSize={M_CAP_U} h={56} />
        </motion.g>
      </MStage>
      <MPanel>
        <ACapHead labels={L} />
        <MHint text={L.s5Hint} />
        {M_MILESTONES.map((m, i) => (
          <MSwatch key={m.tag} color={m.color} label={caps[i]} />
        ))}
        <div className="mt-2">
          <MPill label={L.summaryChip} color={ACC} />
        </div>
      </MPanel>
    </motion.div>
  );
}
