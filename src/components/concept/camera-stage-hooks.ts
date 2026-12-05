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
import { dockRowPush } from "./camera-fab-band";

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

/* Omar 2026-12-05 (phone test): "when I move my hand over, I drag the
   slide; it should only move when I pull to the side, and the hand
   should go to the next slide". One finger on an UN-zoomed stage never
   moves the camera any more: a deliberate horizontal flick turns the
   step instead, and vertical drags / small wobbles leave the slide
   still. Pure rule, law-pinned (tests/ci/stage-swipe.test.mjs). */
export const SWIPE_MIN_PX = 48;
export const SWIPE_AXIS_RATIO = 1.5;
export const SWIPE_MAX_MS = 900;
export type SwipeDir = "next" | "prev";

export function swipeIntent(dx: number, dy: number, ms: number, rtl: boolean): SwipeDir | null {
  if (ms > SWIPE_MAX_MS) return null;
  if (Math.abs(dx) < SWIPE_MIN_PX) return null;
  if (Math.abs(dx) < SWIPE_AXIS_RATIO * Math.abs(dy)) return null;
  /* LTR: the next slide waits on the RIGHT, so the finger pulls LEFT.
     RTL (AR): the deck runs right-to-left, the next slide waits on the
     LEFT, so the finger pulls RIGHT — same rule as the FL88 arrow keys. */
  const pulledLeft = dx < 0;
  return pulledLeft !== rtl ? "next" : "prev";
}

/* in-scene controls (IK handle, sliders, buttons) own their own
   gestures — a drag that starts on one is never a slide swipe */
function startsOnControl(target: EventTarget | null, stage: HTMLElement): boolean {
  let n = target instanceof Element ? target : null;
  while (n && n !== stage) {
    if (n.matches("button, a, input, select, textarea, [role='slider'], [data-dw-no-swipe]")) return true;
    const ta = (n as HTMLElement).style?.touchAction;
    if (ta === "none") return true;
    n = n.parentElement;
  }
  return false;
}

export function usePointerPanOrbit(
  stageRef: RefObject<HTMLDivElement | null>,
  tiltRef: RefObject<boolean>,
  yaw: MotionValue<number>,
  pitch: MotionValue<number>,
  setCam: Dispatch<SetStateAction<CamState>>,
  dismissHints: () => void,
  camRef?: RefObject<CamState>,
  onSwipeRef?: RefObject<((dir: SwipeDir) => void) | undefined>,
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
    /* D18-land (FINISH-LINE §5 box 3: "Drag works with a finger."):
       ONE touch finger pans the camera horizontally — but only once the
       learner has pinched IN (zoom > 1); at rest it swipes steps (see
       swipeIntent above). The stage keeps
       touch-action "pan-y", so the browser owns vertical scroll
       (pointercancel ends the gesture and the lesson scrolls) and
       hands horizontal gestures to pointer events. Two fingers are
       the pinch hook's job (useTouchPinchPan) — a second finger
       hands the gesture over and the single-finger pan stands down. */
    const touchIds = new Set<number>();

    const isPanGesture = (b: number) =>
      b === 0 || (b === 2 && !tiltRef.current && !lastShift);

    let lastShift = false;
    /* one-finger swipe bookkeeping (un-zoomed stage only) */
    let touchPan = false;
    let swipeArmed = false;
    let startX = 0;
    let startY = 0;
    let startT = 0;

    const endTouch = (e: PointerEvent) => {
      touchIds.delete(e.pointerId);
      if (active && touchIds.size === 0) {
        if (swipeArmed && e.type === "pointerup") {
          const rtl = document.documentElement.dir === "rtl";
          const dir = swipeIntent(e.clientX - startX, e.clientY - startY, performance.now() - startT, rtl);
          if (dir && onSwipeRef?.current) {
            onSwipeRef.current(dir);
            moved = true;
          }
        }
        swipeArmed = false;
        active = false;
        el.style.cursor = "";
        try {
          el.releasePointerCapture(e.pointerId);
        } catch {
          /* synthetic/test pointers have no live capture */
        }
        if (moved) dismissHints();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        touchIds.add(e.pointerId);
        if (touchIds.size > 1) {
          /* second finger → pinch gesture; stand down (the pinch hook
             owns two-finger pan+zoom) */
          active = false;
          swipeArmed = false;
          el.style.cursor = "";
          return;
        }
        active = true;
        moved = false;
        button = 0;
        lastX = e.clientX;
        lastY = e.clientY;
        startX = e.clientX;
        startY = e.clientY;
        startT = performance.now();
        touchPan = (camRef?.current?.zoom ?? 1) > 1.01 || !onSwipeRef?.current;
        swipeArmed = !touchPan && !startsOnControl(e.target, el);
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* synthetic pointers (laws) carry no live capture target */
        }
        el.style.cursor = "grabbing";
        return;
      }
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

      const isTouch = e.pointerType === "touch";
      const orbiting = !isTouch && button === 2 && (tiltRef.current || e.shiftKey);
      if (orbiting) {
        // orbit: yaw follows x, pitch follows y (inverted)
        yaw.set(Math.max(-35, Math.min(35, yaw.get() - dx * 0.22)));
        pitch.set(Math.max(-25, Math.min(25, pitch.get() + dy * 0.22)));
        return;
      }
      const rect = el.getBoundingClientRect();
      if (isTouch) {
        /* un-zoomed: the slide stays put under the finger (the swipe is
           read on pointerup) */
        if (!touchPan) return;
        /* one-finger pan is HORIZONTAL only: dy is left to the page
           scroll (touch-action pan-y); two-finger pan still moves both
           axes via useTouchPinchPan */
        setCam((cur) => clampPan(cur.x + dx, cur.y, cur.zoom, rect.width, rect.height));
        return;
      }
      setCam((cur) => clampPan(cur.x + dx, cur.y + dy, cur.zoom, rect.width, rect.height));
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        endTouch(e);
        return;
      }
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

export function useDockFabClearance(
  rowRef: RefObject<HTMLDivElement | null>,
  resetKey: string,
) {
  /* ---------- D18 — dock row clears the fixed FAB band ----------
     (ORDERS 2026-10-25 10:51 item: the empty zoom-dock arc behind
     the β/feedback FAB on coarse pointers, the docked pan hint cut
     by both FABs on fine pointers.) On phone viewports the dock
     row's first-paint position (scroll 0) must not intersect the
     fixed FAB band at the bottom of the viewport. The pure rule
     lives in camera-fab-band.ts (law-pinned); this hook measures
     the row and applies the derived margin-top. The measurement is
     scroll-independent (document coords) and idempotent (the row's
     current margin is subtracted back out), so re-measures on
     resize / font-load / concept switch converge.
     NOTE: the row mounts only once the phone MQ engages (phone
     state flips post-hydration), so this hook tracks the MQ
     itself and re-runs its effect on the flip — at mount the row
     does not exist yet and rowRef.current is null. */
  const [push, setPush] = useState(0);
  const [phoneMq, setPhoneMq] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(PHONE_MQ);
    const sync = () => setPhoneMq(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const mq = window.matchMedia(PHONE_MQ);
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!mq.matches) {
          setPush(0);
          return;
        }
        const r = el.getBoundingClientRect();
        const applied = parseFloat(getComputedStyle(el).marginTop) || 0;
        const rowTop = r.top + window.scrollY - applied;
        const rowBottom = rowTop + r.height;
        setPush(dockRowPush(rowTop, rowBottom, window.innerHeight));
      });
    };
    update();
    document.fonts?.ready?.then(update).catch(() => {});
    window.addEventListener("resize", update);
    mq.addEventListener?.("change", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
      mq.removeEventListener?.("change", update);
    };
  }, [rowRef, resetKey, phoneMq]);
  return push;
}
