"use client";

/* ============================================================
   Py-modules scene — MOBILE STEPS — FL65-w8b COMPACT REDRAW
   (Director 19:02; claim docs/team/claims/FL65-py-phone-fit-w8b.md).
   The D14 390x680 canvas rendered s1+s3 at 592.8/540.5 css tall on
   the bounded 240/184 u band — clip 353/357, svgOver 352.8/356.5
   (the d18-fit tall-svg class, 8 census rows RED).

   THE FIX PATTERN IS W7C'S (py-variables FL52 + py-libraries FL27):
   the census-red steps re-authored at 390x230 (rendered 200.5/182.8 px
   — the whole svg INSIDE the band, the accepted py-libraries-s1
   signature): hint <= 2 lines at y 18/36, geometry y 48..182 above
   the DWG plate (top 186), every Lbl size / Chip fontSize >= 16 u,
   labels by reference (PyModulesLabels; zero inline bilingual), the
   SAME truth re-laid-out.

   s1 (file → module): the running import line (bar on it), the file
   glyph's shrink flight into the crate (the desktop beats), the
   crate with the module relabel beat and BOTH member rows
   (greet()/helper()), the check. Disclosed retire: the MCard's four
   lines ALL re-home on stage (fileChip→moduleChip IS the flight +
   the crate label; greet()·helper() ARE the crate rows; wholeModule's
   narration: «الوحدة كلها...» — the crate-as-a-whole drawing carries
   it).
   s3 (from math import sqrt as root): the running line (bar on it),
   the math crate (pi/floor dim on the gate beat, sqrt pulled), the
   direct-name card (the sqrt→root flip slot), the ROOT §8 row (the
   phone-local VarsRow idiom, data-dw-vars), the flyer route, the
   check. Disclosed retire: othersStay (the dimmed pi/floor rows
   carry it; the narration card carries the teaching).
   PHONE-FIT: s2/s4 ride the same compact grid in
   py-modules-scene-mobile.tsx and s5 (PyModulesPackagesFit) rides
   below — the 680 canvas retired with them. File budget <= 400 (W6-P6.1).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Lbl, Chip, Check, Aura } from "../shared";
import type { PyModulesLabels } from "./py-modules-labels";
import { PyCodePanel } from "./py-code-panel";
import { ACC, CYAN, GREEN, AMBER, VIOLET, Fade } from "./py-modules-kit";
import { FileGlyph, MCrate, MRow, Stamp } from "./py-modules-scene-mobile-parts";
import { INTRO, VISIBLE, SCENE_EASE as EASE, EASE as CURVE } from "../motion";
import { wrapHintLines as wrapLines } from "./py-hint-wrap";

const INK2 = "var(--ink-2)", INK3 = "var(--ink-3)";
const STAGE = "var(--stage-ink)";

/* the WIDTH-AWARE balanced 2-line wrap (see py-operators-scene-mobile-steps
   for the full note): the greedy char-count wrap dropped the EN s1 hint's
   third clause — the 02:18 reopen's «wrong order» was that loss; the
   balanced width-aware split keeps EVERY word on stage, AR widths included */
const estW = (s: string): number => {
  let w = 0;
  for (const c of s) w += /[\u0600-\u06FF\u0750-\u077F]/.test(c) ? 8.6 : 6.4;
  return w;
};

export function Hint({ text }: { text: string }) {
  const lines = wrapLines(text).slice(0, 2);
  const ys = lines.length >= 2 ? [17, 37] : [26];
  return <>{lines.map((ln, i) => (<Lbl key={i} x={195} y={ys[i]} size={16} fill={INK2}>{ln}</Lbl>))}</>;
}

/* the §8 row (data-dw-vars; the value as its OWN LTR-isolate text);
   x/w default to the s3 right-column seat */
export function VarsRow({ y, name, value, x = 222, w = 152 }: { y: number; name: string; value: string; x?: number; w?: number }) {
  return (
    <g data-dw-vars="true">
      <rect x={x} y={y - 11} width={4} height={22} rx={2} fill={GREEN} />
      <g data-dw-code="true">
        <Lbl x={x + 16} y={y} size={16} anchor="start" fill={VIOLET} weight={700}>{name}</Lbl>
      </g>
      <g data-dw-code="true">
        <Lbl x={x + w} y={y} size={16} anchor="end" fill={GREEN}>{value}</Lbl>
      </g>
    </g>
  );
}

/* ---------- s1 (census rows 1..4): file -> module, redrawn ---------- */

export function PyModulesFileFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s1Hint} />
        {/* D15-line: the line that makes the file a module runs here */}
        <Fade delay={0.15}>
          {/* w 200: the crate's header pill (the 02:18 reopen — it must
              NAME the module) rides y 78..106; at w 358 the pill overlapped
              the panel's bottom strip — at 200 the two clear each other */}
          <PyCodePanel x={16} y={52} w={200} lineNumbers={false} size={16} active={0} lines={[
            <text key="import-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> mytools</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the file shrinks into the crate (the desktop beats) */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], x: [0, 0, 70, 112], scaleX: [1, 1, 0.5, 0.16] }} transition={{ delay: 0.3, duration: 1.9, times: [0, 0.2, 0.5, 1], ease: "linear" }} style={{ transformOrigin: "52px 120px" }}>
          <FileGlyph x={24} y={104} w={56} h={72} />
        </motion.g>
        <Fade delay={0.35}><Chip x={68} y={158} label={L.fileChip} color={CYAN} fontSize={16} h={26} /></Fade>
        <motion.path d="M 118 124 L 196 124" fill="none" stroke={ACC} strokeWidth={2.6} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.0, duration: 0.5, ease: "linear" }} />
        <Fade delay={1.2}><Lbl x={156} y={112} size={16} weight={700} fill={ACC}>import</Lbl></Fade>
        {/* the crate stamps in; the plate relabels (D14-py) */}
        <motion.g initial={{ opacity: 0, scale: 1.12, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 2.0, duration: 0.45, ease: CURVE.standard }} style={{ transformOrigin: "290px 130px" }}>
          <Aura x={290} y={130} r={80} color={ACC} pulse={false} />
          <MCrate x={200} y={92} w={174} h={90} label={L.moduleChip} />
          {["greet()", "helper()"].map((nm, i) => (
            <Stamp key={nm} x={287} y={142 + i * 26} delay={2.55 + i * 0.25} from={1.5}><MRow x={222} y={142 + i * 26} w={130} h={22} label={nm} color={GREEN} /></Stamp>
          ))}
        </motion.g>
        <Stamp x={366} y={100} delay={3.35}><Check x={366} y={100} size={16} color={GREEN} /></Stamp>
      </motion.g>
    </Scene>
  );
}

/* ---------- s3 (census rows 5..8): from-import-as, redrawn ---------- */

const ROUTE_C: Array<[number, number]> = [[100, 142], [230, 124], [294, 128]];

export function PyModulesFromFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s3Hint} />
        {/* D15-line: the from-import-as line runs */}
        <Fade delay={0.15}>
          <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="from-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>from</tspan><tspan fill={CYAN} fontWeight={600}> math</tspan><tspan fill={AMBER} fontWeight={700}> import</tspan><tspan fill={GREEN} fontWeight={600}> sqrt</tspan><tspan fill={AMBER} fontWeight={700}> as</tspan><tspan fill={VIOLET} fontWeight={700}> root</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the math crate: sqrt pulled (amber), the others dim on the gate */}
        <Fade delay={0.3}>
          <MCrate x={16} y={92} w={184} h={90} label="math" />
        </Fade>
        <MRow x={30} y={118} w={156} h={22} label="pi" color={GREEN} opacity={0.4} />
        <MRow x={30} y={142} w={156} h={22} label="sqrt()" color={AMBER} />
        <MRow x={30} y={166} w={156} h={22} label="floor()" color={GREEN} opacity={0.4} />
        {/* the direct-name card: the tag flips sqrt -> root in place */}
        <Fade delay={0.45}>
          <rect x={214} y={92} width={160} height={58} rx={12} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
          <Lbl x={224} y={110} size={16} weight={700} anchor="start" fill={VIOLET}>{L.directName}</Lbl>
        </Fade>
        <rect x={250} y={120} width={88} height={26} rx={9} fill="var(--panel)" stroke={VIOLET} strokeWidth={2} />
        <Lbl x={294} y={138} size={16} weight={700} fill={VIOLET}>root</Lbl>
        {/* the flyer: sqrt leaves the crate and lands as root */}
        <motion.path d="M 186 142 L 230 130 L 250 132" fill="none" stroke={VIOLET} strokeWidth={2} strokeDasharray="6 5" opacity={0.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.1, duration: 0.7, ease: "linear" }} />
        <motion.g initial={{ opacity: 0, x: 150, y: 142 }} animate={{ opacity: [0, 1, 1, 0], x: [150, 200, 250, 294], y: [142, 134, 130, 130] }}
          transition={{ delay: 1.1, duration: 0.9, times: [0, 0.3, 0.8, 1], ease: "linear", opacity: { delay: 1.1, duration: 0.9, times: [0, 0.06, 0.9, 1] } }}>
          <Chip x={0} y={0} label="sqrt" color={GREEN} fontSize={16} h={26} />
        </motion.g>
        <Stamp x={362} y={132} delay={2.4}><Check x={362} y={132} size={16} color={GREEN} /></Stamp>
        {/* the ROOT §8 row (the alias binding) */}
        <Fade delay={1.6}>
          <VarsRow y={170} name="root" value="built-in sqrt" />
        </Fade>
      </motion.g>
    </Scene>
  );
}

/* ---------- s5 (PHONE-FIT): packages gather modules ---------- */

export function PyModulesPackagesFit({ labels: L }: { labels: PyModulesLabels }) {
  return (
    <Scene title={L.title} dwg="DWG PY-12 · MODULES" accentVar={ACC} w={390} h={230}>
      <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
        <Hint text={L.s5Hint} />
        {/* D15-line: the package import runs */}
        <Fade delay={0.15}>
          <PyCodePanel x={16} y={52} w={358} lineNumbers={false} size={16} active={0} lines={[
            <text key="pkg-row" className="svg-lbl" fontSize={16} dominantBaseline="middle" fill={STAGE}>
              <tspan fill={AMBER} fontWeight={700}>import</tspan><tspan fill={CYAN} fontWeight={600}> shop</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={600}>cart</tspan>
            </text>,
          ]} />
        </Fade>
        {/* the §8 row: the package name the import binds */}
        <Fade delay={0.5}><VarsRow x={16} w={358} y={100} name="shop" value="package" /></Fade>
        {/* the folder shop/: the two module drawers slide in, then __init__.py stamps it a package */}
        <Fade delay={0.2}>
          <rect x={16} y={116} width={200} height={66} rx={10} fill="var(--panel)" stroke={ACC} strokeWidth={2.2} />
          <Chip x={56} y={133} label={L.packageChip} color={ACC} fontSize={16} h={24} />
        </Fade>
        {[{ nm: "cart.py", x: 26, dx: -60 }, { nm: "prices.py", x: 120, dx: 60 }].map((d, i) => (
          <motion.g key={d.nm} initial={{ opacity: 0, x: d.dx }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.25, duration: 0.5, ease: CURVE.standard }}>
            <MRow x={d.x} y={164} w={86} h={24} label={d.nm} color={GREEN} card />
          </motion.g>
        ))}
        <Stamp x={154} y={133} delay={1.7} from={1.6}><Chip x={154} y={133} label={L.initFile} color={ACC} fontSize={16} h={24} /></Stamp>
        {/* the import path card: shop.cart resolves */}
        <Fade delay={2.2}>
          <rect x={224} y={116} width={150} height={66} rx={10} fill="var(--card)" stroke={VIOLET} strokeWidth={2} />
          <Lbl x={299} y={133} size={16} fill={INK2}>{L.importPath}</Lbl>
          <g data-dw-code="true"><Lbl x={286} y={164} size={16} fill={STAGE}><tspan fill={CYAN} fontWeight={600}>shop</tspan><tspan fill={INK2}>.</tspan><tspan fill={GREEN} fontWeight={700}>cart</tspan></Lbl></g>
        </Fade>
        <Stamp x={350} y={164} delay={2.6}><Check x={350} y={164} size={16} color={GREEN} /></Stamp>
      </motion.g>
    </Scene>
  );
}
