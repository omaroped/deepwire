"use client";

/* ============================================================
   VPN guided scene (960×540)
   1. the exposed road — café laptop, snoop eye on the Wi-Fi,
      plain packet crossing the public wire
   2. sealing — nested packets: the inner asleep inside the
      outer (outer dst = VPN gateway, NOT the internal server)
   3. the tunnel — continuous encryption band, no gap; the
      snoop sees only scrambled bytes
   4. unwrapping at the gateway — wrapper stripped, original
      forwarded with its first address; reply wraps back
   5. the wide map — Remote Access (employee) + Site-to-Site
      (whole branch), both on the same network
   Below 640 px the authored phone composition renders instead
   (vpn-scene-mobile, L13 — ORDERS 17:11 phone scenes).
   ============================================================ */

import React from "react";
import { motion } from "framer-motion";
import { Scene, Device, Wire, Lbl, Chip, Note, Check } from "../shared";
import type { GuidedSceneProps } from "../registry";
import type { VpnLabels } from "./vpn-labels";
import { useNarrowViewport } from "@/hooks/useNarrowViewport";
import { MVpnStage, MStepOpen, MStepSeal, MStepTunnel, MStepUnwrap, MStepMap } from "./vpn-scene-mobile";

import { INTRO, VISIBLE, SCENE_EASE as EASE } from "../motion";

const CYAN = "var(--net-cyan)";
const GREEN = "var(--net-green)";
const AMBER = "var(--net-amber)";
const VIOLET = "var(--net-violet)";
const DANGER = "var(--danger)";
const ACC = "var(--mod-networking)";

/* the snoop eye */
function SnoopEye({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <path d={`M ${x - 22} ${y} a 22 14 0 1 0 44 0 a 22 14 0 1 0 -44 0`} fill="var(--card)" stroke={DANGER} strokeWidth={2} />
      <circle cx={x} cy={y} r={8.5} fill="var(--panel)" stroke={DANGER} strokeWidth={1.6} />
      <circle cx={x} cy={y} r={3.6} fill={DANGER} />
      {label ? (
        <Lbl x={x} y={y + 32} size={11} fill={DANGER}>
          {label}
        </Lbl>
      ) : null}
    </g>
  );
}

/* wrapped packet glyph: outer header + inner packet */
function WrappedPacket({ x, y, color = VIOLET }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <rect x={x - 34} y={y - 17} width={68} height={34} rx={6} fill="var(--card)" stroke={color} strokeWidth={1.8} />
      <rect x={x - 34} y={y - 17} width={68} height={9} rx={4} fill={color} opacity={0.85} />
      <rect x={x - 20} y={y - 2} width={40} height={14} rx={3} fill="var(--panel)" stroke={CYAN} strokeWidth={1.2} />
    </g>
  );
}

export function VpnScene({ step, labels }: GuidedSceneProps<VpnLabels>) {
  const L = labels;
  /* L13 phone composition below 640 px — same steps, same truths. */
  const narrow = useNarrowViewport(640);
  if (narrow) {
    return (
      <MVpnStage labels={L}>
        {step === 0 ? <MStepOpen labels={L} /> : null}
        {step === 1 ? <MStepSeal labels={L} /> : null}
        {step === 2 ? <MStepTunnel labels={L} /> : null}
        {step === 3 ? <MStepUnwrap labels={L} /> : null}
        {step === 4 ? <MStepMap labels={L} /> : null}
      </MVpnStage>
    );
  }
  return (
    <Scene title={L.title} dwg="DWG NET-15 · VPN" accentVar={ACC}>
      <Lbl x={480} y={54} size={20} weight={700}>
        {L.title}
      </Lbl>
      {step === 0 ? <StepOpen labels={L} /> : null}
      {step === 1 ? <StepSeal labels={L} /> : null}
      {step === 2 ? <StepTunnel labels={L} /> : null}
      {step === 3 ? <StepUnwrap labels={L} /> : null}
      {step === 4 ? <StepMap labels={L} /> : null}
    </Scene>
  );
}

/* ---------- Step 1: the exposed road ---------- */

function StepOpen({ labels }: { labels: VpnLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.openHint}
      </Lbl>

      {/* café zone */}
      <rect x={70} y={160} width={260} height={290} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
      <Lbl x={200} y={186} size={12.5} fill="var(--ink-2)">
        {labels.cafe}
      </Lbl>
      <Device x={160} y={330} kind="laptop" label={labels.yourDevice} color={CYAN} scale={1.25} />
      {/* Wi-Fi AP + snoop — the rays paint BEFORE the router so its opaque
          chip breaks the stroke behind the pill (the dns-s4 class truth:
          a stroke must never pierce a chip body it passes — the occluder
          order IS the break); the eye stays on top of its own rays. */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.35 }}>
        {/* snoop rays toward the wire */}
        {[0, 1, 2].map((k) => (
          <line key={k} x1={176} y1={214 - k * 8} x2={360} y2={252 - k * 22} stroke={DANGER} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.65} />
        ))}
      </motion.g>
      <Device x={270} y={210} kind="router" color="var(--ink-2)" scale={0.95} />
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.35 }}>
        <SnoopEye x={150} y={222} label={labels.snoop} />
      </motion.g>

      {/* company zone */}
      <rect x={740} y={160} width={170} height={290} rx={18} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.6} strokeDasharray="8 6" />
      <Lbl x={825} y={186} size={12.5} fill="var(--ink-2)">
        {labels.company}
      </Lbl>
      <Device x={825} y={320} kind="server" label={labels.internalServer} color={GREEN} scale={1.3} />

      {/* the public wire + exposed packet */}
      <Wire d="M 220 320 C 380 320 600 320 766 320" color={DANGER} width={2} flow flowSpeed={3.4} glowClass="dw-glow-accent" />
      <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, ...EASE }}>
        <rect x={350} y={230} width={262} height={44} rx={10} fill="var(--card)" stroke={DANGER} strokeWidth={1.8} />
        <Lbl x={481} y={252} size={12} weight={700} anchor="middle" fill={DANGER}>
          {labels.exposedPacket}
        
            </Lbl>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0, duration: 0.35 }}>
        <Lbl x={481} y={298} size={11.5} fill={DANGER}>
          {labels.seesEverything}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 2: sealing and wrapping ---------- */

function StepSeal({ labels }: { labels: VpnLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.sealHint}
      </Lbl>

      {/* the outer packet */}
      <motion.g initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, ...EASE }} style={{ transformOrigin: "480px 300px" }}>
        <rect x={290} y={170} width={380} height={260} rx={16} fill="var(--card)" stroke={VIOLET} strokeWidth={2.4} />
        <Lbl x={480} y={200} size={13.5} weight={700} fill={VIOLET}>
          {labels.outerPacket}
        </Lbl>
        <rect x={330} y={218} width={300} height={34} rx={9} fill="var(--panel)" />
        <Lbl x={480} y={235} size={12.5} weight={700} anchor="middle" fill={VIOLET}>
          {labels.outerDst}
        
            </Lbl>
        <Lbl x={480} y={270} size={12} weight={700} anchor="middle" fill={VIOLET}>
          {labels.outerSrc}
        </Lbl>
      </motion.g>

      {/* the inner packet asleep inside */}
      <motion.g initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, ...EASE }}>
        <rect x={340} y={286} width={280} height={110} rx={12} fill={`color-mix(in srgb, ${CYAN} 10%, var(--card))`} stroke={CYAN} strokeWidth={2} />
        <Lbl x={480} y={314} size={12.5} weight={700} fill={CYAN}>
          {labels.innerPacket}
        </Lbl>
        <rect x={362} y={330} width={236} height={32} rx={8} fill="var(--panel)" />
        <Lbl x={480} y={346} size={11.5} weight={700} anchor="middle" fill={CYAN}>
          {labels.innerDst}
        
            </Lbl>
      </motion.g>

      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.4 }}>
        <Lbl x={480} y={452} size={13} fill="var(--ink-2)">
          {labels.nested}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 3: crossing the tunnel ---------- */

function StepTunnel({ labels }: { labels: VpnLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.tunnelHint}
      </Lbl>

      <Device x={130} y={300} kind="laptop" label={labels.yourDevice} color={CYAN} scale={1.2} />
      <Device x={830} y={300} kind="router" label={labels.gateway} color={GREEN} scale={1.25} />

      {/* the encrypted tunnel band — continuous, no gap */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.4 }}>
        <rect x={240} y={258} width={480} height={84} rx={20} fill="var(--card)" stroke={VIOLET} strokeWidth={2.4} />
        {/* encryption stripes: continuous across the whole band */}
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.rect
            key={i}
            x={256 + i * 19.6}
            y={270}
            width={13}
            height={60}
            rx={4}
            fill={VIOLET}
            opacity={0.3}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 0.5 + i * 0.02, duration: 0.15 }}
          />
        ))}
        <Chip x={480} y={228} label={labels.tunnelLabel} color={VIOLET} fontSize={12} h={27} w={180} />
        {/* the wrapped packet riding inside */}
        <motion.g initial={{ opacity: 0, x: -140 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9, duration: 1.4, ease: "linear" }}>
          <WrappedPacket x={410} y={300} />
        </motion.g>
      </motion.g>

      {/* the snoop under the tunnel sees nothing */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.35 }}>
        <SnoopEye x={420} y={410} label={labels.snoopSees} />
        {[0, 1].map((k) => (
          <line key={k} x1={444} y1={402 - k * 8} x2={500} y2={360 - k * 14} stroke={DANGER} strokeWidth={1.3} strokeDasharray="4 5" opacity={0.6} />
        ))}
        <Lbl x={560} y={410} size={11.5} fill="var(--ink-2)">
          {labels.encryptedBand} · {labels.noGap}
        </Lbl>
        <Lbl x={480} y={474} size={12} weight={700} fill="var(--ink-2)">
          {labels.snoopHdr}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 4: unwrapping at the gateway ---------- */

function StepUnwrap({ labels }: { labels: VpnLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.unwrapHint}
      </Lbl>

      {/* company boundary */}
      <line x1={560} y1={140} x2={560} y2={480} stroke="var(--ink-3)" strokeWidth={1.6} strokeDasharray="8 7" />
      <Lbl x={700} y={158} size={12} fill="var(--ink-2)">
        {labels.company}
      </Lbl>

      <Device x={150} y={300} kind="laptop" color={CYAN} scale={1.15} />
      <Device x={620} y={300} kind="router" label={labels.gateway} color={GREEN} scale={1.3} />
      <Device x={840} y={300} kind="server" label={labels.internalServer} color={GREEN} scale={1.15} />

      {/* wrapped packet arrives */}
      <motion.g initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, ...EASE }}>
        <Wire d="M 196 300 L 548 300" color={VIOLET} width={2.2} flow flowSpeed={3.2} glowClass="dw-glow-violet" />
        <WrappedPacket x={360} y={300} />
      </motion.g>

      {/* the unwrap moment */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.35 }}>
        <rect x={560} y={200} width={240} height={54} rx={12} fill="var(--card)" stroke={GREEN} strokeWidth={1.8} />
        <Check x={588} y={227} size={17} color={GREEN} />
        <Lbl x={690} y={227} size={12.5} weight={700} anchor="middle" fill={GREEN}>
          {labels.wrapperRemoved}
        
            </Lbl>
      </motion.g>

      {/* original forwarded inside */}
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.15, ...EASE }}>
        <Wire d="M 662 300 L 786 300" color={CYAN} width={2.2} flow flowSpeed={2.6} glowClass="dw-glow-networking" />
        <Chip x={724} y={260} label="10.0.1.20" color={CYAN} fontSize={11.5} h={24} w={110} />
        <Lbl x={724} y={390} size={12} fill="var(--ink-2)">
          {labels.originalForwarded}
        </Lbl>
      </motion.g>

      {/* reply returns wrapped */}
      <motion.g initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.55, ...EASE }}>
        <Wire d="M 786 420 C 700 420 300 420 196 396" color={VIOLET} width={2} dash="6 6" />
        <WrappedPacket x={480} y={420} />
        <Chip x={330} y={456} label={labels.replyReturns} color={VIOLET} fontSize={11.5} h={25} w={160} />
      </motion.g>
    </motion.g>
  );
}

/* ---------- Step 5: tunnels for every need ---------- */

function StepMap({ labels }: { labels: VpnLabels }) {
  return (
    <motion.g initial={INTRO} animate={VISIBLE} transition={EASE}>
      <Lbl x={480} y={100} size={14} fill="var(--ink-2)">
        {labels.mapHint}
      </Lbl>

      {/* company network */}
      <rect x={700} y={140} width={200} height={320} rx={18} fill="var(--card)" stroke={ACC} strokeWidth={2} />
      <Lbl x={800} y={168} size={12.5} fill="var(--ink-2)">
        {labels.company}
      </Lbl>
      <Device x={790} y={230} kind="server" color={GREEN} scale={1} />
      <Device x={790} y={380} kind="db" color={GREEN} scale={0.95} />

      {/* Remote Access tunnel (top) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>
        <rect x={250} y={152} width={430} height={44} rx={22} fill="var(--card)" stroke={VIOLET} strokeWidth={2} strokeDasharray="8 6" />
        <Chip x={465} y={174} label={labels.remoteAccess} color={VIOLET} fontSize={11.5} h={25} w={170} />
        <Device x={170} y={174} kind="laptop" label={labels.travelingEmployee} color={CYAN} scale={1.1} />
        <Wire d="M 686 174 L 700 200" color={VIOLET} width={1.6} />
      </motion.g>

      {/* Site-to-Site tunnel (bottom) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.4 }}>
        <rect x={250} y={404} width={430} height={44} rx={22} fill="var(--card)" stroke={AMBER} strokeWidth={2} strokeDasharray="8 6" />
        <Chip x={465} y={426} label={labels.siteToSite} color={AMBER} fontSize={11.5} h={25} w={160} />
        {/* the branch office */}
        <rect x={60} y={380} width={170} height={96} rx={14} fill="var(--card)" stroke="var(--hairline)" strokeWidth={1.5} strokeDasharray="7 5" />
        <Lbl x={145} y={402} size={11} fill="var(--ink-2)">
          {labels.branchOffice}
        </Lbl>
        <Device x={110} y={440} kind="pc" color={CYAN} scale={0.8} />
        <Device x={180} y={440} kind="laptop" color={CYAN} scale={0.8} />
        <Wire d="M 234 426 L 250 426" color={AMBER} width={1.6} />
        <Wire d="M 686 426 L 700 400" color={AMBER} width={1.6} />
      </motion.g>

      {/* the shared ground */}
      <motion.g data-motion-map="ground-caption:shared-ground" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.4 }}>
        <Lbl x={480} y={296} size={12.5} fill="var(--ink-2)">
          {labels.sameNetwork}
        </Lbl>
      </motion.g>
    </motion.g>
  );
}
