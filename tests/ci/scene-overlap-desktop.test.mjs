/*
 * SCENE OVERLAP GATE — DESKTOP PASS (ORDERS Nov 1 02:40 item 5: "w4 owns
 * extending scene-overlap to desktop compositions"). The phone gate
 * (scene-overlap.test.mjs) scans the *-scene-mobile-steps.tsx
 * compositions that render below 640 px; the DESKTOP compositions (the
 * *-scene.tsx files, the 1440 review path, 960×540 unit space) were
 * INVISIBLE to it — w3b found exactly that blind spot: the firewall
 * desktop `Check x={640} y={268} size={17}` sits on the «the first match
 * decides» label at 1440 (w3b REPORTS 0410Z disclosure; ORDERS 02:40
 * item 1 orders w3b to fix it red→green). This gate closes the blind
 * spot with the SAME extractor — one parsing core, imported from the
 * phone gate (no divergence), run over the desktop files.
 *
 *   For every networking desktop scene (*-scene.tsx, plus the sibling
 *   *-scene-steps.tsx when a scene splits its steps out — nat), at AR
 *   and EN, take the bounding box of every resolvable TEXT node and the
 *   box of every icon/chip/device/scene-local glyph, and fail on any
 *   intersection. NO ALLOWED LIST — by order ("never adding an ALLOWED
 *   entry"): a desktop overlap holds RED until its owner fixes the
 *   geometry in their own lane. The red IS the deliverable state this
 *   commit lands: the listing below is the single source of truth for
 *   the current defect set, each line carrying its owner.
 *
 * RED-FIRST PROOF (R7): every line still live in the main run below is
 * pinned by a selftest (exact rects). The three w3b findings are FIXED
 * (15d5d952 the StepRules verdict check 640 → 750 — ORDERS 04:20 item 3;
 * 5061a4bb the s4 threshold label 480 → 452 + the nat s5 cloud
 * y 240 → 296 — ORDERS 04:28 item 3): their live pins died with the
 * fixes and the red-before proof now lives in FIXTURE selftests that
 * patch the DOCUMENTED rejected geometry back onto the live source and
 * MUST fire it, while the live scene holds zero (the vpn lifecycle).
 * A retired pin that can no longer fire is silence, not proof.
 *
 * MACHINERY shape (all opts-scoped; the phone gate's behavior is
 * unchanged — verified: its census is byte-identical this commit):
 *   - stepRe matches EVERY column-0 function so scene-local components
 *     (Wall, Pair, Tower…) still bound the slices — a step's body must
 *     never absorb the next component's definition (the nat
 *     mis-attribution class); stepFilter keeps only the Step-prefixed and Scene-suffixed names
 *     for scanning;
 *   - labels arrive via PROPS in the desktop files ("labels.foo", or a
 *     destructured alias) — the source is rewritten `\blabels\.` → `L.`
 *     so the shared resolver (which speaks L.key) works unchanged;
 *   - scene-local glyph models: Wall (corner target), BrowserGlyph
 *     (corner CONTAINER — content lives inside it by design, the same
 *     classification the phone MBrowser got), Padlock (center, ink
 *     hangs below the anchor), SnoopEye (+ its own caption at +32),
 *     WrappedPacket, PacketGlyph (corner), CertCard (corner);
 *   - compound/computed locals (nat House/HomeDevice/Trunk, osi Tower,
 *     ports SocketGroup, packets TileFragment, tls Pair) are NOT
 *     modeled — every call site is an honest local-comp skip, visible
 *     and ratcheted, never silently absent.
 *
 * ENFORCED ON DESKTOP v1: the OVERLAP pair law (this gate's original
 * law, the class the Director's finding belongs to). The P0b
 * containment classes (box poke / pill / ssrfloor / container pairs /
 * glyph-on-container) are COMPUTED and counted here but NOT yet
 * enforced on desktop — the same rounds the phone gate grew (pairs
 * first, P0b later), with per-owner classification owed first (the
 * Dot-on-own-row and by-design-card classes need per-scene triage, the
 * mac row-bullet precedent). The census is printed with
 * SCENE_OVERLAP_DESKTOP_VERBOSE=1 and summarized below; it is the
 * round-2 queue, messaged to the owners with this landing.
 *
 * KNOWN CENSUS BLEMISHES (declared, round-9 queue, none reach the
 * enforced pairs): ip-address StepSplit renders «octetStr([192,…» — a
 * template child with an unresolved helper call resolves PARTIALLY
 * instead of skipping the site (census-only today; the round-9 guard:
 * an unresolved interpolation inside a template must skip the site);
 * dns R_* module-level OBJECT consts are not collected (5 device
 * sites skip honestly). Neither can create a pair false positive on
 * today's live set.
 *
 * Run: bun tests/ci/scene-overlap-desktop.test.mjs (last item of
 * test:ci — wired at the END per the order).
 */
import { ok, failures } from "./assert.mjs";
import fs from "node:fs";
import path from "node:path";
import { extractScene, unmodeled, NET } from "./scene-overlap.test.mjs";

/* ---------- owners (the current lane assignments, cited) ---------- */
const OWNERS = {
  dhcp: "w0", ports: "w0", /* ORDERS 10:26 + 09:40 — the dhcp/ports RTL lane */
  dns: "w3b", firewall: "w3b", /* ORDERS 02:20/02:40 — w3b takes firewall + dns */
  "router-switch": "w2b", subnetting: "w2b", /* ORDERS 02:20 — w2b keeps router-switch + subnetting */
  osi: "w2b", vpn: "w2b", /* ORDERS 00:27 — w2b owns the networking lane (w2 retired) */
  nat: "w3b", /* w3 retired; w3b inherited the net findings lane — the Director may re-point */
  "tcp-udp": "w4", "mac-address": "w4", "ip-address": "w4",
  "http-https": "w4", tls: "w4", packets: "w4", /* the P0b-unroll lane (claims/P0b-unroll.md) */
};

/* ---------- scene-local glyph models (desktop) ---------- */
const DESKTOP_LOCALS = {
  firewall: {
    /* the brick wall glyph: rect x,y top-left, w=84 h=170 defaults,
     * h overridden at two call sites. Drawn CONTENT (an obstacle) — a
     * target, not a container (nothing renders inside the wall). */
    Wall: { corner: true, defW: 84, defH: 170 },
  },
  "http-https": {
    /* the browser window: a CARD — the URL bar, weather dial / body
     * panel live INSIDE it by design (the phone MBrowser classification,
     * verbatim). It joins the containment parents, never the pair
     * targets; its own caption renders below the card. */
    BrowserGlyph: { corner: true, defW: 190, defH: 130, container: true, labelAt: { belowPad: 20, size: 12.5 } },
    /* the padlock icon: 16×13 body hanging y..y+13 + 5 u shackle above —
     * ink is not centered on the anchor (dy +4). A target. */
    Padlock: { hw: 9.5, hh: 9, dy: 4 },
  },
  vpn: {
    /* the snoop eye: ellipse rx22 ry14 + iris — target; its own label
     * renders 32 u below the eye (labelAt). */
    SnoopEye: { hw: 23.5, hh: 15.5, labelAt: { dy: 32, size: 11 } },
    /* the wrapped packet: 68×34 header + inner packet — target. */
    WrappedPacket: { hw: 35.5, hh: 18.5 },
  },
  packets: {
    /* the packet glyph: rect x,y top-left, w=34 h=26 defaults — target;
     * its seq number renders inside by design (invisible, declared). */
    PacketGlyph: { corner: true, defW: 34, defH: 26 },
  },
  tls: {
    /* the cert card: rect x,y top-left, w=200 h=66 defaults, title
     * inside by design — target. */
    CertCard: { corner: true, defW: 200, defH: 66 },
  },
};

/* ---------- discovery: every *-scene.tsx (+ split steps files) ---------- */
const sceneFiles = fs.readdirSync(NET).filter((f) => f.endsWith("-scene.tsx")).sort();
const STEP_RE = /^(?:export )?function (\w+)\(/gm; /* every def bounds a slice */
const isStepName = (n) => /^Step/.test(n) || /Scene$/.test(n);

const reports = [];
for (const f of sceneFiles) {
  const slug = f.replace("-scene.tsx", "");
  let src = fs.readFileSync(path.join(NET, f), "utf8");
  const stepsSibling = path.join(NET, `${slug}-scene-steps.tsx`);
  const hasSibling = fs.existsSync(stepsSibling);
  if (hasSibling) src += "\n" + fs.readFileSync(stepsSibling, "utf8");
  /* desktop files receive labels via PROPS — rewrite to the resolver's
   * L.key form. Attribute names, imports and destructured props carry no
   * "labels." token, so the rewrite touches label reads only. */
  src = src.replace(/\blabels\./g, "L.");
  const labelsMatch = src.match(/from "\.\/([a-z-]+)-labels"/);
  ok(`${slug}: the desktop scene references its labels module`, labelsMatch != null);
  if (!labelsMatch) continue;
  const exportName = slug.toUpperCase().replace(/-/g, "_") + "_SCENE_LABELS";
  const labelsMod = await import(path.join(NET, `${labelsMatch[1]}-labels.ts`));
  const labels = labelsMod[exportName];
  ok(`${slug}: labels export ${exportName} carries ar + en`, labels != null && typeof labels.ar === "object" && typeof labels.en === "object");
  if (!labels) continue;
  /* scene-local components that are not modeled → their call sites are
   * honest local-comp skips (visible + ratcheted, never silent) */
  const defNames = [...src.matchAll(/^(?:export )?function (\w+)\(/gm)].map((m) => m[1]);
  const modeled = Object.keys(DESKTOP_LOCALS[slug] ?? {});
  const unmodeledComps = defNames.filter((n) => !isStepName(n) && !modeled.includes(n) && new RegExp(`<${n}\\b`).test(src));
  reports.push(extractScene(slug, src, labels, {
    strict: true, /* the full literal-only pipeline — the legacy partial-match must not read desktop geometry */
    stepRe: STEP_RE,
    stepFilter: isStepName,
    locals: DESKTOP_LOCALS[slug] ?? {},
    unmodeledComps,
  }));
}

/* ---------- the verdicts ---------- */
const totalTexts = reports.reduce((a, r) => a + r.texts, 0);
const totalTargets = reports.reduce((a, r) => a + r.targets, 0);
const totalSkipped = reports.reduce((a, r) => a + r.skipped, 0);
const totalContain = reports.reduce((a, r) => a + r.contain.length, 0);
const totalContained = reports.reduce((a, r) => a + r.contained, 0);

/* DESKTOP coverage floors — the no-weakening ratchet, pinned at the first
 * run of the desktop pass (2026-11-01). t = text sites, b = pair targets;
 * the counts may only GROW. The low floors (osi 11, nat 21, ip 13) are the
 * honest shape of this landing: osi's 14 tower labels ride the computed
 * Tower local (round-9), nat's steps are stepT-animated + its house
 * locals are unmodeled local-comp sites, ip's sandbox is live React
 * state. The skip census below keeps every one of them visible. */
const DESKTOP_FLOORS = {
  dhcp: { t: 34, b: 16 }, dns: { t: 18, b: 14 }, firewall: { t: 31, b: 38 },
  "http-https": { t: 46, b: 9 }, "ip-address": { t: 13, b: 5 },
  /* nat t 21 -> 20 (2026-12-05): the 21st site was the PHONE branch's own
     title Lbl (x 195, y 30) that sat inside nat-scene.tsx; the compact phone
     redraw moved it to nat-scene-phone.tsx. Every desktop site is still counted. */
  "mac-address": { t: 65, b: 15 }, nat: { t: 20, b: 4 }, osi: { t: 11, b: 3 },
  packets: { t: 31, b: 22 }, ports: { t: 31, b: 7 },
  "router-switch": { t: 32, b: 36 }, subnetting: { t: 33, b: 10 },
  "tcp-udp": { t: 43, b: 27 }, tls: { t: 36, b: 20 }, vpn: { t: 29, b: 24 },
};
ok(`every networking desktop scene parsed (${reports.length} files)`, reports.length >= 15);
ok(`the desktop gate resolves real geometry: ${totalTexts} text sites × ${totalTargets} boxes (${totalSkipped} dynamic sites skipped honestly)`, totalTexts >= 440 && totalTargets >= 240);
for (const r of reports) {
  const f = DESKTOP_FLOORS[r.slug] ?? { t: 8, b: 3 };
  ok(`${r.slug}: desktop coverage floor (≥${f.t} texts, ≥${f.b} boxes) — got ${r.texts}/${r.targets}`, r.texts >= f.t && r.targets >= f.b);
}
/* DESKTOP skipped-sites ratchet — the same discipline as the phone gate's
 * SKIPPED_RATCHET (ORDERS 2026-10-29 16:44 (c)): the count may only go
 * DOWN. 141 at the first run: nat 41 (stepT-animated positions + the
 * House/HomeDevice/Trunk local-comp sites + rowFor/table rows),
 * ip-address 31 (live React-state sandbox texts + computed octet rows),
 * ports 20 (SocketGroup locals + the panel tspan tree + sel-driven
 * texts), subnetting 15 (bitX-computed axis labels + device map),
 * osi 13 (Tower local-comp + computed floorY labels), http-https
 * 0, firewall 0, router-switch 0, tcp-udp 0, vpn 0 — the clean scenes
 * are fully literal. Round-9 candidates: dns R_* module-level object
 * consts (5 device sites), tls Pair multi-box model, Tower/SocketGroup
 * inlining. Never raise this number. */
const DESKTOP_SKIPPED_RATCHET = 141;
ok(`desktop skipped-sites ratchet: ${totalSkipped} ≤ ${DESKTOP_SKIPPED_RATCHET} (the count may only go down)`, totalSkipped <= DESKTOP_SKIPPED_RATCHET);
ok(`the metric tables cover the actual desktop strings: ${unmodeled.size} unmodeled char(s) [${[...unmodeled].join(" ")}]`, unmodeled.size === 0);

/* ---------- the RED-FIRST listing (no ALLOWED list — by order) ---------- */
const live = [];
for (const r of reports) for (const f of r.findings) live.push(f);
for (const f of live) {
  ok(`OVERLAP ${f.scene} ${f.step} [${f.locale}]: «${f.text}» intrudes ${f.overlapX}×${f.overlapY}u into ${f.target} — owner ${OWNERS[f.scene] ?? "?"} — fix red→green in your lane; never an ALLOWED entry (ORDERS Nov 1 02:40)`, false);
}

/* per-scene visibility + the round-2 containment queue
 * (SCENE_OVERLAP_DESKTOP_VERBOSE=1): where the skips live, and the
 * P0b-class census the per-owner classification round will enforce. */
if (process.env.SCENE_OVERLAP_DESKTOP_VERBOSE) {
  for (const r of reports) {
    const whys = Object.entries(r.skips).map(([k, v]) => `${k}=${v}`).join(" ") || "none";
    const kinds = {};
    for (const c of r.contain) kinds[c.kind] = (kinds[c.kind] ?? 0) + 1;
    const kd = Object.entries(kinds).map(([k, v]) => `${k}=${v}`).join(" ") || "none";
    console.log(`  ${r.slug}: ${r.texts}t/${r.targets}b skipped=${r.skipped} (${whys}) contained=${r.contained} contain-queue=${r.contain.length} (${kd})`);
  }
}

/* ---------- selftests: the red cannot rot into silence (R7) ---------- */
/* 1. LIVE pins — every defect still in the listing above is asserted to
 * EXIST with its exact rects, per locale. If an owner's fix lands, the
 * main listing drops the line AND these live pins fail loudly until the
 * pin is retired with the fix commit (the same lifecycle as the phone
 * gate's green-after selftests, inverted for a born-red gate). */
{
  /* 1b. http-https — the w4 finding is FIXED in this commit (the hint
   * rides y=82, clear of the server). The live pin died with the fix;
   * the red-before proof is the fixture patching the rejected geometry
   * (y=100) back onto the live source: the detector MUST fire both
   * locales (exact rects), while the LIVE scene holds zero. */
  const hh = reports.find((r) => r.slug === "http-https");
  const hhSrc = fs.readFileSync(path.join(NET, "http-https-scene.tsx"), "utf8");
  const hhStaleSrc = hhSrc.replace(
    '<Lbl x={480} y={82} size={14} fill="var(--ink-2)">',
    '<Lbl x={480} y={100} size={14} fill="var(--ink-2)">',
  );
  ok(`selftest (fixture): the rejected-geometry patch applied (hint y 82 → 100 — the retired live-pin geometry)`, hhStaleSrc !== hhSrc && hhStaleSrc.includes('<Lbl x={480} y={100} size={14} fill="var(--ink-2)">'));
  const hhLabels = (await import(path.join(NET, "http-https-labels.ts"))).HTTP_HTTPS_SCENE_LABELS;
  const hhStale = extractScene("http-https", hhStaleSrc.replace(/\blabels\./g, "L."), hhLabels, {
    strict: true, stepRe: STEP_RE, stepFilter: isStepName, locals: DESKTOP_LOCALS["http-https"] ?? {},
  });
  ok(`selftest (red-before): the w4 StepMethods finding fires EN+AR on the rejected geometry — «methodsHint» × Device:server@480,120 (2 lines, exact rects)`, hhStale.findings.filter((fd) => fd.step === "StepMethods" && fd.text === "L:methodsHint" && fd.target === "Device:server@480,120").length === 2);
  ok(`selftest (green-after): the live http-https StepMethods holds ZERO findings in both locales (this fix holds)`, ["en", "ar"].every((loc) => !hh.findings.some((fd) => fd.step === "StepMethods" && fd.locale === loc)));
  const sb = reports.find((r) => r.slug === "subnetting");
  /* 1b. subnetting — the w2b finding is FIXED in this commit (the check
   * rides x=704, right of the card). The live pin died with the fix;
   * the red-before proof is the fixture patching the rejected geometry
   * (Check x 704 → 640) back onto the live source: the detector MUST
   * fire EN (the AR string is narrower — the precision line keeps
   * guarding that on the SAME stale source), while the LIVE scene
   * holds zero in both locales. */
  const sbSrc = fs.readFileSync(path.join(NET, "subnetting-scene.tsx"), "utf8");
  const sbStaleSrc = sbSrc.replace(
    "<Check x={704} y={304} size={18} color={GREEN} />",
    "<Check x={640} y={304} size={18} color={GREEN} />",
  );
  ok(`selftest (fixture): the rejected-geometry patch applied (Check 704 → 640 — the retired live-pin geometry)`, sbStaleSrc !== sbSrc && sbStaleSrc.includes("<Check x={640} y={304}"));
  const sbLabels = (await import(path.join(NET, "subnetting-labels.ts"))).SUBNETTING_SCENE_LABELS;
  const sbStale = extractScene("subnetting", sbStaleSrc.replace(/\blabels\./g, "L."), sbLabels, {
    strict: true, stepRe: STEP_RE, stepFilter: isStepName, locals: DESKTOP_LOCALS["subnetting"] ?? {},
  });
  ok(`selftest (red-before): the w2b StepMath finding fires EN on the rejected geometry — «mathNote» × Check@640,304 (exact rect)`, sbStale.findings.some((fd) => fd.step === "StepMath" && fd.locale === "en" && fd.text === "L:mathNote" && fd.target === "Check@640,304"));
  ok(`selftest (green-after): the live subnetting StepMath holds ZERO findings in both locales (this fix holds)`, !["en", "ar"].some((loc) => sb.findings.some((fd) => fd.step === "StepMath" && fd.locale === loc)));
  /* 1c. tls — the w4 finding is FIXED in this commit (the caption rides
   * x=530, clear of the check). The live pin died with the fix; the
   * red-before proof is the fixture patching the rejected geometry
   * (x=510) back onto the live source: the detector MUST fire EN (the
   * AR string is narrower — the precision line below keeps guarding
   * that), while the LIVE scene holds zero in both locales. */
  const tl = reports.find((r) => r.slug === "tls");
  const tlSrc = fs.readFileSync(path.join(NET, "tls-scene.tsx"), "utf8");
  const tlStaleSrc = tlSrc.replace(
    '<Lbl x={530} y={436} size={13.5} weight={700} fill={GREEN}>',
    '<Lbl x={510} y={436} size={13.5} weight={700} fill={GREEN}>',
  );
  ok(`selftest (fixture): the rejected-geometry patch applied (caption x 530 → 510 — the retired live-pin geometry)`, tlStaleSrc !== tlSrc && tlStaleSrc.includes('<Lbl x={510} y={436} size={13.5} weight={700} fill={GREEN}>'));
  const tlLabels = (await import(path.join(NET, "tls-labels.ts"))).TLS_SCENE_LABELS;
  const tlStale = extractScene("tls", tlStaleSrc.replace(/\blabels\./g, "L."), tlLabels, {
    strict: true, stepRe: STEP_RE, stepFilter: isStepName, locals: DESKTOP_LOCALS.tls ?? {},
  });
  ok(`selftest (red-before): the w4 StepCert finding fires EN on the rejected geometry — «identityConfirmed» × Check@445,436 (exact rects)`, tlStale.findings.some((fd) => fd.step === "StepCert" && fd.locale === "en" && fd.text === "L:identityConfirmed" && fd.target === "Check@445,436"));
  ok(`selftest (green-after): the live tls StepCert holds ZERO findings in both locales (this fix holds)`, ["en", "ar"].every((loc) => !tl.findings.some((fd) => fd.step === "StepCert" && fd.locale === loc)));

  /* 2. RED-BEFORE FIXTURES — the three w3b findings are FIXED on dev
   * (15d5d952 the StepRules verdict check 640 → 750, ORDERS 04:20 item 3;
   * 5061a4bb the s4 threshold label 480 → 452 + the nat s5 cloud
   * y 240 → 296, ORDERS 04:28 item 3). Their live pins died with the
   * fixes; the red-before proof does not: each fixture patches the
   * DOCUMENTED rejected geometry back onto the live source and the
   * detector MUST fire it (exact rects), while the LIVE scene holds
   * zero (green-after). */
  const fw = reports.find((r) => r.slug === "firewall");
  const fwSrc = fs.readFileSync(path.join(NET, "firewall-scene.tsx"), "utf8");
  const fwLabels = (await import(path.join(NET, "firewall-labels.ts"))).FIREWALL_SCENE_LABELS;
  const fwRun = (src) => extractScene("firewall", src.replace(/\blabels\./g, "L."), fwLabels, {
    strict: true, stepRe: STEP_RE, stepFilter: isStepName, locals: DESKTOP_LOCALS.firewall,
  });
  /* (a) StepRules: the rejected ORDERS 02:40 PNG geometry is Check@640,268. */
  const fwStaleSrc = fwSrc.replace(
    "<Check x={750} y={268} size={17} color={GREEN} />",
    "<Check x={640} y={268} size={17} color={GREEN} />",
  );
  ok(`selftest (fixture): the rejected-geometry patch applied (Check 750 → 640 — the ORDERS 02:40 PNG)`, fwStaleSrc !== fwSrc && fwStaleSrc.includes("<Check x={640} y={268}"));
  const fwStale = fwRun(fwStaleSrc);
  ok(`selftest (red-before): the w3b StepRules finding fires EN on the rejected geometry — «the first match decides» × Check@640,268`, fwStale.findings.some((fd) => fd.step === "StepRules" && fd.locale === "en" && fd.text === "L:firstMatch" && fd.target === "Check@640,268"));
  ok(`selftest (red-before): fires AR too — «أول تطابق يحسم» × Check@640,268`, fwStale.findings.some((fd) => fd.step === "StepRules" && fd.locale === "ar" && fd.text === "L:firstMatch" && fd.target === "Check@640,268"));
  ok(`selftest (green-after): the live firewall StepRules holds ZERO findings in both locales (w3b 15d5d952 holds)`, ["en", "ar"].every((loc) => !fw.findings.some((fd) => fd.step === "StepRules" && fd.locale === loc)));
  /* (b) StepStateful: the rejected geometry rides the threshold label
   * ONTO the cross (Lbl@480 — the 5061a4bb before). */
  const fw2StaleSrc = fwSrc.replace(
    "<Lbl x={452} y={428} size={12} fill={DANGER}>",
    "<Lbl x={480} y={428} size={12} fill={DANGER}>",
  );
  ok(`selftest (fixture): the threshold-label patch applied (Lbl 452 → 480 — the 5061a4bb rejected geometry)`, fw2StaleSrc !== fwSrc && fw2StaleSrc.includes("<Lbl x={480} y={428}"));
  const fw2Stale = fwRun(fw2StaleSrc);
  ok(`selftest (red-before): firewall StepStateful EN «stoppedAtThreshold» × Cross@546,428 fires on the rejected geometry`, fw2Stale.findings.some((fd) => fd.step === "StepStateful" && fd.locale === "en" && fd.text === "L:stoppedAtThreshold" && fd.target === "Cross@546,428"));
  ok(`selftest (green-after): the live StepStateful holds zero «stoppedAtThreshold» findings in both locales (5061a4bb holds)`, ["en", "ar"].every((loc) => !fw.findings.some((fd) => fd.step === "StepStateful" && fd.locale === loc && fd.text === "L:stoppedAtThreshold")));
  /* (c) nat StepWalls: the rejected geometry hides the cloud BEHIND the
   * packet card (y=240 — the 5061a4bb before). */
  const nt = reports.find((r) => r.slug === "nat");
  const ntSrc = fs.readFileSync(path.join(NET, "nat-scene.tsx"), "utf8");
  const ntStaleSrc = ntSrc.replace(
    '<Device x={820} y={296} kind="cloud" color="var(--ink-2)" scale={1.2} />',
    '<Device x={820} y={240} kind="cloud" color="var(--ink-2)" scale={1.2} />',
  );
  ok(`selftest (fixture): the cloud patch applied (y 296 → 240 — the 5061a4bb rejected geometry)`, ntStaleSrc !== ntSrc && ntStaleSrc.includes("Device x={820} y={240}"));
  const ntLabels = (await import(path.join(NET, "nat-labels.ts"))).NAT_SCENE_LABELS;
  const ntStale = extractScene("nat", ntStaleSrc.replace(/\blabels\./g, "L."), ntLabels, {
    strict: true, stepRe: STEP_RE, stepFilter: isStepName, locals: DESKTOP_LOCALS.nat ?? {},
  });
  ok(`selftest (red-before): nat StepWalls «unsolicited» × Device:cloud@820,240 fires EN+AR on the rejected geometry`, ntStale.findings.filter((fd) => fd.step === "StepWalls" && fd.text === "L:unsolicited" && fd.target === "Device:cloud@820,240").length === 2);
  ok(`selftest (green-after): the live nat StepWalls holds zero «unsolicited» findings in both locales (5061a4bb holds)`, ["en", "ar"].every((loc) => !nt.findings.some((fd) => fd.step === "StepWalls" && fd.locale === loc && fd.text === "L:unsolicited")));

  /* 3. PRECISION — the three EN-only firings stay SILENT in AR: the
   * shorter AR strings clear their glyphs; an AR firing would be a
   * metric-model false positive (the vpn precedent's precision rule). */
  ok(`selftest (precision): AR «stoppedAtThreshold» clears Cross@546,428 — no false positive`, !fw.findings.some((fd) => fd.step === "StepStateful" && fd.locale === "ar" && fd.text === "L:stoppedAtThreshold"));
  ok(`selftest (precision): AR «mathNote» clears Check@640,304 on the rejected geometry — the finding is EN-specific`, !sbStale.findings.some((fd) => fd.step === "StepMath" && fd.locale === "ar" && fd.text === "L:mathNote"));
  ok(`selftest (precision): AR «identityConfirmed» clears Check@445,436 — no false positive`, !tl.findings.some((fd) => fd.step === "StepCert" && fd.locale === "ar" && fd.text === "L:identityConfirmed"));

  /* 4. GREEN-ON-CLEAN scenes — the fully-literal desktop compositions
   * hold zero findings today; a new firing there is a regression this
   * gate catches immediately (no warm-up debt). */
  for (const slug of ["tcp-udp", "mac-address", "router-switch", "vpn", "dhcp", "dns", "ip-address", "osi", "packets", "ports"]) {
    const r = reports.find((x) => x.slug === slug);
    ok(`selftest (clean scene): ${slug} holds ZERO desktop overlaps today`, r.findings.length === 0);
  }
}

console.log(`scene-overlap-desktop: ${reports.length} scenes · ${totalTexts} texts × ${totalTargets} boxes checked (AR+EN, 960×540 unit space) · ${live.length} un-allow-listed desktop overlap(s) — RED-FIRST by order (owners messaged, never an ALLOWED entry) · ${totalSkipped} dynamic sites skipped (ratchet ${DESKTOP_SKIPPED_RATCHET}) · containment census (round-2 queue, not yet enforced): ${totalContain} findings over ${totalContained} resolved parents — SCENE_OVERLAP_DESKTOP_VERBOSE=1 for the breakdown`);
const failed = failures();
if (failed > 0) {
  console.error(`scene-overlap-desktop: ✗ ${failed} failure(s) — the RED-FIRST state holds until each owner's fix lands`);
  process.exit(1);
}
console.log("scene-overlap-desktop: ✓ all desktop pairs clear (the born-red defects are fixed; the gate stays wired)");
process.exit(0);
