"use client";

/* split from rb-slam-loop.tsx (file-size ratchet) — verbatim move,
   no behavior change: the loop's palette consts + the SMIL primitives
   (the ONE windowed fade, the ONE snap tween). The rover drawing moved
   to rb-kit/loop-rovers.tsx (LoopRover) per LAW §8 / ORDERS 02:20 —
   rb-slam-loop.tsx renders the kit's LoopRover with this file's
   palette consts; nothing else changed. */

import { DUR, SNAP_KT } from "./rb-slam-loop-samples";

export const ACC = "var(--mod-robotics)";
export const AMBER = "var(--net-amber)";
export const GREEN = "var(--net-green)";
export const VIOLET = "var(--net-violet)";
export const INK = "var(--ink)";
export const INK3 = "var(--ink-3)";
/* one caption colour per beat: mapping · drift · closure · reset */
export const CAPTION_COLORS = [ACC, AMBER, GREEN, "var(--ink-2)"];

/* the ONE opacity gate: a windowed fade the samples module
   precomputed (6 keys, rests at 0 on both wrap ends) */
export function Fade({ win }: { win: { values: string; keyTimes: string } }) {
  return (
    <animate
      attributeName="opacity"
      values={win.values}
      keyTimes={win.keyTimes}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

/* the ONE clock's snap tween: a precomputed 13-value string on
   the 13 SNAP keyTimes (hold drifted · 11 eased keyframes ·
   hold relaxed) — SMIL just plays the strings */
export function SnapTween({ attr, values }: { attr: string; values: string }) {
  return (
    <animate
      attributeName={attr}
      values={values}
      keyTimes={SNAP_KT}
      dur={`${DUR}s`}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

