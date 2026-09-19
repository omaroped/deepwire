# DEEPWIRE عربي — Agent Progress Ledger

> The Arabic-first, RTL-native, animation-driven learning platform.
> **NUMBER POLICY:** milestone rows below record counts *as of their completion date*; live catalog/gate figures live only in `docs/STATUS.generated.md` (generated).
> Constitution: `upload/DEEPWIRE-AGENT-PROMPT.md` · Master plan: `upload/DEEPWIRE-ARABIC-PLATFORM-PLAN.md`

## Stack

Next.js 16 (App Router, TypeScript strict) · Tailwind CSS 4 + CSS-variable tokens · Motion (framer-motion) · SMIL ambient loops · Zustand (versioned localStorage) · Lucide icons · Google Fonts Arabic (Tajawal / IBM Plex Sans Arabic / JetBrains Mono / IBM Plex Sans)

## Folder map

```
src/
  app/                    # single-route platform: page.tsx (URL state ?m=&c=&mode=&step=&lab=), layout.tsx (fonts + bootstrap)
                          # api/explain/route.ts (M76 tutor adapter) · api/feedback/route.ts (M95 beta sink) · audit/ (deterministic probe: scenes + labs)
  components/
    animations/           # shared.tsx (guided toolkit), registry.tsx (scene+content registries), storyboards.tsx
    animations/networking|robotics|python/   # bespoke guided scenes (960×540)
    animations/ambient/   # shared.tsx (SMIL kit), module-ambient.tsx, per-module loops (480×270)
    concept/              # concept-overlay, terminal-frame (player UX), camera-stage, deep-dive, quiz/, tutor-panel (M76), sandbox-panel (M77)
    playground/           # lab-shell, registry (lazy), network-lab, python-lab, robotics-lab (+ labels)
    platform/             # header, hero, journey, footer, analytics-dashboard (M82), feedback-widget (M95), analytics-tracker (M82),
                          # command-palette, glossary-dialog, sw-register
  content/                # types.ts (content model + validators), modules.ts (45-concept registry), seeds.ts, index.ts (server-safe),
                          # ledger-snapshot.ts (generated), networking|robotics|python/ (concept records), quizzes/ (banks)
  hooks/                  # usePlayer (rAF clock)
  lib/                    # i18n/dictionaries.ts, quiz/types.ts, sandbox/types.ts (M77), playground/ (lab meta+types, net/ik/python cores), tutor/types.ts
  stores/                 # platform.ts, sandbox.ts (M77), analytics.ts (M82)
public/
  pyodide/                # self-hosted Pyodide 0.28.3 WASM runtime (staged from node_modules — offline law)
  monaco/vs/              # self-hosted Monaco 0.56 editor (staged from node_modules — offline law)
scripts/                 # ik-oracle.py (numpy IK oracle), sync-ledger.mjs (tutor snapshot), vlm-review.mjs
```

## The Three Laws of Precision (non-negotiable)

1. NO FALSE GEOMETRY — joints on true pivots, nothing stabs through floors, IK math before shipping.
2. NO UNREADABLE LABELS — horizontal, ≥12px (titles ≥16px), contrast ≥4.5:1, never clipped.
3. NO MEANINGLESS MOTION — every moving element maps to a named concept.

## Persistence keys (versioned; bumping requires a migrate fn)

`deepwire-theme-v1` · `deepwire-lang-v1` · `deepwire-progress-v1` · `deepwire-settings-v1` · `deepwire-quiz-v1` · `deepwire-analytics-v1` (M82) · `deepwire-sandbox-v1`

## Progress ledger

| Milestone | Title | Status |
|---|---|---|
| M01 | Project Bootstrap & Repository Foundation | ✅ done |
| M02 | Design Tokens & Dual Themes | ✅ done |
| M03 | Arabic Typography System | ✅ done (open-license stack decision recorded) |
| M04 | RTL Foundation & BiDi Discipline | ✅ done |
| M05 | i18n Architecture, Arabic-First | ✅ done |
| M06 | Core UI Primitives | ✅ done (shadcn base + house tokens) |
| M07 | Motion Foundation | ✅ done (tokens, springs 300/20 UI · 200/26 scene) |
| M08 | Guided Animation Engine | ✅ done (toolkit, usePlayer, terminal frame, exclusive steps) |
| M09 | Ambient Loop Engine | ✅ done (all five SMIL laws by construction) |
| M10 | Camera & Orbit Stage | ✅ done (pan/zoom/orbit/hints/reset) |
| M11 | Icon System | ✅ done (Lucide via registry wrapper conventions) |
| M12 | Content Architecture | ✅ done (model, 45-concept registry, placeholder storyboards) |
| M13 | State & Persistence | ✅ done (4 stores + quiz, versioned, SSR-safe) |
| M14 | Accessibility Foundation | ✅ done (focus-visible, aria-live narration, keyboard map, reduced-motion) |
| M15 | Testing & Audit Infrastructure | ✅ done (Playwright deterministic audits: bounds 2px tol + pairwise text-overlap 5×5 + settle + page-error, `/audit` probe route, `bun run audit`; 6 flagship scenes × AR/EN × 312 states = 0 violations) |
| M16 | Landing Page & Hero | ✅ done |
| M17 | App Shell & Header | ✅ done (tabs, rings, toggles, drawer) |
| M18 | Language Switcher ع/EN | ✅ done (dir flip, metadata, no-flash bootstrap) |
| M19 | Journey & Phases UI | ✅ done |
| M20 | Concept Cards with Ambient Previews | ✅ done (lazy mount, useInView once) |
| M21 | Concept Overlay Architecture | ✅ done (deep-linkable, Esc-closable) |
| M22 | Guided Player UX | ✅ done (segmented seek, speed, narration, aria-live) |
| M23 | Loop Mode UX | ✅ done (∞ badge, loop description panel) |
| M24 | Camera & Orbit UX Integration | ✅ done |
| M25 | Deep-Dive Content Sections | ✅ done (4 sections, Arabic type laws) |
| M26 | Prev/Next Navigation & Deep Links | ✅ done (module-scoped, RTL keyboard, history) |
| M27 | Progress Tracking System | ✅ done (local, rings, card checks) |
| M28 | Search & Command Palette | ✅ done (cmdk + Radix Dialog; searches 3 modules + 45 concepts + 266 key terms AR/EN; Arabic-aware ranking filter exact>prefix>word>substring with diacritic/alef/ya normalization; side panel anchored inline-start = right edge in RTL, slide-in via CSS-var keyframes; ⌘K/Ctrl+K; mirrored chevrons; layer-stack guard so Esc closes only the top dialog; browser-verified AR+EN) |
| M29 | Glossary & Terminology System | ✅ done (all 266 key terms from 45 concepts grouped by module; search + module filter pills; AR: Arabic definition first + Latin original in parentheses as .lat-token LTR island — computed dir verified; EN: Latin term leads; source-concept chip deep-links the overlay; browser-verified AR+EN) |
| M30 | Quiz System | ✅ done (3 types, grader, feedback, retry) |
| M31 | عنوان IP | ✅ done (bespoke interactive scene + loop + quiz) |
| M32 | DNS | ✅ done (resolution chain + loop + quiz) |
| M33 | المنافذ (Ports) | ✅ done (bespoke: 3-program packet delivery, 16-bit player-clock counter, well-known doors wall, socket pair, INTERACTIVE dispatch sandbox; loop: causal port-door flashes) |
| M34 | عنوان MAC | ✅ done (bespoke: two-cards IP-flip, six hex pairs × exact 8-bit expansion via verified constants, OUI/serial split, LAN delivery + hop rewriting, Wi-Fi randomization; loop: factory stamp typing effect) |
| M35 | الحزم (Packets) | ✅ done (bespoke: Liang–Barsky diagonal-clipped dissolve, magnifier anatomy, 3-path router cloud, scattered-arrival reordering, loss→timeout→retransmit; loop: convoy with router at exact cubic Bézier midpoint) |
| M36 | NAT | ✅ done (bespoke: one public card, struck private chips, before/after translation cards, 4-lane staggered replies, unsolicited bounce; loop: causal color-swap handoff at the gate) |
| M37 | DHCP | ✅ done (bespoke: empty ID card, 0.0.0.0→255.255.255.255 broadcast header, bundle line-by-line, causal REQUEST→ACK shared timeline, lease bar with T1; loop: full DORA causal chain) |
| M38 | نموذج OSI | ✅ done (bespoke: 7-floor tower, upper/lower callouts, encapsulation onion with exact ring geometry, decapsulation peel; loop: elevator with computed floor-pulse phases) |
| M39 | تقسيم الشبكات | ✅ done (bespoke: broadcast chaos, bit-borrow divider landing exactly between cells, arithmetic panel, .0/.63 reserved bar, 4-neighborhood map; loop: mask sweep /24→/26 re-blocking) |
| M40 | الموجِّه مقابل المبدِّل | ✅ done (bespoke: port-lit delivery, learning MAC table, broadcast flood + fence, default-gateway routing table, home-router anatomy; loop: unicast vs contained-broadcast fence) |
| M41 | TCP vs UDP | ✅ done (causal handshake + loop + quiz) |
| M43 | HTTP/HTTPS | ✅ done (bespoke: GET /weather request, 200 response streaming, 4 verbs on service counter, status stamps + family bar, TLS sealed envelope with geometric scrambled bytes; loop: sealed-envelope cycle) |
| M44 | TLS | ✅ done (bespoke: ClientHello with real suites, chain-of-trust site←intermediate←root, ECDHE g^ab panel with blind tap, AES-GCM session, causal Finished×2 + 1-RTT; loop: 1-RTT handshake cycle) |
| M45 | جدار الحماية | ✅ done (bespoke: single-gate brick wall, top-down rule scan first-match-decides, stateless reply stopped, stateful ledger + fake reply, deny-bin default; loop: causal pass/drop verdicts) |
| M75 | VPN | ✅ done (bespoke: exposed road with snoop eye, nested packets, no-gap encryption band, gateway unwrap + mirrored reply, Remote-Access + Site-to-Site map; loop: wrapping conveyor) |
| M46 | ما هو الروبوت؟ | ✅ done (timeline scene + loop + quiz) |
| M47 | القوانين الثلاثة | ✅ done (bespoke: 1942 pulp cover with pulsing date, priority-ladder law bars with cascade arrow, player-clock-driven Speedy equilibrium orbit, caged arm + ISO 10218 e-stop, cobot force gauge under ISO/TS 15066 limit; loop: Speedy's eternal orbit with alternating Law2/Law3 force pulses) |
| M49 | ستة عقود (Timeline) | ✅ done (bespoke: 1961 hydraulic Unimate with pulsing hose, Stanford Arm + SCARA panels with electric-motor glyph, AIBO wag + Furbys living room, Roomba survey path docking + 1M counter, Baxter/Atlas/Optimus vignettes; loop: cursor sweep lighting milestones at exact arrival phases) |
| M50 | روبوتات الخدمة | ✅ done (bespoke: fenced factory vs open street split, Roomba zigzag + 40M counter, Starship sidewalk delivery + Snoonu Doha alley, da Vinci teleop OR with millimeter arms, service-vs-industrial sales curves; loop: service cart parking at 4 stations via windowed keyPoints) |
| M51 | الأسئلة الثلاثة | ✅ done (bespoke: swinging pose estimate on the building map, lidar point-cloud scan assembling, A*-lit candidate path with waypoints, interlocked position↔map→plan cycle, Waymo + Perseverance twin scenes; loop: question-ring with exact ring-fraction station holds) |
| M52 | ارَ–فكّر–تحرَّك | ✅ done (bespoke: pure eye→chip→motor cycle, open-loop collision with severed feedback, stepT-driven error-bar convergence, Hz ladder 5/50/8k, vacuum+drone+cobot one-loop; loop: signal circulating the triangle, nodes lighting on arrival) |
| M53 | الإدراك (Perception) | ✅ done (bespoke: five sensor panels on one world, power/blindness table, quantized-noise double wall measurement, Kalman funnel fusion with shrinking uncertainty, raw-cloud→landmark feature extraction; loop: sweeping scan beam with phase-locked point pulses) |
| M54 | تحديد الموقع | ✅ done (bespoke: known-map-over-unknown-corridor, player-clock odometry drift trail, GPS indoors blocked + error explosion, stepT-driven particle-cloud convergence, AMCL node with live pose readout; loop: breathing particle cloud — scatter/converge around a still robot) |
| M55 | الإدراك العالي والتخطيط | ✅ done (bespoke: REAL A* and BFS expansion orders computed in integer math at module load — deterministic + hydration-safe, heuristic beacon comparison, reactive reflex bypass, rewritten behavior tree with failure fallback; loop: A* wavefront with per-cell index-phase pulses + path dots) |
| M56 | الوسيط ROS | ✅ done (bespoke: crossed-wire chaos → ROS fabric bus, typed-message topic channels (LaserScan/OccupancyGrid/Twist), service request/reply handshake, hot lidar→simulator node swap with subscribers unaffected; loop: publisher messages riding the bus tapping subscribers at exact crossing fractions) |
| M57 | الأنظمة الموزعة | ✅ done (bespoke: one-robot timer shortfall, fragile link with mid-flight message loss, central-server star death freeze, boids swarm 3-rule panel, vote convergence to crowned leader; loop: BFS-ring gossip spread, monotonic knowing glow) |
| M58 | الشفافية | ✅ done (bespoke: system across 3 machines, identical local/remote call shapes with = badge, addresses vanishing behind logical names, marshal→channel→unmarshal backstage, latency→disconnect TimeoutError; loop: two identical calls above the veil, channel stutters below) |
| M59 | قابلية التوسع | ✅ done (bespoke: serene 1-robot setup, quadratic meter with exact N(N−1) counts, discovery hello-storm, raw-vs-compressed bandwidth columns, coordinator queue growth; loop: mesh filling to exact N(N−1)/2 link counts then tamed into a hub star) |
| M60 | معمارية الأنظمة | ✅ done (bespoke: three-places mind question, NOS three-OS boundaries, DOS one-logical-OS band with migrating proc, robot service board + handshake glyph, subsumption layers with center-aligned suppression arrows; loop: client-server handshake era alternating with bottom-up subsumption pulses) |
| M61 | المتغيرات | ✅ done (interactive sandbox + loop + quiz) |
| M62 | الأنواع | ✅ done (bespoke: value-worn type badges, doubling cascade with silent overflow monitor, 0.1+0.2 machine with the 17-digit tail, sealed connected-Arabic word with codepoint ruler, dynamic name-flip with sinking old value; loop: badge conveyor — badges ride values, never the name) |
| M63 | العمليات | ✅ done (bespoke: four arithmetic tiles, 7-apples-on-pair-plates floor/remainder, 2**10 ladder + comparison gates, and/or/not gate board, dual evaluation trees 14-vs-20; loop: operator machine — operands roll in, gear spins, results pop out) |
| M64 | الشروط | ✅ done (bespoke: score>=90 lamp fork with live value, if-executes/else-leapt-over flow with memory sync, if/elif/else waterfall with per-row verdicts, indentation-ruler nesting, ternary balance scale; loop: token at the fork, lamp verdicts gate the lane) |
| M65 | الحلقات | ✅ done (bespoke: bead-wire with player-clock item pointer + accumulating console, range(5) faucet with excluded bound gate, while lamp-first loop machine, continue-leap/break-wall track, no-break else verdict; loop: highlight window walking the chain, item/output panels in lockstep) |
| M66 | الدوال | ✅ done (bespoke: named machine with def≠run badge, argument into fresh stack frame, return ribbon + dimmed dead line, global/local scope wall with default fill, glowing docstring + help(); loop: call→execute→return cycle with frame glow and spinning gears) |
| M67 | القوائم | ✅ done (bespoke: zero-indexed shelf, dual positive/negative addressing rails with jump arrows, append/pop len transitions, slice window with excluded right gate, comprehension conveyor n→n**2; loop: shelf breathing 3→4→3 with synced len readout) |
| M68 | القواميس | ✅ done (bespoke: labeled-drawer cabinet, hash-jump direct access vs list scan, [] KeyError vs .get fallback twin panels, insertion-order arrival stamps, dict comprehension; loop: key leaps through the hash gate straight to its drawer) |
| M69 | المجموعات | �️ done (bespoke: dissolving duplicate, add/discard slot glow, venn union merge, intersection lens with fading non-shared, in-race O(n) scan vs O(1) jump; loop: two circles breathing — lens glows for &, union for |) |
| M70 | الصفوف | ✅ done (bespoke: ice-locked frozen tuple with rejected mutation, read-vs-write twin panels, pack→freeze→unpack boards, a,b=b,a crossing arcs with intermediate tuple note, tuple-as-dict-key through hash gate vs list rejection; loop: single-file packing queue, ice glaze, hop-out unpack) |
| M71 | الكائنات OOP | ✅ done (bespoke: drafting blueprint with drawn attributes/methods, __init__ stamping a born instance card, object with attribute/method wings, Drone(Robot) inheritance frame with +fly(), super() up-then-down execution ladder; loop: blueprint press stamping r1/r2/r3 instance cards) |
| M72 | الوحدات | ✅ done (bespoke: file→module transformation, math crate with namespaced access, from-import-as alias chain, __main__ guard direct-vs-imported twin cards, shop/ package folder with __init__.py; loop: symbols flying through the import gate onto the program shelf) |
| M73 | الملفات | ✅ done (bespoke: r/w/a key doors, write() buffer→disk pipeline, three reader grades wired to the file, with-block lifecycle with always-falling close gate, UTF-8 vs mojibake twin panels with byte salad; loop: read head sliding lines, consumed output accumulating, seek(0) rewind) |
| M74 | الاستثناءات | ✅ done (bespoke: halted timeline with traceback card, acrobat falling into flexing except net, four exception-type rows, try→else/except→finally flow with always rail, raise broadcast tower; loop: error ball drops, net flexes, recovered dot rolls on) |
| M71.1 | Ambient loop localization (Step 4 visual audit) | ✅ done (all 26 wave loops render teaching prose in the platform language via new `ambText(lang, ar, en)` primitive + `AmbientSceneProps.lang` wired through concept-overlay, /audit probe, and journey AmbientPreview; code tokens (x = 5, class Robot:, import math, True block) stay LTR Latin by convention; rb-origins «اليوم» now bilingual; rb-scaling counter «عقد: N · وصلات: K» localized; audit-caught: AR chip width overflow in rb-laws → Arabic dual form «القانونان 2 و 3») |
| M71.2 | pulseAnim afterglow-tail fix (Step 4 visual audit) | ✅ done (shared primitive's value mapping held `peak` through keyTime `e` and faded across [e, 1] — every pulse left a half-cycle afterglow (stray parked dots, lingering captions at wrong phases; deterministic proof: rep dot opacity 8/11 at t=7s in rb-architectures). Fixed to values [rest, rest, peak, rest, rest] — fall now completes at `e` exactly as documented; verified per-second sampling: req visible only [0.66, 1.98]s, rep only [4.18, 5.50]s) |
| M71.3 | py-oop press choreography fix (Step 4 visual audit) | ✅ done (ram stamped the empty belt 0.4–0.55s before each card arrived, flash ring lingered 0.66s over the departing card crossing its text, r=30 ring crossed «battery = 100»; rewritten with ONE segment-constant timeline: card stops under press [seg0+0.10, seg0+0.17], ram descends [seg0+0.10, seg0+0.12], impact spark at contact + amber border flash (never crosses text), attributes stamp at seg0+0.155, card departs at seg0+0.17 — all 3 cards exactly synchronized, drift eliminated) |
| M71.4 | rb-scaling build pacing + rb-architectures label fixes | ✅ done (mesh dots appeared over 40% of cycle leaving ambient cards near-empty for the first 6s → compressed to full mesh by τ=0.26; «server/خادم» label moved off the service-board lines; «client/عميل» label raised to clear the inner panel border) |
| M76 | المساعد الذكي — AI Tutor | ✅ done (provider-agnostic /api/explain adapter — z-ai provider + deterministic lesson fallback, 45s timeout; prompt carries the FULL AGENTS.md ledger (generated snapshot), the concept content model, keyTerms vocabulary lock, live stepIndex+mode context; TutorPanel side sheet with live context chip mirroring the player state, T-key toggle, quick prompts, honest offline badge; smoke-tested with real Arabic answers) |
| M77 | Interactive Sandbox Framework | ✅ done (declarative SandboxSpec: range/toggle/text/select + actions, coerced on read; deepwire-sandbox-v1 store — params persist, actions as monotonic counters; SandboxPanel camera-stage overlay above the transform layer; LabShell/LabFrame + ?lab= deep-links + header dropdown) |
| M78 | مختبر الشبكات — Network Playground | ✅ done (REAL logic: exact 32-bit IPv4 parse (strict dotted-quad, no leading zeros), longest-prefix-match, RFC1918 martian drop, ARP timeout for unknown hosts, TTL accounting — planJourney pure; stage renders the plan: packet pill with inline TTL, router lookup bubbles, outcome stamps (below-device law for the top row), label-yield; controls with 7 presets + live validation, R1 routing table highlight, replaying event log; 7 scenarios × 9 phases × 2 langs = 126 audit states, 0 violations) |
| M79 | ملعب بايثون — Python Playground | ✅ done (REAL CPython via self-hosted Pyodide/WASM — npm module unbundlable, script-tag loader from /pyodide; sys.settrace line tracer with 400-step infinite-loop guard; CPython ast module builds the structure graph (acorn/babel parse JS, not Python); xyflow memory panel: stack frames → names → heap values with converging alias edges; Monaco editor self-hosted at /monaco/vs; per-step console replay; 3 programs × 5 phases × 2 langs = 30 audit states, 0 violations) |
| M80 | ملعب الروبوتات — Robotics Playground | ✅ done (numpy IK oracle — scripts/ik-oracle.py, 94 fixtures incl. boundary ring + unreachable cases; TS solver verified BIT-IDENTICAL: 0.0 rad diff, max FK error 4.5e-14; draggable target with live law-of-cosines panel + FK round-trip Δ=0.000 shown to the learner; elbow up/down, φ auto-radial/manual, reach envelopes as truth circles; 6 targets × 2 elbows × 2 langs = 24 audit states, 0 violations) |
| M81 | Phase F audit gate (labs) | ✅ done (in-page-audit-html.js: visible-ink HTML text rects (clip-aware via Range∩clip-ancestor), nested SVG leaves with stroke expansion, visual boxes; run-lab-audit.mjs: fresh page per state, honesty gate data-lab-ready; TOTAL 184/184 states 0 violations; VLM visual verification 16 shots AR+EN — audit-caught fixes: wire-label corridors, label-yield law, packet pill inline TTL, bearing numbers removed, stamp below-rule, indented AST tree) |
| M83 | PWA + offline platform | ✅ done (manifest.webmanifest Arabic-first RTL + lab shortcuts; sw.js: shell precache, cache-first for immutable chunks + vendored /pyodide +/monaco (36MB WASM warms on first lab visit), SWR brand/ledger, network-first navigations + static /offline fallback, versioned purge on activate; SwRegister production-only post-paint; AGENTS.md mirrored to /ledger/AGENTS.md; PROVEN: tests/pwa-offline.mjs — landing + concept overlay + fallback all serve offline; tests/pyodide-offline.mjs — REAL CPython executes offline from SW cache after one online warm-up) |
| M84 | SEO + share cards | ✅ done (/concept/[id] generateStaticParams × 45 SSG pages, per-concept Arabic-first OG/Twitter + canonicals; server-rendered crawler brief (overview, keyTerms, lesson plan) hidden for JS visitors via pre-paint data-js flag + [data-js] CSS law; sitemap.ts 46 URLs; robots excludes /audit; brand assets: icons 192/512/maskable/apple-touch + 1200×630 OG rendered in Chromium with the platform webfonts (pixel-true Arabic shaping), VLM-verified) |
| M85 | Performance diet (initial route JS) | ✅ done (714KB → 173.0KB gz, −76%, budget <200KB MET; lazy-registry.tsx per-concept code splitting with module-level stable React.lazy + hover/focus prefetch; search catalog precomputed (gen-search-data.ts → search-data.ts, 266 terms); palette/glossary/overlay/LabSurface behind next/dynamic + idle warm-up; landing de-framered → CSS motion system (.dw-* + useReveal); header LabsMenu hand-rolled → Radix evicted from eager graph; font weight census trim; polyfill chunk is noModule (never fetched by modern browsers); tests/lazy-registry.test.mjs enforces eager/lazy parity) |
| M91 | Core Web Vitals | ✅ done (tests/vitals.mjs, 4× CPU throttle + unthrottled: LCP 0.27–1.02s (<2.5s), CLS 0.0000–0.0002 (<0.1), INP-eligible worst event 80–120ms unthrottled (<200ms) — all three budgets green) |
| M93 | Cross-viewport QA matrix | ✅ done (tests/qa-matrix.mjs: 35 shots — 390/768/1280 × paper/terminal × ar/en across landing, journey, overlay, deep-dive, network lab, palette, glossary; ZERO horizontal scrolls programmatically; VLM-reviewed — terminal=paper duplicate was a harness bug (zustand persist version: 1 vs injected 0), theme injection fixed; verified false positives: fold-edge crops, tutor FAB, dark-theme stage "empty" claim (21 SVGs live), LTR lat-token islands; real finding: lab stage labels small at 390px — camera-stage pinch-zoom is the designed answer) |
| M85.1 | SWC orphan-tempvar law | ✅ done (SWC codegen drops the `var _ref` hoist when optional-chain + nullish coalesce sit inside JSX ternaries/props or loops — produced "ReferenceError: _ref is not defined" in prod (overlay ConceptNav, python-lab console, network-lab ttlNow). ALL 8 sites rewritten SWC-safe; chunk scanner proves ZERO orphan temp vars bundle-wide; LAW: never write `x?.y ?? z` inside JSX — compute a const first) |
| M82 | Learning analytics dashboard | ✅ done (local-first, zero telemetry: src/stores/analytics.ts (zustand v1 persist) tracks concept opens, quiz attempts/passes, visibility-aware module seconds (10s ticks, hidden tab accrues zero, concept>lab>tab attribution), tutor sessions/asks, 14-day daily stats; AnalyticsTracker mounted on the page; dashboard overlay = custom SVG charts (NO chart library — budget law): 4 hero stats, module progress bars, time bars (label+unit inside bar), quiz pass-rate rows, tutor usage, 14-day activity mini chart, honest empty state, reset; AR/EN dictionary sections; opened via header button (≥sm), mobile drawer, ⌘K palette action; all data-bearing text uses --ink-2 (AA: 6.9:1 paper / 7.4:1 terminal — the VLM-caught ink-3 AA failure fix); phase-h-smoke: 31 checks ALL PASS) |
| M95 | Beta feedback instrumentation | ✅ done (feedback-widget.tsx: FAB at bottom-START (tutor owns END), z-[60] so beta notes are reachable from INSIDE concept overlays; steps aside (hidden) while palette/glossary/dashboard own the screen; slide-out panel: 6 category chips AR/EN, optional note (2000 char cap), auto-attached context chips (conceptId, step, mode (route.mode ?? defaultMode — mirrors overlay resolution), theme, viewport, url, UA) + /api/feedback route: category enum validation, bounded pass-through context, structured console.log sink (swap in a DB by replacing one function); server log verified to capture full records; API rejects garbage 400) |
| M85 (Phase H) | CI/CD + deployment config | ✅ done (.github/workflows/ci.yml: bun install --frozen-lockfile (repo lockfile is bun.lock — npm ci impossible) → ESLint → tsc (tsconfig.ci.json excludes env scaffolding examples/skills) → build → bundle-budget gate (measure-initial-js.mjs) → prod smoke → FULL 2340-state audit → 184-state lab audit + artifact upload of reports; audit IS part of CI — a 2px regression never ships; vercel.json: fra1 region, immutable /pyodide +/monaco caches, no-cache sw.js/manifest/ledger; SW bumped v1→v2 (fresh caches per deploy); .env.example documents NEXT_PUBLIC_SITE_URL (production OG/canonical/sitemap driver)) |
| M86–M90, M92, M94, M96–M100 | Phase G remainder (i18n SEO variants, billing, e2e suites, packaging automation) | 🔜 later |

## Content authoring laws (M12.5)

- Modern Standard Arabic (فصحى مبسّطة), warm second-person plural.
- Latin term parenthesized on first use: «تحديد الموقع (Localization)». Latin tokens never translate.
- Overview: exactly 3 paragraphs × 3–5 sentences. realWorld: exactly 3 facts. Steps: exactly 5.
- Western digits in technical numbers. Arabic punctuation (؟ ، ؛) in Arabic prose.
- Analogies from daily Arab-world life where natural.

## Ambient loop laws (M71.1–M71.2)

- **Loops localize teaching prose.** Every ambient loop takes `{ lang }` (AmbientSceneProps) and renders prose captions via `ambText(lang, ar, en)` — English sentences inside AR loops are a localization defect. Code/protocol tokens (`x = 5`, `class Robot:`, `import math`, `ClientHello`, `True block`, chemical symbols like `Se`) stay LTR Latin by convention.
- **AR text width ≠ EN text width.** Arabic captions/chips must be re-audited after localization — the audit bounds check catches rect overflow (rb-laws chip), but manual check for tight margins.
- **`pulseAnim(start, rise, fall, peak, rest)` rises over `[s, p]`, falls over `[p, e]`, rests `[e, 1]`.** Never reintroduce a value mapping that holds peak through `e` — that recreates the half-cycle afterglow tail (M71.2 bug class).
- **Choreography must derive from shared segment constants.** Independent per-element timelines drift (py-oop M71.3 bug class: ram stamped the empty belt). One constant set → all element keyTimes.
- **Flash/pulse geometry must not cross text at any frozen phase.** Rings centered on text-bearing cards will sweep through title/attribute bands at some radius; use border flashes + contact sparks instead.

## Launch & packaging laws (Phase G, M83–M93)

- **Lazy-everything law (M85):** the initial route carries ONLY the shell — scenes, content models, quizzes, palette, glossary, labs, and framer-motion live in per-concept dynamic chunks. Any new eager import on the landing must justify its bytes against the 200KB gz budget.
- **Eager/lazy parity law:** `tests/lazy-registry.test.mjs` must stay green — the lazy registry and the eager /audit registry must agree on every concept (bespoke set, loaders, content parity) or the audit probe lies about what users see.
- **SWC orphan-tempvar law (M85.1):** never write `x?.y ?? z` inside JSX props/children/ternaries or loop bodies — SWC drops the `var _ref` hoist and the code crashes only in production. Compute a const first. The bundle-wide chunk scanner (0 orphans) is the regression proof.
- **Store-version law:** zustand persist stores are all `version: 1` — test harnesses injecting localStorage state must match the version or rehydration silently rejects it (the terminal-theme QA false-alarm lesson).
- **Crawler-brief law (M84):** /concept/{id} pages server-render a full concept brief for crawlers; the pre-paint bootstrap sets `data-js="1"` and `[data-js] .concept-seo { display: none }` hides it for humans. JS-dependent content must never be the only content.
- **Offline-truth law (M83):** offline claims are proven by tests (pwa-offline.mjs, pyodide-offline.mjs), never asserted — REAL CPython must execute offline after one online warm-up, or the plane promise is broken.
- **noModule polyfill awareness:** the 40KB core-js chunk ships `noModule` — modern browsers never fetch it; bundle measurements must exclude it (and never "fix" LCP by measuring the wrong thing).

## Beta-readiness laws (Phase H, M82/M85/M95)

- **Local-truth law (M82):** learner analytics live ONLY in localStorage (deepwire-analytics-v1, zustand v1) — zero telemetry. Time accrues in 10s ticks while `document.visibilityState === "visible"`; a hidden tab accrues nothing. Attribution order: open concept > open lab > active module tab.
- **No-chart-library law (M82):** dashboard charts are bespoke SVG/div primitives with module accent vars — recharts would break the lazy-everything budget discipline and the platform's visual idiom. Any future chart justifies its bytes the same way.
- **AA-ink law (M95):** data-bearing text in NEW surfaces uses `--ink-2` (6.9:1 paper / 7.4:1 terminal). `--ink-3` measured 2.28:1 paper / 3.25:1 terminal — it is DECORATIVE ONLY in new code. (Systemic ink-3 usage in pre-existing surfaces is a documented known item, not silently ignored.)
- **Portal-the-sheet law (M95):** any `position: fixed` element rendered inside the header MUST portal to document.body — the header's `backdrop-blur` is a containing block, which anchored the mobile drawer's `bottom-0` to the HEADER box and rendered it off-screen on phones since M17. Caught only when Phase H tests opened the drawer at 390px.
- **FAB zoning law (M95):** feedback FAB owns bottom-START at z-[60] (reachable above concept overlays); tutor FAB owns bottom-END. The feedback launcher hides while palette/glossary/dashboard own the screen — floating buttons never occlude modal content.
- **CI-audit law (M85):** the deterministic audit runs IN CI on every push — lint → typecheck → build → bundle budget → smoke → 2340-state audit → 184-state lab audit. A visual regression without a failing test is a myth; this pipeline is the proof.
- **calc-spaces law:** Tailwind arbitrary calc values need underscores as spaces (`max-h-[calc(100dvh_-_2.5rem)]`) — `calc(100dvh-2.5rem)` is silently invalid CSS and the rule never applies.

## Playground laws (Phase F, M76–M81)

- **Label-yield law.** When a moving element (packet pill, verdict badge) enters a fixed label's zone, the LABEL yields (opacity 0) — never the moving element. Pure function of (journey, phase): deterministic at every frozen audit state.
- **Moving-element corridors own their band.** Wire CIDR labels sit below horizontal wires and down-right of diagonals; anything floating above a packet rides the wire corridor on diagonals — integrate live values INTO the moving element (packet pill carries proto + TTL inline; no floating badges).
- **NO FALSE GEOMETRY is proven, not asserted.** The robotics solver is verified bit-identical against a numpy oracle (scripts/ik-oracle.py → oracle.json fixtures → tests/ik-oracle.test.mjs), and the lab shows the live FK round-trip error (Δ = 0.000) so the LEARNER can verify it too.
- **Real execution or nothing.** The python lab runs CPython under WASM (Pyodide, self-hosted from public/pyodide — the npm module cannot be webpack-bundled); memory panels replay REAL sys.settrace snapshots. acorn/@babel parse JavaScript, not Python — CPython's own ast module is the only exact Python parser and ships inside the runtime.
- **Async labs pass an honesty gate.** The audit probe waits for data-lab-ready — a lab that never reaches ready is a violation, never skipped.
- **Offline law for vendored runtimes.** Monaco (public/monaco/vs) and Pyodide (public/pyodide) are self-hosted from node_modules — no CDN calls at runtime.
- **The AI tutor is grounded or honest.** /api/explain passes the full ledger snapshot + concept model + step context; on any provider failure it degrades to the lesson content with an `offline: true` flag the UI shows — never a fabricated answer.
- **Top-row stamps go below.** Devices above y≈160 take outcome stamps BELOW (y+84) — the title/hint caption strip owns y<60.

## Visual-fidelity laws (Step 8 — polish pass, 45/45 concepts)

- **Audit-blind filter law:** scene depth/glow uses CSS `filter: drop-shadow` (bounds + settle probes read layout geometry, never filter output) or bounded SVG radialGradient auras. CSS-KEYFRAME GEOMETRY ANIMATION IS BANNED on scene elements — the settle probe never stabilizes. All scene motion stays SMIL (loops, paused/frozen by the audit) or framer-motion (guided).
- **Filter-ambient law:** CSS filters are a single-guided-scene luxury. Ambient card loops (15 visible at once on the journey grid) use gradient/opacity tricks only (Wire2 halo, GlowNode rings) — never filters.
- **Text-never-glow law:** drop-shadow/glow classes apply to SHAPES (rects, pill bodies, glyph groups) — never to text elements (filters smear typography). Chip/AChip glow via rect-only className.
- **SMIL count law:** `values` and `keyTimes` counts must match EXACTLY, else SMIL silently ignores keyTimes (the Ripple bug: ripples grew across the whole cycle). Derive paired lists from the same source (`p.values.split(";").map(...)`), never hand-count. Enforced repo-wide by `scripts/scan-smil.mjs` (241 animate elements: COUNT/SPAN/MONO/SEAM/SPLINES/DASH rules).
- **Seam law:** loop restarts must be invisible — values[0] == values[last] for repeatCount="indefinite", OR the jump hides inside an opacity-0 window (the py-variables drift pattern). dashoffset spans must be exact multiples of the dash period.
- **Spline law:** ambient FK chains and travelers use calcMode="spline" with keySplines ≈ "0.4 0 0.2 1" at UNCHANGED boundary keyTimes — easing changes velocity only, never arrival times (payload/grip windows stay synced).
- **Mod-text law:** base module accents (3.2–4.6:1 on warm black) are for STROKES; text uses `--mod-*-text` (brightened on terminal, identical on paper). Chip/AChip labels route through `modTextSafe()`. ink-3 is decorative-only repo-wide after the 301-fill sweep.
- **DWG-title law:** the engineering mark uses --ink @ 0.8 opacity (ink-2 @ 0.8 measured 4.45:1 — a hair under AA).
- **Audit-exclusivity law:** the full audit runs with NOTHING else on the CPU. Mid-run typechecks/builds starve Chromium workers → settle timeouts → phantom violations (291-storm incident, all disproven in isolation).
- **VLM-claims-need-geometry law:** every VLM clip/overlap claim is verified against getBoundingClientRect math before acting (5 of 8 claims in the pass were hallucinations — disproven with coordinates, not opinions).
