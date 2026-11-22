"use client";

/* ============================================================
   Step-crossfade guard — FINISH-LINE §2 box 2 (w6), DIRECTOR.md §7 T2.
   «Changing a step never jump-cuts.»

   ONE shared mechanism at the stage boundary, for every guided scene
   (morph-adopting scenes included — their §7 T1 tween keeps running
   underneath and starts from the same settled pose the clone shows, so
   the reveal is seamless):

   On a step change, BEFORE the new step's first paint, the PREVIOUS
   commit's stage content is cloned into an absolutely-positioned ghost
   layer that fades out over the 200 ms leave budget (T2), while the
   live layer fades the entering step in over 250 ms.

   The clone is the REAL settled DOM — never a React re-render of the
   old step. That is the whole point: re-rendering the old step's
   components replays their framer `initial` opacity-0 intros, which
   made the §7 leave layer render EMPTY (the rb-kinematics defect: the
   morph clock ran — fiber-verified u 0.06→0.89 — but the leaving
   content was never visible, so the old step vanished in one frame;
   docs/evidence/D/FL2/recon.json + lawtest-red.txt).

   Snapshot freshness: the scene's DOM mutates IN PLACE across commits
   (same svg node), so the ghost's source must be re-cloned, not just
   referenced. The stash refreshes on every overlay commit, throttled
   to 120 ms — and IMMEDIATELY whenever the stage's own height changes
   (the SSR-safe narrow flip renders the desktop composition first and
   matchMedia swaps to the phone composition ~50 ms later; a stale
   mount-time clone ghosted a 191 px desktop stage over a 593 px phone
   stage — the empty-looking first paint the recon caught). A settle
   clone 650 ms after every step change pins the ghost to the SETTLED
   state, so the next transition never ghosts a mid-intro frame.

   Determinism: a fresh mount (deep link, screenshot, gate) has NO
   transition — the first render only starts snapshotting. Under
   html[data-paused] and prefers-reduced-motion both fades complete
   instantly (the D21 arrival-exception pattern) — motion stops,
   navigation survives. The ghost is aria-hidden and pointer-events-
   none, and React never manages its children.
   ============================================================ */

import { useLayoutEffect, useRef } from "react";

export const STEP_LEAVE_MS = 200;
export const STEP_ENTER_MS = 250;
const STASH_REFRESH_MS = 1000;
const SETTLE_CLONE_MS = 650;

export function StepCrossfade({ stepKey, children }: { stepKey: string | number; children: React.ReactNode }) {
  const host = useRef<HTMLDivElement | null>(null);
  const ghost = useRef<HTMLDivElement | null>(null);
  /* the previous commit's settled content, cloned while it was live */
  const stash = useRef<Node[] | null>(null);
  const prevKey = useRef<string | number | null>(null);
  const lastClone = useRef<{ at: number; h: number }>({ at: 0, h: -1 });
  const epoch = useRef(0);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /* D19 (d19fix): the deep clone of the live stage is the single biggest
     piece of this guard — done inside the commit's layout effect it adds
     to the step-change task. The clone is only ever READ at the NEXT
     step change (>= 650 ms later in practice), so it is requested here and
     taken in its own task right after the commit instead. `pending` marks
     the window in which the stash is older than the displayed DOM. */
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* clone the CURRENT children — a snapshot of the live DOM */
  const snapshot = () => {
    const el = host.current;
    if (!el || el.childNodes.length === 0) return;
    stash.current = Array.from(el.childNodes).map((n) => n.cloneNode(true));
    lastClone.current = { at: performance.now(), h: el.offsetHeight };
  };
  const requestSnapshot = () => {
    if (pending.current !== null) return;
    pending.current = setTimeout(() => {
      pending.current = null;
      snapshot();
    }, 0);
  };

  useLayoutEffect(() => {
    /* the settled state, 650 ms into a step (after intros) */
    const scheduleSettleClone = () => {
      const my = ++epoch.current;
      setTimeout(() => {
        if (epoch.current === my) snapshot();
      }, SETTLE_CLONE_MS);
    };

    const el = host.current;
    const gh = ghost.current;
    if (!el || !gh) return;

    /* first mount (or same key): no transition — T6/determinism */
    if (prevKey.current === null || prevKey.current === stepKey) {
      prevKey.current = stepKey;
      requestSnapshot();
      scheduleSettleClone();
      return;
    }
    prevKey.current = stepKey;
    epoch.current++;

    /* a stash older than the displayed DOM would ghost the wrong step —
       then there is nothing true to fade out (never a stale ghost) */
    const leaving = pending.current !== null ? null : stash.current;
    requestSnapshot(); /* the new step's committed content, next task */
    scheduleSettleClone();
    if (!leaving || leaving.length === 0) return;

    /* T2 leave: the settled old content fades out over 200 ms */
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    if (enterTimer.current) clearTimeout(enterTimer.current);
    gh.classList.remove("dw-step-leave");
    gh.replaceChildren(...leaving);
    void gh.offsetWidth; /* restart the animation from opacity 1 */
    gh.classList.add("dw-step-leave");
    leaveTimer.current = setTimeout(() => {
      gh.classList.remove("dw-step-leave");
      gh.replaceChildren();
    }, STEP_LEAVE_MS);

    /* enter: the new step fades in over 250 ms (T2's fade-in half) */
    el.classList.remove("dw-step-enter");
    void el.offsetWidth;
    el.classList.add("dw-step-enter");
    enterTimer.current = setTimeout(() => el.classList.remove("dw-step-enter"), STEP_ENTER_MS + 60);
  }, [stepKey]);

  /* snapshot refresher on every overlay commit: the scene svg mutates
     in place, so a reference would go stale-mutated; cloning on every
     commit is throttled (120 ms) and immediate on a height change */
  useLayoutEffect(() => {
    const el = host.current;
    if (!el || el.childNodes.length === 0) return;
    const h = el.offsetHeight;
    const fresh = performance.now() - lastClone.current.at >= STASH_REFRESH_MS;
    if (h !== lastClone.current.h || fresh) requestSnapshot();
  });

  useLayoutEffect(
    () => () => {
      epoch.current++;
      if (pending.current) clearTimeout(pending.current);
      if (leaveTimer.current) clearTimeout(leaveTimer.current);
      if (enterTimer.current) clearTimeout(enterTimer.current);
    },
    [],
  );

  return (
    <div className="relative h-full w-full">
      <div ref={host} className="dw-stage-step h-full w-full">
        {children}
      </div>
      <div ref={ghost} aria-hidden="true" className="dw-step-ghost pointer-events-none absolute inset-0 z-10" />
    </div>
  );
}
