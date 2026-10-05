/*
 * Offscreen-suspension engine (src/lib/ambient-visibility.ts) — DOM-free
 * unit tests of the subscribe/suspend state machine, following the
 * stores-platform pattern (plain bun, no DOM, shared assert.mjs).
 *
 * The module is import-safe headless by construction: every window/document
 * touch is guarded, the IntersectionObserver singleton is created lazily per
 * register, and the settings store degrades to in-memory without
 * localStorage. That lets the WHOLE decision surface be pinned here with a
 * fake observer + fake svg records — no Playwright needed (no browser-only
 * behavior is asserted; the real-viewport wiring is engine law, exercised by
 * the existing motion gates, which this module treats as always-visible when
 * IO is absent).
 *
 * Pinned laws:
 *  - decideAmbientSuspension: suspend = offscreen OR tab hidden; pause =
 *    suspend OR global pause OR reduced motion; the attr latch marks ONLY
 *    visibility suspension (a loop paused merely by the global hold stays
 *    unmarked so the normal release path keeps owning it).
 *  - register: observes the svg, starts from holds truth, defaults to
 *    VISIBLE when IntersectionObserver is undefined (test-env/gate law).
 *  - IO ratio 0 (even with isIntersecting true — zero-area edge) suspends:
 *    pauseAnimations + data-ambient-suspended; ratio > 0 resumes: attr
 *    cleared + unpauseAnimations (holds permitting).
 *  - settings-store changes re-assert every subscribed clock: engage pauses
 *    (visible loop stays unmarked), release resumes visible loops only.
 *  - release: unobserves, clears the latch, and later IO/store events can
 *    no longer touch the element.
 *
 * ORDER MATTERS: the no-IO section runs FIRST (before the observer
 * singleton exists); the fake-IO sections follow.
 * Run: bun tests/ci/ambient-visibility.test.mjs
 */
import { ok, strictEq, failures } from "./assert.mjs";
import {
  SUSPENDED_ATTR,
  decideAmbientSuspension,
  registerAmbientSvg,
  releaseAmbientSvg,
} from "../../src/lib/ambient-visibility.ts";
import { useSettingsStore } from "../../src/stores/platform.ts";

/* fake svg clock record — duck-types the SVGSVGElement surface the module uses */
function fakeSvg() {
  const attrs = new Map();
  return {
    attrs,
    pauses: 0,
    unpauses: 0,
    setAttribute(k, v) {
      attrs.set(k, v);
    },
    removeAttribute(k) {
      attrs.delete(k);
    },
    hasAttribute(k) {
      return attrs.has(k);
    },
    pauseAnimations() {
      this.pauses++;
    },
    unpauseAnimations() {
      this.unpauses++;
    },
  };
}

function suspended(svg) {
  return svg.hasAttribute(SUSPENDED_ATTR);
}

function setPaused(v) {
  useSettingsStore.setState({ paused: v });
}

/* ---------- A — pure decision state machine ---------- */
{
  strictEq("visible + live tab + no holds → running", JSON.stringify(decideAmbientSuspension({ visible: true, documentHidden: false, paused: false, reduced: false })), JSON.stringify({ suspend: false, pause: false }));
  strictEq("offscreen → latched + paused", JSON.stringify(decideAmbientSuspension({ visible: false, documentHidden: false, paused: false, reduced: false })), JSON.stringify({ suspend: true, pause: true }));
  strictEq("hidden tab → latched + paused even onscreen", JSON.stringify(decideAmbientSuspension({ visible: true, documentHidden: true, paused: false, reduced: false })), JSON.stringify({ suspend: true, pause: true }));
  strictEq("global pause → paused but NOT latched", JSON.stringify(decideAmbientSuspension({ visible: true, documentHidden: false, paused: true, reduced: false })), JSON.stringify({ suspend: false, pause: true }));
  strictEq("reduced motion → paused but NOT latched", JSON.stringify(decideAmbientSuspension({ visible: true, documentHidden: false, paused: false, reduced: true })), JSON.stringify({ suspend: false, pause: true }));
  strictEq("offscreen under global pause → still just latched", JSON.stringify(decideAmbientSuspension({ visible: false, documentHidden: false, paused: true, reduced: false })), JSON.stringify({ suspend: true, pause: true }));
}

/* ---------- B — no IntersectionObserver: default VISIBLE (gate/test-env law) ---------- */
{
  const hadIO = "IntersectionObserver" in globalThis;
  delete globalThis.IntersectionObserver;
  const svg = fakeSvg();
  const entry = registerAmbientSvg(svg);
  strictEq("no-IO register starts unpaused (visible default)", svg.unpauses, 1);
  ok("no-IO register never latches", !suspended(svg));
  setPaused(true);
  strictEq("no-IO store pause still freezes the clock", svg.pauses, 1);
  ok("global pause alone does NOT latch the attr", !suspended(svg));
  setPaused(false);
  strictEq("no-IO store release resumes", svg.unpauses, 2);
  releaseAmbientSvg(entry);
  setPaused(true);
  strictEq("released svg is untouched by later store events", svg.pauses, 1);
  setPaused(false);
  if (hadIO) delete globalThis.IntersectionObserver; // fake sections install their own below
}

/* ---------- C — fake IntersectionObserver: the real subscribe/suspend flow ---------- */
{
  const observed = [];
  const instances = [];
  class FakeIO {
    constructor(cb) {
      this.cb = cb;
      instances.push(this);
    }
    observe(el) {
      observed.push(el);
    }
    unobserve(el) {
      const i = observed.indexOf(el);
      if (i >= 0) observed.splice(i, 1);
    }
    fire(el, isIntersecting, ratio) {
      this.cb([{ target: el, isIntersecting, intersectionRatio: ratio }]);
    }
  }
  globalThis.IntersectionObserver = FakeIO;

  const svgA = fakeSvg();
  const svgB = fakeSvg();
  const entryA = registerAmbientSvg(svgA);
  const entryB = registerAmbientSvg(svgB);
  strictEq("observer is a module-level singleton", instances.length, 1);
  strictEq("both loops observed by the one observer", observed.length, 2);
  strictEq("fresh loop starts running (visible viewport, no holds)", svgA.unpauses, 1);

  const io = instances[0];
  io.fire(svgA, false, 0);
  ok("IO ratio 0 → clock paused", svgA.pauses === 1);
  ok("IO ratio 0 → attr latch set", suspended(svgA));
  io.fire(svgA, true, 0.5);
  ok("IO ratio > 0 → clock resumed", svgA.unpauses === 2);
  ok("IO resume clears the latch", !suspended(svgA));

  /* svgB leaves the viewport BEFORE any store activity */
  io.fire(svgB, false, 0);
  ok("svgB offscreen → paused + latched", svgB.pauses === 1 && suspended(svgB));

  setPaused(true);
  strictEq("global hold re-asserts the visible loop's clock", svgA.pauses, 2);
  ok("hold-paused visible loop stays unmarked", !suspended(svgA));
  ok("...while the offscreen loop merely stays stopped", svgB.pauses === 2 && suspended(svgB));
  setPaused(false);
  strictEq("hold release resumes the visible loop", svgA.unpauses, 3);
  ok("...and leaves it unmarked", !suspended(svgA));
  /* the resurrection guard: the latch is why applySmilPause and
     Amb's unpause path skip svgB — its clock never restarts */
  ok("global-pause release never resurrects the offscreen loop", svgB.unpauses === 1 && svgB.pauses === 3 && suspended(svgB));

  io.fire(svgA, true, 0); /* zero-area edge: intersecting but ratio 0 */
  ok("zero-area intersection counts as left-viewport", suspended(svgA) && svgA.pauses === 3);

  releaseAmbientSvg(entryA);
  strictEq("release unobserves the element", observed.includes(svgA), false);
  ok("release clears the latch", !suspended(svgA));
  io.fire(svgA, true, 1); /* late event for a released element */
  ok("released svg ignores IO events", svgA.pauses === 3 && svgA.unpauses === 3);
  releaseAmbientSvg(entryB);
  strictEq("observer empty after all releases", observed.length, 0);
  setPaused(false);
}

process.exit(failures() === 0 ? 0 : 1);
