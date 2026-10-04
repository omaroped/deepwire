"use client";

/* Drones kit — interactive SVG widgets: the mode pill and the
   keyboard-safe slider rail.
   Split from kit.tsx (Q8.2); the kit's design laws live in kit.tsx. */

import { Lbl, SCENE_W, modTextSafe } from "../shared";
import { DR_ACCENT } from "./kit-tokens";

/* ------------------------------------------------------------
   ModeButton — interactive SVG pill (guided step 5 pattern)
   Same a11y contract as BitCell: role=button + keyboard.
   ------------------------------------------------------------ */

export function ModeButton({
  x,
  y,
  label,
  active,
  onSelect,
  color = DR_ACCENT,
  w = 120,
  h = 34,
  index,
}: {
  x: number;
  y: number;
  label: string;
  active: boolean;
  onSelect?: () => void;
  color?: string;
  w?: number;
  h?: number;
  index: number;
}) {
  return (
    <g
      style={{ cursor: onSelect ? "pointer" : "default" }}
      onClick={onSelect}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      aria-label={onSelect ? `mode ${index}: ${label}` : undefined}
      aria-pressed={onSelect ? active : undefined}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={active ? color : "var(--card)"} stroke={color} strokeWidth={1.8} className={active ? "dw-elev" : undefined} />
      <Lbl x={x + w / 2} y={y + h / 2 + 0.5} size={14} weight={700} fill={active ? "var(--card)" : modTextSafe(color)}>
        {label}
      </Lbl>
    </g>
  );
}
/* ------------------------------------------------------------
   SliderRail — interactive horizontal slider (SVG, keyboard-safe)
   Used by the PWM duty and flight-time calculator sandboxes.
   ------------------------------------------------------------ */

export function SliderRail({
  x,
  y,
  w = 260,
  value,
  min,
  max,
  step,
  onInput,
  color = DR_ACCENT,
  ariaLabel,
}: {
  x: number;
  y: number;
  w?: number;
  value: number;
  min: number;
  max: number;
  step: number;
  onInput: (v: number) => void;
  color?: string;
  ariaLabel: string;
}) {
  const clamp = (v: number) => Math.max(min, Math.min(max, v));
  const t = (clamp(value) - min) / (max - min);
  const px = x + t * w;
  const bump = (delta: number) => {
    const next = clamp(Math.round((value + delta) / step) * step);
    onInput(Number(next.toFixed(2)));
  };
  return (
    <g
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuenow={Number(clamp(value).toFixed(2))}
      aria-valuemin={min}
      aria-valuemax={max}
      style={{ cursor: "ew-resize", outline: "none" }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          bump(step);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          bump(-step);
        } else if (e.key === "PageUp") {
          e.preventDefault();
          bump(step * 10);
        } else if (e.key === "PageDown") {
          e.preventDefault();
          bump(-step * 10);
        }
      }}
      onClick={(e) => {
        const target = e.currentTarget as SVGGElement;
        const rect = target.ownerSVGElement?.getBoundingClientRect();
        if (!rect) return;
        /* map click X into local coordinates: rail geometry is static
           and the svg spans the full stage width */
        const localX = ((e.clientX - rect.left) / rect.width) * SCENE_W;
        const frac = Math.max(0, Math.min(1, (localX - x) / w));
        const next = clamp(min + frac * (max - min));
        onInput(Number((Math.round(next / step) * step).toFixed(2)));
      }}
    >
      <rect x={x - 10} y={y - 16} width={w + 20} height={32} rx={10} fill="transparent" stroke="var(--hairline)" strokeWidth={1} opacity={0.6} />
      <line x1={x} y1={y} x2={x + w} y2={y} stroke="var(--ink-3)" strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <line x1={x} y1={y} x2={px} y2={y} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <circle cx={px} cy={y} r={10} fill="var(--card)" stroke={color} strokeWidth={2.4} className="dw-elev" />
      <circle cx={px} cy={y} r={4} fill={color} />
    </g>
  );
}
