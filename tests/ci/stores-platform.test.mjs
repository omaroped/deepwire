/*
 * Q8.5 unit tests — platform stores (src/stores/platform.ts), pure logic, no DOM.
 * The module is "use client" but import-safe in plain bun: every DOM touch
 * (document/window) is guarded, and the persist storage degrades to an
 * in-memory map when window.localStorage is absent — so the whole surface
 * below is testable without a DOM.
 *
 * WHAT IS TESTABLE WITHOUT A DOM (pinned here):
 *  - progress: markSeen IDEMPOTENCY — an already-seen id returns the same
 *    state reference (no listener fires, no re-render, no persist write);
 *    Q8.3's single-write-path law.
 *  - moduleProgress derived selector.
 *  - lang/theme toggles (DOM side effects are skipped in bun; the state
 *    machine is what's pinned).
 *  - settings defaults + the validSpeed/validMode guards via actions.
 *  - quiz best-score max() law.
 *  - localStorage persistence VERSIONING — testable headlessly through the
 *    documented zustand persist API (persist.setOptions + rehydrate): the
 *    theme store's v1→v2 migration ceremony (S125) and the lang store's
 *    hasHydrated flag.
 *
 * WHAT IS NOT (documented skip): the REAL window.localStorage branch inside
 * safeStorage() and the document.* side effects (dataset.theme, cookie,
 * title, URL rewrite) — a DOM is required; refactoring for injectability is
 * out of scope (Q8.5 tests only).
 *
 * ORDER MATTERS: state-machine sections run first; the rehydrate-based
 * versioning section runs LAST because rehydrate merges into live state.
 * Run: bun tests/ci/stores-platform.test.mjs
 */
import { ok, strictEq, failures } from "./assert.mjs";
import { createJSONStorage } from "zustand/middleware";
import {
  useProgressStore,
  useLangStore,
  useThemeStore,
  useSettingsStore,
  useQuizStore,
  moduleProgress,
} from "../../src/stores/platform.ts";

/* ---------- A — import-time SSR safety (bun: no window at all) ---------- */
ok("progress store imports to empty seen", Object.keys(useProgressStore.getState().seen).length === 0);
strictEq("lang store defaults to ar (source of truth)", useLangStore.getState().lang, "ar");
strictEq("hasHydrated starts false (persist rehydrate is post-mount)", useLangStore.getState().hasHydrated, false);
strictEq("theme store defaults to paper", useThemeStore.getState().theme, "paper");
strictEq("settings defaultSpeed is 1", useSettingsStore.getState().defaultSpeed, 1);
ok("quiz best starts empty", Object.keys(useQuizStore.getState().best).length === 0);

/* ---------- B — progress store: markSeen idempotency (Q8.3 law) ---------- */
{
  let notifications = 0;
  const unsub = useProgressStore.subscribe(() => notifications++);
  const s1 = useProgressStore.getState();
  s1.markSeen("dns");
  ok("first markSeen records the id", useProgressStore.getState().seen["dns"] === true);
  strictEq("first markSeen notifies exactly once", notifications, 1);

  const s2 = useProgressStore.getState();
  s2.markSeen("dns"); // already seen
  s2.markSeen("dns"); // and again
  ok(
    "idempotent: already-seen returns the SAME state reference",
    Object.is(s2, useProgressStore.getState())
  );
  strictEq(
    "idempotent: repeat markSeen fires NO listener (no re-render, no persist write)",
    notifications,
    1
  );

  s2.markSeen("ip-address");
  strictEq("a NEW id notifies again", notifications, 2);
  ok("new id does not clobber the old one", useProgressStore.getState().seen["dns"] === true && useProgressStore.getState().seen["ip-address"] === true);

  useProgressStore.getState().reset();
  ok("reset clears seen", Object.keys(useProgressStore.getState().seen).length === 0);
  strictEq("reset notifies", notifications, 3);
  unsub();
}

/* ---------- C — moduleProgress derived selector ---------- */
{
  const seen = { a: true, b: true, ghost: true };
  ok("empty ids → 0/0", moduleProgress(seen, []).seen === 0 && moduleProgress(seen, []).total === 0);
  strictEq("counts only LISTED ids (extras like ghost ignored)", moduleProgress(seen, ["a", "c"]).seen, 1);
  strictEq("total is the listed ids length, not the seen size", moduleProgress(seen, ["a", "b", "c"]).total, 3);
  ok("all listed seen → seen == total", (() => { const r = moduleProgress(seen, ["a", "b"]); return r.seen === 2 && r.total === 2; })());
  ok("nothing seen → 0/n", (() => { const r = moduleProgress({}, ["a", "b", "c"]); return r.seen === 0 && r.total === 3; })());
}

/* ---------- D — lang store toggles (DOM side effects skipped in bun) ---------- */
{
  useLangStore.getState().setLang("en");
  strictEq("setLang('en') flips the state machine", useLangStore.getState().lang, "en");
  useLangStore.getState().setLang("ar");
  strictEq("setLang('ar') returns to the source of truth", useLangStore.getState().lang, "ar");
  strictEq("toggling never touches hasHydrated (that's rehydrate's job)", useLangStore.getState().hasHydrated, false);
}

/* ---------- E — theme store toggles ---------- */
{
  useThemeStore.getState().setTheme("terminal");
  strictEq("setTheme('terminal') applies", useThemeStore.getState().theme, "terminal");
  useThemeStore.getState().toggle();
  strictEq("toggle from terminal → paper", useThemeStore.getState().theme, "paper");
  useThemeStore.getState().toggle();
  strictEq("toggle from paper → terminal (reads CURRENT state)", useThemeStore.getState().theme, "terminal");
  useThemeStore.getState().setTheme("paper");
  strictEq("setTheme back to paper for the versioning section", useThemeStore.getState().theme, "paper");
}

/* ---------- F — settings store: defaults + input guards ---------- */
{
  const s = useSettingsStore.getState();
  ok(
    "defaults: hints undismissed, speed 1, guided, unpaused, shortcuts on",
    s.cameraHintDismissed === false && s.tiltHintDismissed === false && s.defaultSpeed === 1 &&
      s.defaultMode === "guided" && s.paused === false && s.keyboardShortcuts === true
  );
  s.dismissCameraHint();
  ok("dismissCameraHint latches true", useSettingsStore.getState().cameraHintDismissed === true);
  s.dismissTiltHint();
  ok("dismissTiltHint latches true", useSettingsStore.getState().tiltHintDismissed === true);
  s.setPaused(true);
  ok("setPaused applies", useSettingsStore.getState().paused === true);
  s.setKeyboardShortcuts(false);
  ok("shortcuts can be switched OFF (WCAG 2.1.4 escape hatch)", useSettingsStore.getState().keyboardShortcuts === false);
  s.setKeyboardShortcuts(true);
  ok("shortcuts can come back ON", useSettingsStore.getState().keyboardShortcuts === true);

  /* speed guard: 0.5–2 accepted, anything else degrades to 1 */
  const setSpeed = (v) => { useSettingsStore.getState().setDefaultSpeed(v); return useSettingsStore.getState().defaultSpeed; };
  strictEq("speed 1.5 accepted", setSpeed(1.5), 1.5);
  strictEq("speed boundary 0.5 accepted", setSpeed(0.5), 0.5);
  strictEq("speed boundary 2 accepted", setSpeed(2), 2);
  strictEq("speed 0.49 → 1 (below range)", setSpeed(0.49), 1);
  strictEq("speed 2.01 → 1 (above range)", setSpeed(2.01), 1);
  strictEq("speed NaN → 1", setSpeed(NaN), 1);
  strictEq("speed Infinity → 1", setSpeed(Infinity), 1);
  strictEq("speed non-number → 1", setSpeed("fast"), 1);
  strictEq("speed negative → 1", setSpeed(-1), 1);

  /* mode guard: loop is opt-in, everything else is guided */
  const setMode = (v) => { useSettingsStore.getState().setDefaultMode(v); return useSettingsStore.getState().defaultMode; };
  strictEq("mode 'loop' accepted", setMode("loop"), "loop");
  strictEq("mode 'guided' accepted", setMode("guided"), "guided");
  strictEq("mode garbage → guided (fail-closed)", setMode("bogus"), "guided");
}

/* ---------- G — quiz store: recordBest max() law ---------- */
{
  const q = useQuizStore.getState();
  q.recordBest("c-max", 0.9);
  strictEq("first attempt records the score", useQuizStore.getState().best["c-max"], 0.9);
  q.recordBest("c-max", 0.4);
  strictEq("lower retry does NOT lower the best", useQuizStore.getState().best["c-max"], 0.9);
  q.recordBest("c-max", 1);
  strictEq("better retry raises the best", useQuizStore.getState().best["c-max"], 1);
  q.recordBest("c-max", 0);
  strictEq("zero retry keeps the best (max law)", useQuizStore.getState().best["c-max"], 1);
  q.recordBest("c-zero", 0);
  strictEq("a fresh 0 attempt is recorded as 0", useQuizStore.getState().best["c-zero"], 0);
}

/* ---------- H — persistence versioning WITHOUT a DOM ----------
   The safeStorage() real-localStorage branch needs a window (skip, see
   header) — but the version/migrate/hydrate machinery is reachable via the
   documented persist API: point the store at a scripted storage and
   rehydrate. THEME ORDER: v2-first (fresh store must show NO migration
   footprint), then v1 (the S125 migrate ceremony). */
{
  /* H1 — same-version (v2) payload: migrate must NOT run */
  useThemeStore.persist.setOptions({
    storage: createJSONStorage(() => ({
      getItem: () => JSON.stringify({ state: { theme: "terminal" }, version: 2 }),
      setItem: () => {},
      removeItem: () => {},
    })),
  });
  await useThemeStore.persist.rehydrate();
  strictEq("v2 payload restores theme 'terminal'", useThemeStore.getState().theme, "terminal");
  ok(
    "same version → migrate NOT called → no migratedFrom footprint",
    !("migratedFrom" in useThemeStore.getState())
  );

  /* H2 — v1 payload: the S125 migration ceremony (migratedFrom: 1) */
  useThemeStore.persist.setOptions({
    storage: createJSONStorage(() => ({
      getItem: () => JSON.stringify({ state: { theme: "paper" }, version: 1 }),
      setItem: () => {},
      removeItem: () => {},
    })),
  });
  await useThemeStore.persist.rehydrate();
  strictEq("migrated payload restores the persisted theme", useThemeStore.getState().theme, "paper");
  strictEq("v1 → migrate stamps migratedFrom: 1 (distinguishable from empty)", useThemeStore.getState().migratedFrom, 1);
  ok(
    "actions survive migration (setTheme/toggle intact)",
    typeof useThemeStore.getState().setTheme === "function" && typeof useThemeStore.getState().toggle === "function"
  );
  useThemeStore.getState().setTheme("terminal");
  ok("post-migration state machine still works", useThemeStore.getState().theme === "terminal");

  /* H3 — lang store: rehydrate flips the hasHydrated guard (Q5.7 law) */
  useLangStore.persist.setOptions({
    storage: createJSONStorage(() => ({
      getItem: () => JSON.stringify({ state: { lang: "en" }, version: 1 }),
      setItem: () => {},
      removeItem: () => {},
    })),
  });
  strictEq("hasHydrated still false before rehydrate", useLangStore.getState().hasHydrated, false);
  await useLangStore.persist.rehydrate();
  strictEq("persisted lang 'en' restored", useLangStore.getState().lang, "en");
  strictEq("rehydrate flips hasHydrated true (URL-wins syncs may proceed)", useLangStore.getState().hasHydrated, true);
  useLangStore.getState().setLang("ar");
  ok("post-hydration setLang still drives the state machine", useLangStore.getState().lang === "ar");
}

process.exit(failures() === 0 ? 0 : 1);
