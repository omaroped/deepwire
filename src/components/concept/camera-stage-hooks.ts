/* ============================================================
   Camera & Orbit Stage — interaction hooks
   Wheel zoom (cursor-anchored), pointer pan/orbit, two-finger
   touch pinch+pan, and the coarse-pointer / phone media queries.
   Split from camera-stage.tsx (Q8.2 / W6-P6.2); each hook wraps
   the original effect byte-verbatim — call order inside
   CameraStage is unchanged.
   ============================================================ */

import { useEffect, useState } from "react";
import type { Dispatch, RefObject, SetStateAction } from "react";
import type { MotionValue } from "framer-motion";
import {
  type CamState,
  MAX_ZOOM,
  MIN_ZOOM,
  PHONE_MQ,
  clampPan,
} from "./camera-stage-kit";

export function useWheelZoom(
  stageRef: RefObject<HTMLDivElement | null>,
  setCam: Dispatch<SetStateAction<CamState>>,
  dismissHints: () => void,
) {
  /* ---------- wheel zoom (native, non-passive) ---------- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      dismissHints();
      const rect = el.getBoundingClientRect();
      const p = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      setCam((cur) => {
        const z2 = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cur.zoom * factor));
        if (z2 === cur.zoom) return cur;
        // anchored zoom: t' = p − (p − t)·z2/z  (transform-origin: 0 0)
        const x2 = p.x - (p.x - cur.x) * (z2 / cur.zoom);
        const y2 = p.y - (p.y - cur.y) * (z2 / cur.zoom);
        return clampPan(x2, y2, z2, rect.width, rect.height);
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [dismissHints]);
}

export function usePointerPanOrbit(
  stageRef: RefObject<HTMLDivElement | null>,
  tiltRef: RefObject<boolean>,
  yaw: MotionValue<number>,
  pitch: MotionValue<number>,
  setCam: Dispatch<SetStateAction<CamState>>,
  dismissHints: () => void,
) {
  /* ---------- pointer drag: pan (or orbit w/ tilt) ---------- */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let active = false;
    let button = 0;
    let lastX = 0;
    let lastY = 0;
    let moved = false;

    const isPanGesture = (b: number) =>
      b === 0 || (b === 2 && !tiltRef.current && !lastShift);

    let lastShift = false;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch handled separately
      if (e.button !== 0 && e.button !== 2) return;
      active = true;
      moved = false;
      button = e.button;
      lastShift = e.shiftKey;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!active) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      lastX = e.clientX;
      lastY = e.clientY;
      lastShift = e.shiftKey;

      const orbiting = button === 2 && (tiltRef.current || e.shiftKey);
      if (orbiting) {
        // orbit: yaw follows x, pitch follows y (inverted)
        yaw.set(Math.max(-35, Math.min(35, yaw.get() - dx * 0.22)));
        pitch.set(Math.max(-25, Math.min(25, pitch.get() + dy * 0.22)));
        return;
      }
      const rect = el.getBoundingClientRect();
      setCam((cur) => clampPan(cur.x + dx, cur.y + dy, cur.zoom, rect.width, rect.height));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!active) return;
      active = false;
      el.style.cursor = "";
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      if (moved) dismissHints();
    };

    const onContext = (e: MouseEvent) => e.preventDefault();

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("contextmenu", onContext);
    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("contextmenu", onContext);
    };
  }, [dismissHints, yaw, pitch]);
}

export function useTouchPinchPan(
  stageRef: RefObject<HTMLDivElement | null>,
  camRef: RefObject<CamState>,
  setCam: Dispatch<SetStateAction<CamState>>,
  dismissHints: () => void,
) {
  /* ---------- touch: two-finger pinch zoom + two-finger pan ----------
     the pinch zooms anchored at the fingers' midpoint and pans with it, so
     the touch hint "drag with two fingers · pinch to zoom" is literally
     true on a phone — not a mouse instruction read on a touch device. */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let gesture: { dist: number; zoom: number; midX: number; midY: number } | null = null;

    const mid = (t: TouchList) => ({
      midX: (t[0].clientX + t[1].clientX) / 2,
      midY: (t[0].clientY + t[1].clientY) / 2,
    });

    const onStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const { midX, midY } = mid(e.touches);
        gesture = { dist: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), zoom: camRef.current.zoom, midX, midY };
      }
    };
    const onMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && gesture) {
        e.preventDefault();
        const rect = el.getBoundingClientRect();
        const d2 = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const { midX, midY } = mid(e.touches);
        const startDist = gesture.dist;
        const startZoom = gesture.zoom;
        const panDx = midX - gesture.midX;
        const panDy = midY - gesture.midY;
        gesture = { dist: d2, zoom: startZoom, midX, midY };
        setCam((cur) => {
          const z2 = Math.max(
            MIN_ZOOM,
            Math.min(MAX_ZOOM, (startZoom * d2) / startDist)
          );
          const rectZoomed = { w: rect.width, h: rect.height };
          return clampPan(
            cur.x + panDx,
            cur.y + panDy,
            z2,
            rectZoomed.w,
            rectZoomed.h
          );
        });
        dismissHints();
      }
    };
    const onEnd = () => {
      gesture = null;
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, [dismissHints]);
}

export function useCoarsePointer() {
  const [coarsePointer, setCoarsePointer] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setCoarsePointer(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return coarsePointer;
}

export function usePhoneStage() {
  /* ---------- Q4.6 — phone composition (ADR-0013 Option B) ----------
     Below 640 px the stage card is width-bound (~352 px of stage for
     a 960-unit scene → 13 px tokens paint at ~4.9 px). When the step
     has an authored focus rect, the spring camera frames the active
     region at effective scale k (honest badge in the dock row); the
     camera dock moves BELOW the stage (outside the svg) so chrome
     never covers framed content. Desktop: unchanged. */
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PHONE_MQ);
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return phone;
}
