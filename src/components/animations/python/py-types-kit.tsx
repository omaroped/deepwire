"use client";

/* ============================================================
   Py-types glyph kit — the shared cast for py-types-scene.tsx
   (imported by the scene only). Static glyphs live here; every
   beat's motion lives in the scene so all timelines stay in one
   readable place. Movers are origin-centered and ride parent
   motion groups; anchors are absolute.
   ============================================================ */

import { Lbl } from "../shared";

/* ---------- a value card (badge-free — badges stamp separately) ---------- */

export function TypedValue({
  x,
  y,
  value,
  color,
  w = 120,
  size = 17,
}: {
  x: number;
  y: number;
  value: string;
  color: string;
  w?: number;
  size?: number;
}) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 24} width={w} height={48} rx={10} fill="var(--card)" stroke={color} strokeWidth={2} />
      <Lbl x={x} y={y + 1} size={size} weight={700} anchor="middle" fill="var(--stage-ink)">
        {value}
      </Lbl>
    </g>
  );
}

/* ---------- type badge pill (S0 leader-linked tag · S4 corner sticker) ---------- */

export function BadgePill({ x, y, label, color, w = 54 }: { x: number; y: number; label: string; color: string; w?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - 11} width={w} height={22} rx={7} fill={color} />
      <Lbl x={x} y={y + 0.5} size={12} weight={800} anchor="middle" fill="var(--card)">
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- glowing operand dot, origin-centered (rides a mover group) ---------- */

export function GlowDot({ r = 26, label, color }: { r?: number; label: string; color: string }) {
  return (
    <g>
      <circle r={r} fill="var(--card)" stroke={color} strokeWidth={2.4} className="dw-glow-python" />
      <Lbl x={0} y={0.5} size={14.5} weight={700} anchor="middle" fill="var(--stage-ink)">
        {label}
      </Lbl>
    </g>
  );
}

/* ---------- digit-count badge (S1 readout row) ---------- */

export function CountBadge({ x, y, n, color }: { x: number; y: number; n: string; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} fill="var(--card)" stroke={color} strokeWidth={1.6} />
      <Lbl x={x} y={y + 0.5} size={12} weight={700} anchor="middle" fill={color}>
        {n}
      </Lbl>
    </g>
  );
}

/* ---------- one digit cell of the sum strip (S2) ---------- */

export function DigitCell({ x, y, ch, tail }: { x: number; y: number; ch: string; tail: boolean }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={20}
        height={24}
        rx={5}
        fill={tail ? "color-mix(in srgb, var(--danger) 9%, var(--card))" : "var(--panel)"}
        stroke={tail ? "var(--danger)" : "var(--hairline)"}
        strokeWidth={tail ? 1.2 : 1}
        opacity={tail ? 0.8 : 1}
      />
      <Lbl x={x + 10} y={y + 12.5} size={14} weight={700} anchor="middle" fill={tail ? "var(--danger)" : "var(--stage-ink)"}>
        {ch}
      </Lbl>
    </g>
  );
}

/* ---------- wax seal (S3 locked strip) ---------- */

export function SealMark({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={17} fill={color} opacity={0.9} />
      <path
        d={`M ${x} ${y - 10} L ${x + 7} ${y - 4} L ${x + 4.5} ${y + 6} L ${x - 4.5} ${y + 6} L ${x - 7} ${y - 4} Z`}
        fill="var(--card)"
        opacity={0.75}
      />
    </g>
  );
}
