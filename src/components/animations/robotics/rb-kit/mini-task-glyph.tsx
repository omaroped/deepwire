"use client";

/* rb-kit/mini-task-glyph.tsx — MOVED here from rb-frames-kit.tsx (LAW §8:
 * the rb-kit is the only robot drawing code). Verbatim JSX; the arm and
 * rover legend icons are robot drawing, so the kit owns them. The eye
 * icon rides along (same legend, same call sites). */

export function MiniTaskGlyph({ kind, x, y, color }: { kind: "arm" | "rover" | "eye"; x: number; y: number; color: string }) {
  if (kind === "arm") {
    return (
      <g stroke={color} strokeWidth={2.2} fill="none" strokeLinecap="round">
        <line x1={x - 16} y1={y + 12} x2={x - 2} y2={y - 6} />
        <line x1={x - 2} y1={y - 6} x2={x + 14} y2={y + 2} />
        <circle cx={x - 16} cy={y + 12} r={4} fill="var(--card)" />
        <circle cx={x - 2} cy={y - 6} r={3.4} fill="var(--card)" />
        <circle cx={x + 14} cy={y + 2} r={2.4} fill={color} stroke="none" />
      </g>
    );
  }
  if (kind === "rover") {
    return (
      <g transform={`translate(${x} ${y})`}>
        <rect x={-19} y={-9} width={38} height={18} rx={6} fill="var(--card)" stroke={color} strokeWidth={2} />
        <circle cx={-10} cy={10} r={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
        <circle cx={10} cy={10} r={5} fill="var(--panel)" stroke="var(--ink-3)" strokeWidth={1.5} />
      </g>
    );
  }
  return (
    <g>
      <path
        d={`M ${x - 17} ${y} A 17 10 0 0 1 ${x + 17} ${y} A 17 10 0 0 1 ${x - 17} ${y} Z`}
        fill="var(--card)"
        stroke={color}
        strokeWidth={2}
      />
      <circle cx={x} cy={y} r={4} fill={color} />
    </g>
  );
}
