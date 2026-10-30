/* D18 measurement engine — the four FINISH-LINE §5 phone laws, in ONE
   place so the audit script and the CI law test can never drift:
     L1 no horizontal scroll      (page + every scrollable container)
     L2 rendered text ≥ 12 px     (DOM text = computed size incl. css
                                   transform scale; svg text = authored
                                   units × getScreenCTM scale)
     L3 tap targets ≥ 44 px       (buttons/links/inputs/ARIA roles,
                                   visible, non-disabled)
     L4 stepper within thumb reach (player controls row: fully visible
                                   without scrolling AND in the lower
                                   45 % of the viewport; N/A when the
                                   player is display:none — the
                                   phone-hidden note path)
   measure(page) runs INSIDE the page (Playwright evaluate). */

/* the in-page measurement function, stringified by the caller:
   keep it self-contained (no outer-scope references). */
export const MEASURE_FN = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const out = { hScroll: [], smallText: [], smallTaps: [], stepper: null, note: null };

  /* L1 — horizontal scroll: page + every container that can scroll x */
  const de = document.documentElement;
  if (de.scrollWidth > de.clientWidth + 0.5) {
    out.hScroll.push({ el: "html", scrollW: de.scrollWidth, clientW: de.clientWidth });
  }
  for (const el of document.querySelectorAll("*")) {
    const cs = getComputedStyle(el);
    const ox = cs.overflowX;
    if (ox === "visible" || ox === "clip" || ox === "hidden") continue;
    if (el.scrollWidth > el.clientWidth + 0.5 && el.clientWidth > 0) {
      out.hScroll.push({
        el: `${el.tagName.toLowerCase()}${el.getAttribute("data-dw-dock-row") ? "[data-dw-dock-row]" : ""}.${String(el.className).slice(0, 60)}`,
        scrollW: el.scrollWidth,
        clientW: el.clientWidth,
      });
    }
  }

  /* L2 — rendered text ≥ 12 px */
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.textContent;
    if (!text || !text.trim()) continue;
    const el = node.parentElement;
    if (!el || seen.has(el)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 2 || rect.height <= 2) continue; /* sr-only / decorative */
    if (rect.right < -1 || rect.left > vw + 1) continue; /* offscreen x is L1's domain */
    let px = 0;
    const svg = el.closest("svg");
    if (svg) {
      const ctm = el.getScreenCTM ? el.getScreenCTM() : null;
      const fs = parseFloat(cs.fontSize) || 0;
      px = ctm ? fs * Math.abs(ctm.a) : fs;
    } else {
      px = parseFloat(cs.fontSize) || 0;
      /* a css transform scales the painted text too */
      const tr = cs.transform;
      if (tr && tr !== "none") {
        const m = tr.match(/matrix\(([^)]+)\)/);
        if (m) {
          const a = Math.abs(parseFloat(m[1].split(",")[0]));
          if (a > 0 && Math.abs(a - 1) > 0.01) px *= a;
        }
      }
    }
    if (px < 12 - 0.01) {
      out.smallText.push({
        tag: el.tagName.toLowerCase(),
        px: Math.round(px * 100) / 100,
        text: text.trim().slice(0, 40),
        cls: String(el.className?.baseVal ?? el.className).slice(0, 60),
      });
    }
  }

  /* L3 — tap targets ≥ 44 px (visual hit box) */
  const TAP = 'button, a[href], input, select, textarea, summary, [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="slider"]';
  for (const el of document.querySelectorAll(TAP)) {
    if (el.hasAttribute("disabled") || el.getAttribute("aria-disabled") === "true") continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    if (rect.right < -1 || rect.left > vw + 1) continue;
    const min = Math.min(rect.width, rect.height);
    if (min < 44 - 0.01) {
      out.smallTaps.push({
        tag: el.tagName.toLowerCase(),
        w: Math.round(rect.width * 10) / 10,
        h: Math.round(rect.height * 10) / 10,
        label: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 40),
        cls: String(el.className?.baseVal ?? el.className).slice(0, 60),
      });
    }
  }

  /* L4 — stepper (player controls row) within thumb reach.
     The prev-step button (dict.player.prevStep) lives only in the
     player controls row — the header PauseButton shares the pause
     label, so match the prev/next labels instead. */
  const prevBtn = [...document.querySelectorAll("button[aria-label]")].find((b) =>
    /(الخطوة السابقة|Previous step)/i.test(b.getAttribute("aria-label") || "")
  );
  if (prevBtn) {
    const row = prevBtn.closest('[class*="justify-between"]') || prevBtn.parentElement;
    const rect = row ? row.getBoundingClientRect() : prevBtn.getBoundingClientRect();
    /* a phone-hidden concept renders the player display:none under the
       note — a zero rect means the stepper is not part of this page */
    if (rect.width > 0 || rect.height > 0) {
      out.stepper = {
        top: Math.round(rect.top),
        bottom: Math.round(rect.bottom),
        vh,
        visibleWithoutScroll: rect.bottom <= vh + 1 && rect.top >= 0,
        lowerHalf: rect.top >= vh * 0.45,
      };
    }
  }

  /* phone-hidden note: presence + text size floor */
  const noteEl = [...document.querySelectorAll("p")].find((p) => p.closest("[class*='md:hidden']") && p.textContent.trim().length > 40);
  if (noteEl) {
    const r = noteEl.getBoundingClientRect();
    out.note = { present: r.width > 0 && r.height > 0, textPx: parseFloat(getComputedStyle(noteEl).fontSize) };
  }
  return out;
};

export async function measure(page) {
  return page.evaluate(MEASURE_FN);
}

/* violations of one measured row — the single red/green decision */
export function violationsOf(row) {
  const v = [];
  for (const h of row.hScroll ?? []) v.push({ kind: "h-scroll", detail: h });
  for (const t of row.smallText ?? []) v.push({ kind: "text<12px", detail: t });
  for (const t of row.smallTaps ?? []) v.push({ kind: "tap<44px", detail: t });
  if (row.stepper && !(row.stepper.visibleWithoutScroll && row.stepper.lowerHalf)) {
    v.push({ kind: "stepper-reach", detail: row.stepper });
  }
  return v;
}
