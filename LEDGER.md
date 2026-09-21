# DEEPWIRE عربي — LEDGER (milestone history)

> Split from AGENTS.md per master plan S045. Rows record counts *as of their completion
> date*; live catalog/gate figures live only in `docs/STATUS.generated.md` (generated).
> Full multi-agent session records: `worklog.md`.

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
| M96 | The drones contracts chapter (W1 F1–F2) | ✅ done (the last 27% of the catalog outside the contracts gate came inside: 17/17 drone contracts, 344 clauses at F2 close → catalog-wide 62/62, 344→517 clauses as the clause-kind toolkit grew; family-cycle loopWindows carry the D-010-fixed choreography as receipts; Latin-stable tokens (2:1, 10000 mAh @ 21 A, 2.4/5.8 GHz, ESC 80–100 A) survive BiDi; verifier v2 gained stepMonotonic + readoutEquals with a safe expression evaluator (S074/S075); contracts:lint L1–L7 (S078) and the monotonic-gauge law enforced at authoring AND CI (S082); single source of truth for course numbers + scanner (S076); authoring accelerants: contracts-guide.md (S072) + clause-menu.json 36 templates (S073) — authoring became assembly) |
| M97 | The goldens chapter (W1 F3) | ✅ done (2,232 PNGs / 62 concept dirs / 9 frames per concept under tests/visual/goldens/ (131 MB, S104 schema + completeness lint); glyph-ruler self-test makes the image verify its own determinism (S102, the invention); capture through the audit freeze route with the written-once prelude (S103); pinned renderer + skip-is-honest + unpinned captures can never promote (S101/S115); D-023 — the founding incident of promotion governance: an untagged wrong golden was caught by the instrument itself, reverted in ac1b6d1, and --promote now REQUIRES reason + tag with the PROMOTIONS.md ledger starting honestly EMPTY (S114); drift-rate ritual: 2026-09 = 3 drifted frames, all one story, zero unexplained) |
| M98 | The CI factory chapter (W1 1A–1G) | ✅ done (gates:fast wired + proven (S057/S058/S068); static/build/smoke/visual 9-job graph with asymmetric concurrency and leashes (S141–S147, S163); concept-of-path blast-radius engine with a segment-walking glob the harness itself caught being wrong (S148); fail-open publishing boundary + the ONE coverageMeta block (S149); provable slicing — dns,tls = 296/296 manifest-derived states (S150); PR strategy changed ∪ 12.5% seeded stratified sample (S151); nightly responder state machine, red twice = flake law (S152); THE MUST-FAIL CORPUS catch-rate 10/10 (S164); pipeline dry-run measured: PR ≈6 min vs 25 bar, nightly ≈55 vs 60 (S170)) |
| M99 | The scaffolder chapter (W1 1H, S171–S173) | ✅ done (new-concept.ts emits contract template + clause-menu sidecar pre-filtered by module + per-concept checklist from ONE shared builder (S171); guide–tool convergence enforced mechanically by docs-lint — every documented flag must exist in the tool's --help, mutation-proven (S172); docs/checklists/{id}.md ×62 rendered deterministic and wired into the freshness gate — the process became a per-artifact document instead of a memory exercise (S173)) |
| M86–M90, M92, M94, M96–M100 | Phase G remainder (i18n SEO variants, billing, e2e suites, packaging automation) | 🔜 later |

---

## W0 retro — the honest friction note (S070, 2026-09-19)

**What took longer than expected:**

1. **The environment bit back three times.** The sandbox reaps background processes
   spawned naively (double-fork `setsid` fixed it); the first dev compile of `/` takes
   ≈118 s (health checks must allow ≥120 s); and the pre-commit hook OOM'd the 4 GB
   cgroup linting vendored Monaco bundles while the canonical audit ran (L2). None of
   this is in any plan's estimate; all of it is now in DISCOVERED/MISTAKES.
2. **The canonical audit ran three times before it counted.** Attempt 1/2: wrong port
   (runner default `:3000` dev vs the `:3100` standalone convention — D-008) and a
   server lost to memory pressure mid-run → 2,791 harness-error "violations". Attempt 3:
   68 minutes, clean, 0 violations. Lesson landed as law: canonical audits pin
   `AUDIT_BASE_URL=http://localhost:3100` and run with nothing else on the CPU.
3. **Two evidence near-losses in one session** — one from the transfer itself (no `.git`),
   one self-inflicted (cleanup glob, D-006). The S003 tarball + git commits paid for
   themselves within the hour. The drills (R1–R3, S065) are no longer theater.

**What the machine caught that eyes had missed:**

- The very first run of `collect-counts` exposed the 310-vs-298 quiz rot (D-007).
- The first-ever scan-smil exposure of the drones set surfaced 10 real seam cuts (D-010)
  — the exact F2/F11 class the plan predicted, now with a named worklist for W3.

**What was adapted, not executed as written:** S001/S002 (history lost in transfer —
fresh baseline + tags), S017/S041–S044 (no remote/credentials — local tiers + runbooks,
WAITING-HUMAN), S035/S038 (no PR surface yet), S014 (ran on the working tree = HEAD
build, with the SHA recorded by the runner itself).

**Credibility arithmetic:** 24 commits, 35 plan boxes ticked with evidence, 10 findings
honestly red (drones seams, goldens lost, vulns recorded), 5 ADRs + 2 runbooks prepared
for the human, 1 canonical 0-violation audit on a named SHA. The wave exit is deferred,
not faked: `baseline-clean` lands when D-010 triage turns `scan-smil` green.

| W0 exit | baseline-clean tag | ✅ done (2026-09-20: D-010 triage — all 10 drones SMIL seams fixed with law-faithful choreography (windowed resets, draw→hold→erase routes, beam rebound beat), scan-smil 0/364; D-011 instrument fix — concept-manifest generator made deterministic after the freshness gate caught its false-positive mode on first live run (also caught: stale search index missing all drones terms +1,126 lines, public LEDGER mirror 36 lines behind); gates:fast green end-to-end on clean tree; tag baseline-clean — Wave 0 CLOSED) |

| Diet | S051–S056 quarantine diet | ✅ done (2026-09-20: 50 dead deps + 47 scaffold files removed with per-package evidence (docs/plan/diet-plan.md); node_modules 1.3G→1.1G; freshness gate caught stale search index + LEDGER mirror on first live run; D-011 instrument fix; ESLint no-restricted-imports tripwire keeps the dead dead) |

| W1 F2 | Drones contracts 17/17 | ✅ done (2026-09-20: the last 27% of the catalog outside the contracts gate is inside — 62/62 concepts, 344/344 clauses; family-cycle loopWindows carry the D-010-fixed choreography as receipts; next-auth/prisma criticals eliminated at root during the S051–S056 diet) |
