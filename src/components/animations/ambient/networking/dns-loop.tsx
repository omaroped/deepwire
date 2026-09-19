"use client";

/* ============================================================
   M32 — dns ambient loop (480×270, pure SMIL, 12s)
   Named elements: the resolver walking up root → TLD →
   authoritative, the query packet, and the answer returning.
   ============================================================ */

import React from "react";
import { Amb, ALbl, Wire2, PhaseDot, Timed, AChip } from "../shared";
import type { AmbientSceneProps } from "../../registry";

const DUR = 12;

function DnsLoopBase({ title, root, tld, auth }: { title: string; root: string; tld: string; auth: string }) {
  /* ladder geometry */
  const xRoot = 120;
  const xTld = 240;
  const xAuth = 360;
  const yTop = 80;
  const yBot = 210;
  const upPath = `M ${xRoot} ${yBot} L ${xRoot} ${yTop} L ${xTld} ${yTop} L ${xTld} ${yBot} L ${xAuth} ${yBot} L ${xAuth} ${yTop}`;
  const downPath = `M ${xAuth} ${yTop} L ${xAuth} ${yTop}`;

  return (
    <Amb title={title}>
      {/* ladder rails */}
      <Wire2 d={`M ${xRoot} ${yBot} L ${xRoot} ${yTop}`} color="var(--net-amber)" dur={DUR} width={1.4} />
      <Wire2 d={`M ${xTld} ${yBot} L ${xTld} ${yTop}`} color="var(--net-violet)" dur={DUR} width={1.4} />
      <Wire2 d={`M ${xAuth} ${yBot} L ${xAuth} ${yTop}`} color="var(--net-green)" dur={DUR} width={1.4} />
      {/* server labels */}
      <ALbl x={xRoot} y={yBot + 24} size={13} fill="var(--net-amber)">
        {root}
      </ALbl>
      <ALbl x={xTld} y={yBot + 24} size={13} fill="var(--net-violet)">
        {tld}
      </ALbl>
      <ALbl x={xAuth} y={yBot + 24} size={13} fill="var(--net-green)">
        {auth}
      </ALbl>
      {/* server nodes */}
      <circle cx={xRoot} cy={yTop} r={5} fill="var(--net-amber)" />
      <circle cx={xTld} cy={yTop} r={5} fill="var(--net-violet)" />
      <circle cx={xAuth} cy={yTop} r={5} fill="var(--net-green)" />
      <circle cx={xRoot} cy={yBot} r={4} fill="var(--net-amber)" opacity={0.7} />
      <circle cx={xTld} cy={yBot} r={4} fill="var(--net-violet)" opacity={0.7} />
      <circle cx={xAuth} cy={yBot} r={4} fill="var(--net-green)" opacity={0.7} />

      {/* the query packet climbing root → TLD → auth */}
      <PhaseDot path={upPath} start={0.05} travel={0.5} dur={DUR} color="var(--net-cyan)" r={4.5} />

      {/* the answer chip appearing when the packet reaches the top */}
      <Timed start={0.58} end={0.95} dur={DUR}>
        <AChip x={240} y={40} label="93.184.216.34" color="var(--net-green)" fontSize={14} />
        <line x1={300} y1={52} x2={xAuth - 10} y2={yTop - 8} stroke="var(--net-green)" strokeWidth={1.2} strokeDasharray="3 4" />
      </Timed>

      {/* the answer dot descending in one quick phase */}
      <PhaseDot
        path={`M ${xAuth} ${yTop} L ${xAuth} ${yBot + 40} L ${xRoot - 40} ${yBot + 40}`}
        start={0.62}
        travel={0.28}
        dur={DUR}
        color="var(--net-green)"
        r={4.5}
      />
    </Amb>
  );
}

export function DnsLoop(_: AmbientSceneProps) {
  return <DnsLoopBase title="سلسلة استعلام DNS تصعد إلى الخادم المرجعي وتعود بالإجابة" root="الجذر" tld=".com" auth="المرجعي" />;
}

export const DNS_LOOP_LABELS = {
  ar: "حزمة الاستعلام تصعد الخادم الجذري فخادم .com فالخادم المرجعي، ثم تعود الإجابة خضراء",
  en: "The query packet climbs root, TLD and authoritative servers; the green answer returns",
};
