/* ============================================================
   CAMERA-HINTS LAW (D18, ORDERS 10:13 item #1): the stage pan
   hint is desktop prose — "Right-drag to pan · mouse wheel to
   zoom" means nothing on a touch screen, and at 390 the tutor
   FAB covers it. The law: EVERY pan-hint render site in
   camera-stage.tsx sits behind a !coarsePointer guard — a coarse
   pointer (phone, tablet) gets NO pan hint; fine pointers keep
   the (correct) desktop wording, narrow or wide.
   The coarse decision itself comes from useCoarsePointer()
   (matchMedia "(pointer: coarse)", live + change-listened).
   ============================================================ */

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ok, strictEq, failures } from "./assert.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
let total = 0;
const law = (name, cond) => { total++; return ok(name, cond); };
const lawEq = (name, got, want) => { total++; return strictEq(name, got, want); };

const stageSrc = readFileSync(join(HERE, "../../src/components/concept/camera-stage.tsx"), "utf8");
const hooksSrc = readFileSync(join(HERE, "../../src/components/concept/camera-stage-hooks.ts"), "utf8");

/* 1. the floating pan-hint site is guarded by !phone && !coarsePointer */
law("the floating pan-hint renders only behind !phone && !coarsePointer (D18: no desktop pan prose on touch)",
  stageSrc.includes("!phone && !coarsePointer ? ("));

/* 2. the docked pan-hint site (the phone dock row) is guarded by !coarsePointer */
law("the docked pan-hint renders only behind !coarsePointer (the FAB-covered dock row)",
  /\{\!coarsePointer \? \(\s*\n\s*<HintChip key=\{`pan-/.test(stageSrc));

/* 3. count: exactly TWO pan-hint render sites, BOTH guarded — no
   unguarded panHint HintChip anywhere (for each site, the code within
   120 chars BEFORE it must carry the !coarsePointer guard) */
const panSites = [...stageSrc.matchAll(/<HintChip[^>]*text=\{panHint\}/g)];
const unguarded = panSites.filter((m) => !stageSrc.slice(Math.max(0, m.index - 120), m.index).includes("!coarsePointer"));
lawEq(`every pan-hint render site is coarse-guarded (${panSites.length - unguarded.length}/${panSites.length})`,
  unguarded.length, 0);
law("there ARE pan-hint sites to guard (the law is not vacuous)", panSites.length >= 2);

/* 4. the coarse decision: matchMedia("(pointer: coarse)") with a live change listener */
law("useCoarsePointer reads matchMedia(\"(pointer: coarse)\") and listens for changes",
  hooksSrc.includes('window.matchMedia("(pointer: coarse)")') && hooksSrc.includes('.addEventListener?.("change", update)'));

/* 5. both catalog wordings stay (fine-pointer narrow windows keep the
   desktop prose; the touch wording remains for a future swap) */
const enSrc = readFileSync(join(HERE, "../../src/lib/i18n/catalog/en.ts"), "utf8");
const arSrc = readFileSync(join(HERE, "../../src/lib/i18n/catalog/ar.ts"), "utf8");
for (const [lang, src] of [["en", enSrc], ["ar", arSrc]]) {
  for (const key of ["hintPan", "hintPanTouch"]) {
    law(`${lang} catalog keeps a non-empty ${key} string`,
      new RegExp(`${key}:\\s*"[^"]{4,}"`).test(src));
  }
}

/* ---------- D18 item 1 (ORDERS 2026-10-25 10:51): FAB-band clearance ----------
   The fixed FABs (feedback launcher bottom-5 start-5 h-12; tutor FAB
   bottom-5 end-5 h-13) own the bottom band of the phone viewport. The
   phone dock row must NOT intersect that band at first paint: the empty
   zoom-dock arc behind the β/feedback FAB (coarse) and the docked pan
   hint cut by both FABs (fine) are the same collision. The pure rule
   lives in src/components/concept/camera-fab-band.ts; these laws pin
   the contract. */

import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const band = require(join(HERE, "../../src/components/concept/camera-fab-band.ts"));

const tutorSrc = readFileSync(join(HERE, "../../src/components/concept/tutor-panel.tsx"), "utf8");
const feedbackSrc = readFileSync(join(HERE, "../../src/components/platform/feedback-widget.tsx"), "utf8");
const stageKitSrc = stageSrc; /* camera-stage.tsx already read above */

/* 6. the FAB constants are pinned to the real FAB classes: both FABs sit
   at bottom-5 (20 px) and the taller one is h-13 (52 px). If either FAB
   changes size or inset, this law fails until the band constants move. */
law("the feedback launcher is fixed bottom-5 h-12 (band contract, FAB 1)",
  feedbackSrc.includes("fixed bottom-5 start-5") && /className="[^"]*\bh-12\b/.test(feedbackSrc));
law("the tutor FAB is fixed bottom-5 end-5 h-13 (band contract, FAB 2)",
  tutorSrc.includes("fixed bottom-5 end-5") && /className="[^"]*\bh-13\b/.test(tutorSrc));
lawEq("FAB_INSET_PX matches bottom-5 (20 px)", band.FAB_INSET_PX, 20);
lawEq("FAB_TALL_PX matches the taller FAB h-13 (52 px)", band.FAB_TALL_PX, 52);
law("FAB_CLEAR_GAP_PX keeps breathing room", band.FAB_CLEAR_GAP_PX >= 4 && band.FAB_CLEAR_GAP_PX <= 24);

/* 7. the pure rule: for every viewport in the sweep (390×844 and 360×740,
   both D18 evidence viewports) and every plausible dock-row position, a
   row that intersects the FAB band gets pushed below it, and a row above
   stays untouched — so hint/dock bbox ∩ FAB bbox = ∅ always. */
{
  let swept = 0;
  let bad = null;
  for (const vh of [844, 740]) {
    const bandTop = band.fabBandTop(vh); /* 772 @844 */
    const fabBand = [bandTop, vh - band.FAB_INSET_PX]; /* the FABs' y-extent */
    for (let rowTop = 300; rowTop <= vh - 40; rowTop += 4) {
      const rowBottom = rowTop + 42; /* one-line dock row */
      const push = band.dockRowPush(rowTop, rowBottom, vh);
      const newTop = rowTop + push;
      const newBottom = newTop + 42;
      const intersects = newTop < fabBand[1] && newBottom > fabBand[0];
      swept++;
      if (intersects) { bad = { vh, rowTop, push, newTop, newBottom, fabBand }; break; }
    }
  }
  law(`the pushed dock row never intersects the FAB band (sweep ${swept} positions, 2 viewports)`, !bad);
  if (bad) console.log("  sweep failure:", JSON.stringify(bad));
  /* the nat 390 case exactly: row top 767, bottom 809, vh 844 → pushed to 832 */
  lawEq("the nat first-paint case pushes the row to 832 (8 px below the FAB band)",
    767 + band.dockRowPush(767, 809, 844), band.dockRowSafeTop(844));
  /* a short card's row (well above the band) is left alone */
  lawEq("a row already clear of the band gets no push", band.dockRowPush(500, 542, 844), 0);
}

/* 8. the component actually applies the derived margin on the phone dock
   row (ref + style wired), and the hook is the measuring one (idempotent:
   it subtracts the applied margin back out; re-measures on resize). */
law("the phone dock row carries the dockRowRef + derived marginTop",
  stageKitSrc.includes("ref={dockRowRef}") &&
  stageKitSrc.includes("style={fabPush > 0 ? { marginTop: fabPush } : undefined}") &&
  stageKitSrc.includes("data-dw-dock-row=\"true\""));
law("the clearance hook is imported and used by the stage",
  stageKitSrc.includes("useDockFabClearance(dockRowRef, resetKey)"));
law("the hook measures in document coords and is idempotent (subtracts the applied margin)",
  hooksSrc.includes("r.top + window.scrollY - applied"));
law("the hook re-measures on resize + font load (the card height settles late)",
  hooksSrc.includes('window.addEventListener("resize", update)') &&
  hooksSrc.includes("document.fonts?.ready?.then(update)"));
law("the hook is phone-only (PHONE_MQ gate before applying any push)",
  /const mq = window\.matchMedia\(PHONE_MQ\);[\s\S]{0,400}if \(!mq\.matches\) \{\s*\n\s*setPush\(0\)/.test(hooksSrc));

/* ---------- the verdict ---------- */
const fails = failures();
console.log(fails === 0 ? `${total} assertions green` : `${total} assertions, ${fails} FAILED`);
process.exit(fails === 0 ? 0 : 1);
