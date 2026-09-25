"use client";

/* ============================================================
   Q4.2 — Slot: named safe zones for a composition.

   A SlotHost declares the zones a scene may occupy — title
   block, caption strip, toolbar zone (the camera dock's Q1.5
   physical-right home), and the free stage between them — for
   the landscape (960×540) or portrait (540×960) composition.
   Slots place content INTO a zone by name, so scenes never hard
   -code chrome-adjacent coordinates again (Q4.6 builds the phone
   composition on these names; Q4.5's debug overlay draws them).

   Zones are PHYSICAL rects (geometry never mirrors) but the
   presets keep them clear of the blueprint chrome: corner
   brackets, crosshair ticks, DWG title block (bottom-left),
   camera dock zone (bottom-right, physical — Q1.5).
   ============================================================ */

import { createContext, useContext, type ReactNode } from "react";
import type { Rect } from "./geometry";
import { DebugRectRegister, useDebugId } from "./debug";

export type SlotName = "title" | "caption" | "toolbar" | "stage" | (string & {});

const ZonesCtx = createContext<Record<string, Rect> | null>(null);

/** The zone rects of the enclosing SlotHost (null outside one). */
export function useZones(): Record<string, Rect> | null {
  return useContext(ZonesCtx);
}

export function SlotHost({
  w,
  h,
  layout = "landscape",
  overrides,
  children,
}: {
  /** composition size in stage units */
  w: number;
  h: number;
  layout?: "landscape" | "portrait";
  /** per-zone rect overrides (stage units) */
  overrides?: Partial<Record<SlotName, Rect>>;
  children: ReactNode;
}) {
  const zones: Record<string, Rect> =
    layout === "portrait"
      ? {
          // portrait 540×960: taller title block (2-line titles, Q4.6),
          // caption strip near the foot, dock clear of it
          title: { x: 48, y: 20, w: w - 96, h: 84 },
          stage: { x: 24, y: 112, w: w - 48, h: h - 112 - 120 },
          caption: { x: 40, y: h - 100, w: w - 208, h: 56 },
          toolbar: { x: w - 156, y: h - 96, w: 140, h: 48 },
        }
      : {
          // landscape 960×540: title strip under the top brackets,
          // caption band above the DWG title block line
          title: { x: 56, y: 14, w: w - 112, h: 46 },
          stage: { x: 32, y: 66, w: w - 64, h: h - 66 - 108 },
          caption: { x: 56, y: h - 92, w: w - 300, h: 52 },
          toolbar: { x: w - 224, y: h - 56, w: 204, h: 44 },
        };
  const merged = { ...zones, ...(overrides ?? {}) };
  /* Q4.5 — dev overlay (?debug=layout): every named zone (amber
   * dashed = the safe zone) + the host frame (grey dotted = the
   * composition margin). Registered through null-rendering
   * children so each zone gets its own hook site. */
  const dbgHost = useDebugId("host");
  return (
    <ZonesCtx.Provider value={merged}>
      <g data-dw-zones={layout}>
        <DebugRectRegister
          entry={{ id: dbgHost, kind: "safe", rect: { x: 0, y: 0, w, h }, label: `host ${w}×${h}` }}
          deps={[w, h, layout]}
        />
        {Object.entries(merged).map(([name, z]) => (
          <ZoneDebugRegister key={name} name={name} rect={z} />
        ))}
        {children}
      </g>
    </ZonesCtx.Provider>
  );
}

function ZoneDebugRegister({ name, rect }: { name: string; rect: Rect }) {
  const id = useDebugId(`slot:${name}`);
  return (
    <DebugRectRegister
      entry={{ id, kind: "slot", rect, label: `slot:${name}` }}
      deps={[rect.x, rect.y, rect.w, rect.h]}
    />
  );
}

/** Place content into a named zone of the enclosing SlotHost.
 * Children receive the zone rect (render prop). */
export function Slot({
  name,
  children,
}: {
  name: SlotName;
  children: (rect: Rect) => ReactNode;
}) {
  const zones = useZones();
  const rect =
    zones?.[name] ??
    ({ x: 0, y: 0, w: 0, h: 0 } as Rect);
  return <g data-dw-slot={name}>{children(rect)}</g>;
}
