"use client";

/* ============================================================
   Q7.5 — TIMELINE archetype (fully rendered).

   Teaching shape: eras along one axis with years + descriptions
   (the rb-origins fiction-timeline pattern, generalized).

   Authoring contract
   ------------------
   GRAPH (locale-neutral, .ts data module):
     eras: { id, x, year }    x = the era point on the 960×540
                              stage (the archetype pads/clamps the
                              axis ends); year = numeric token
                              (Western digits law — "1903", not
                              prose).
   LABELS (bilingual tree):
     title, hint?, eras[id]{label,text} (keep text ≤ 3 wrapped
     rows at w 184), span? (dimension-line caption for the whole
     range), summary?{title,text} (final beat, bottom band).

   Clock laws (two independent, honest clocks):
   - stepT (player clock) drives the marker along the axis; an
     era is REACHED exactly when the marker passes its point —
     causal truth, scrub = scrub.
   - step drives FOCUS: era i is dimmed until step reaches it;
     once step ≥ last era index the whole story is bright (so a
     1-step concept renders fully lit) and the summary beat
     (step ≥ eras.length) adds the callout note.

   Motion: one-shot staggered entrances only. No SMIL, no free
   clocks. Text only via prims; years/geometry stay LTR, prose
   direction decided per string by the text prims.
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Chip, Lbl, Note, DimLine, Aura, SceneParagraph, modTextSafe } from "../shared";
import type { GuidedSceneProps } from "../entry-helpers";
import { SCENE_EASE as EASE } from "../motion";
import { ARCHETYPE_ACCENT, ArchetypeHeader, type ArchetypeTheme } from "./common";

const BEAT = 0.12;
const AXIS_Y = 296;
const CHIP_Y = 240;
const HEAD_Y = 326;
const BODY_Y = 346;
const SPAN_Y = 196;
const SUMMARY = { x: 330, y: 418, w: 380 };
const MARGIN = { x0: 110, x1: 850 };

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/* ---------- declarative schema ---------- */

export interface TimelineEraSpec {
  id: string;
  /** era point on the stage (the archetype clamps the axis ends) */
  x: number;
  /** year token — numeric, locale-neutral ("1903") */
  year: string;
}
export interface TimelineGraph {
  eras: TimelineEraSpec[];
}
export interface TimelineLabels {
  title: string;
  hint?: string;
  /** era id → short heading + wrapped description */
  eras: Record<string, { label: string; text: string }>;
  /** caption for the dimension line spanning the whole range */
  span?: string;
  /** final-beat callout (bottom band) */
  summary?: { title: string; text: string };
}

/* ---------- the bound scene ---------- */

export function makeTimelineScene(
  graph: TimelineGraph,
  theme?: ArchetypeTheme
): React.ComponentType<GuidedSceneProps<TimelineLabels>> {
  const xs = graph.eras.map((e) => e.x);
  const x0 = Math.max(MARGIN.x0, Math.min(...xs) - 60);
  const x1 = Math.min(MARGIN.x1, Math.max(...xs) + 60);
  const spanW = x1 - x0;
  const accent = theme?.accentVar ?? ARCHETYPE_ACCENT;

  return function TimelineScene({ step, stepT = 0, labels }: GuidedSceneProps<TimelineLabels>) {
    const t = clamp01(stepT);
    const s = Math.max(0, step);
    const markerX = x0 + spanW * t;
    const fullStory = s >= graph.eras.length - 1;
    const summaryNote = labels.summary;
    /* M85.1 mitigation: no ?. / ?? inside JSX props — extract first */
    const summaryTitle = summaryNote?.title;
    const summaryText = summaryNote?.text ?? "";
    const hasSummary = Boolean(labels.summary) && s >= graph.eras.length;

    return (
      <Scene title={labels.title} dwg={theme?.dwg ?? "DWG ARC-TIMELINE"} accentVar={accent}>
        <ArchetypeHeader labels={labels} />
        {labels.span && spanW > 80 ? (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.4 }}>
            <DimLine x1={x0} y1={SPAN_Y} x2={x1} y2={SPAN_Y} label={labels.span} color={accent} />
          </motion.g>
        ) : null}
        {/* the axis, drawn once, with dimension end-ticks (blueprint law) */}
        <motion.line
          x1={x0}
          y1={AXIS_Y}
          x2={x1}
          y2={AXIS_Y}
          stroke="var(--ink-3)"
          strokeWidth={2}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        />
        <line x1={x0} y1={AXIS_Y - 6} x2={x0} y2={AXIS_Y + 6} stroke="var(--ink-3)" strokeWidth={2} />
        <line x1={x1} y1={AXIS_Y - 6} x2={x1} y2={AXIS_Y + 6} stroke="var(--ink-3)" strokeWidth={2} />
        {/* traveled progress rides the player clock */}
        <line x1={x0} y1={AXIS_Y} x2={markerX} y2={AXIS_Y} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
        {/* eras — entrance-staggered; reach/focus are pure clock functions */}
        {graph.eras.map((era, i) => {
          const th = spanW > 0 ? (era.x - x0) / spanW : 0;
          const reached = t >= th - 0.004;
          const focus = fullStory || i <= s ? 1 : 0.45;
          const info = labels.eras[era.id];
          return (
            <motion.g
              key={era.id}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * BEAT, ...EASE }}
            >
              <line x1={era.x} y1={CHIP_Y + 15} x2={era.x} y2={AXIS_Y - 10} stroke="var(--ink-3)" strokeWidth={1.2} strokeDasharray="2 4" />
              {reached ? <circle cx={era.x} cy={AXIS_Y} r={11} fill="none" stroke={accent} strokeWidth={1.6} opacity={0.35} /> : null}
              <circle cx={era.x} cy={AXIS_Y} r={7} fill={reached ? accent : "var(--card)"} stroke={accent} strokeWidth={2.4} />
              <g opacity={focus}>
                <Chip x={era.x} y={CHIP_Y} label={era.year} color={accent} fontSize={15} h={30} />
                {info ? (
                  <>
                    <Lbl x={era.x} y={HEAD_Y} size={14} weight={700} fill={reached ? modTextSafe(accent) : "var(--stage-ink)"}>
                      {info.label}
                    </Lbl>
                    <SceneParagraph x={era.x - 92} y={BODY_Y} w={184} align="center" fill="var(--ink-2)" text={info.text} />
                  </>
                ) : null}
              </g>
            </motion.g>
          );
        })}
        {/* the marker dot at the head of the traveled progress */}
        <g>
          <Aura x={markerX} y={AXIS_Y} r={16} color={accent} pulse={false} />
          <circle cx={markerX} cy={AXIS_Y} r={5.5} fill={accent} stroke="var(--card)" strokeWidth={1.6} />
        </g>
        {hasSummary ? (
          <motion.g initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, ...EASE }}>
            <Note x={SUMMARY.x} y={SUMMARY.y} w={SUMMARY.w} title={summaryTitle} lines={[summaryText]} color={accent} />
          </motion.g>
        ) : null}
      </Scene>
    );
  };
}
