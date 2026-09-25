/* ============================================================
   Q4.2 — Layout primitives barrel.

   The scene layout system: Box (measured content + padding),
   Row/Column/Grid (gap + logical alignment), Slot (named safe
   zones), Anchor (shape-edge labels with automatic side
   choice). Pure math lives in geometry.ts (unit-tested, no
   DOM); measurement rides the shared fonts-ready layer
   (measure.tsx — the Note approach, one implementation).
   ============================================================ */

export * from "./geometry";
export { useFontsTick } from "./measure";
export { Box, BoxText, useDeclareSize, useBoxContent, type BoxFrame } from "./Box";
export { Row, Column, Grid, type StackItem } from "./Stack";
export { SlotHost, Slot, useZones, type SlotName } from "./Slot";
export { Anchor } from "./Anchor";
export { Layers, type LayerEntry } from "./Layers";
export {
  LayoutDebugOverlay,
  DebugRectRegister,
  useLayoutDebugEnabled,
  useDebugRect,
  useDebugId,
  type DebugEntry,
  type DebugKind,
} from "./debug";
