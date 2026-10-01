# AMBIENT CENSUS · drones — all 17 loops in src/components/animations/ambient/drones/

Bar: **networking ambient loops** (the quality bar per ULTIMATE-VERSION UI).
All 17 drone loops already sit on the sanctioned platform engine — `Amb`
(480×270 svg, ambient/shared.tsx:102+), `Timed` windows, `pulseAnim`
full-loop keyTimes, `FlowDot`/`Wire2`/`PhaseDot`/`GlowNode`, `ALbl`/`AChip`
— and every loop declares `DUR = 12` (12 s cycle) with W3-B / S294 / S295 /
D-010 seam-fix comments visible in-source. Every loop is bilingual through a
`dr-<id>-loop-texts.ts` pair (AR truth + EN mirror) consumed via
`<Amb title={labels.title}>` — **zero `Amb title="…"` EN prose literals**
(the py-era defect pattern: 0/17 here vs 14/14 in python pre-fix).

| # | loop | purpose (one line) | visual elements | cycle timing | texts source | quality flags |
|---|------|--------------------|-----------------|--------------|--------------|---------------|
| 1 | dr-anatomy-loop | five systems glow one-by-one around the airframe | AirframeGlyph (4 counter-rotating rotors), 5 SystemRing chips, spokes, verdict chip | 12 s; chips at i·0.19 fifths; rotors 2 s | loop-texts (7 keys) | clean; chips 92×28 at 11.5 px ALbl — small at 390 |
| 2 | dr-types-loop | family album: multirotor → fixed-wing glide → VTOL morph | 3 Timed thirds, bobbing quad, windowed glide + lift arrow, wing-emergence crossfade | 12 s; thirds 0/.33/.36-.66/.69-1; rotors 2 s/1.5 s | loop-texts (4) | D-010 windowed glide notes; dense hand-built paths; VTOL arrow static |
| 3 | dr-radio-link-loop | two antennas trade waves: commands climb, data descends, bands chip | GroundMast + AirMast (3 s bob), 6 LinkWaves arcs (down cyan / up amber, pulseAnim anti-phased), 2 payload dots hopping (2.4 s), 2.4/5.8 GHz chips | 12 s; arcs one full-loop window each; hops 2.4 s ×5 | loop-texts (5) | EN literals: "2.4 GHz"/"5.8 GHz" (:105-106); W3-B rework comment (:48-52) — the module's seam-repair exemplar |
| 4 | dr-quad-dynamics-loop | hovering quad, counter-rotating rotors, breathing throttle arcs | QuadAirframe on 7-point spline drift, CounterRotors, ThrottleArcs, ALT chip | 12 s; drift spline; arcs 3 s; rotors 2+i·0.35 s | loop-texts (1) | EN literals in .tsx: "ALT 120 m" (:30, **120 m UNVERIFIED**), "CW / CCW" (:82), "M1·M3 — M2·M4" (:87); rotor durs 2.0/2.35/2.7/3.05 don't tile 12 (loop-level spin, seam-safe since 360°≡0°) |
| 5 | dr-four-forces-loop | breathing lift over a wing in fast/slow streams | WingAirfoil, StreamField (4 fast cyan / 3 slow gray FlowDots), LiftVector windowed breath, ForceQuarter labels | 12 s; FlowDots 3 s/6 s (tile ✓); lift pulse 0.08-0.4 | loop-texts (5) | S294/S295 seam-law compliant; force labels pair-swap only (drag/weight never drawn as vectors) |
| 6 | dr-sky-conditions-loop | sun heats → density columns breathe → wing lift follows | SunGlyph (rays y2 pulse), 8 DensityColumns (height/y/opacity, begin (i%3)·0.12), 2 lift arrows, thin/dense verdict chips | 12 s; columns full-loop; sun 4 s | loop-texts (5) | clean; column begin offsets preserve phase across seam (0.24 s grid divides 12) |
| 7 | dr-brushless-loop | stator coils fire A→B→C while the magnet bell spins | RotorMagnets bell (720°/12 s), 6 StatorCoils in 3 phase groups, 3 PhaseWires sequenced, no-contact chip | 12 s; coil groups at 0.04/0.36/0.68 | loop-texts (2) | S088 stable classes phase-wire-A/B/C; "A"/"B"/"C" literals (terminology) |
| 8 | dr-esc-pwm-loop | PWM duty breathes 25↔75% as the rotor spins up/down | PulseTrace (path d morphs between two duty waves), SpinRotor (0→8640° eased ladder), EscChip, DUTY labels | 12 s; rotor keyTimes 0;.2;.4;.5;.6;.8;1 | loop-texts (1) | EN literals: "ESC → PWM" (:35), "DUTY 25%" (:59), "DUTY 75%" (:64); d-morph values computed from `wave()` helper — static-gate-invisible but seam-exact (first==last) |
| 9 | dr-propulsion-choice-loop | balance beam tips, settles at the 2:1 law, holds, rebounds | BalanceBeam (rotate 7→−6→0 hold→7), pans + weight blocks, ThrustGauge needle (−42→36→0), "2:1" chip | 12 s; D-010 rebound 0.7→1 | loop-texts (3) | clean; weight/thrust labels carry ≈2 kg / ≈4 kg (receipted) |
| 10 | dr-battery-loop | six cells fill in sequence, mAh/C/S chips pulse, capacity-weight seesaw | PackCells (3.7 V labels), RatingChips (mAh·C·S), SeesawLine rotate ±9° | 12 s; cells t0=0.04+i·0.075; chips 0.06/0.38/0.7; seesaw 6 s | loop-texts (7) | "3.7" cell labels receipted (course-constants); seesaw period 6 s tiles ✓ |
| 11 | dr-flight-time-loop | a battery drains under a turning minute hand; guaranteed half lit | FlightClock hand (360°/12 s), FuelBar width 320→0 across the cycle, SafeHalf outline + labels, "10000 mAh · 21 A" chip | 12 s | loop-texts (4) | EN literal "10000 mAh · 21 A" (:23, receipted values); drain resets at wrap by design (drain = the loop) |
| 12 | dr-power-grid-loop | power convoy battery→PDB→four ESC branches, one per quarter | MainLine FlowDots, PdbNode pulse, EscBranches PhaseDot travel + arrival pulses, "LiPo 6S" label | 12 s; ESC i fed at i·0.25 | loop-texts (1) | EN literals: "LiPo 6S" (:30), "PDB" (:46), "ESC1-4" (:62); Wire2 durs 3/4/5/6/7 mixed — dash flows are loop-level (seam-safe pattern) |
| 13 | dr-flight-controller-loop | sensors orbit the pulsing FC core, one flashes per sixth | OrbitRing dashes + riding dot (animateMotion), FcCore GlowNode, 6 SensorChips (GYRO/ACCEL/BARO/MAG/GPS/ASPD), reading threads | 12 s; chips at i/6; dot one lap/cycle; ring dash 6 s | loop-texts (1) | EN literals: SENSORS array (:22), "FC" (:52); animateMotion on an A-arc path (seam-exact by construction) |
| 14 | dr-rc-chain-loop | one command pulse rides Tx→Rx→FC→ESC→motor; telemetry returns below | Wire2 chain lane (6 s), AirWaves arcs (2/2.4/3 s), ChainRow arrival pulses at .0/.27/.52/.77, motor spin, CommandDot + TelemetryReturn FlowDots, CMD/GPS DATA labels | 12 s | loop-texts (1) | EN literals: "Tx/Rx/FC/ESC" (:24-28), "CMD" (:89), "GPS DATA" (:92); W3-B tiling comments exemplary |
| 15 | dr-control-modes-loop | three command sources take turns, each with its arrow + halo color | SourceRow chips (RC/GCS/CODE) at thirds, per-third Timed arrows with animateMotion riders, CycleQuad (rotors always spinning), 3 color halos | 12 s; thirds i/3 | loop-texts (1) | EN literals: "RC"/"GCS"/"CODE" (:24-28 — mode identifiers); animateMotion riders dur 4 s inside Timed windows |
| 16 | dr-gcs-loop | drone rides its planned route around the no-fly zone, RTL draws home | MissionPath draw→hold→erase (D-010), 4 waypoint dots born/buried in-cycle, NoFlyZone 3 s breath, DroneIcon animateMotion with keyPoints hold+fade, RtlLine windowed draw, home marker, mission/RTL chips | 12 s; route draw 0→0.6, hold to 0.9, erase | loop-texts (4) | EN literal "RTL" (:96 — command name); S098 loopClearance class on marker; waypoint `<animate fill>` pair is a static no-op (:47 — dead attribute, values equal) |
| 17 | dr-build-to-fly-loop | systems light in build order (power/prop/control/comms), then rotors spin | SystemStack 4 blocks at quarters, LinkWaves arcs (3 s/4 s), AirframeGlyph rotors 1.5 s, "ready" chip in last quarter | 12 s | loop-texts (6) | numbering "1..4" under blocks; block i·0.24 spacing |

## Module-level findings (structure, not aesthetics)

1. **EN/identifier literals in loop .tsx bodies: 13 of 17 loops** carry Latin
   data literals in the component (ALT 120 m; CW/CCW; M1·M3; ESC → PWM; DUTY
   25%/75%; 10000 mAh · 21 A; LiPo 6S; PDB; ESC1-4; GYRO/ACCEL/BARO/MAG/GPS/
   ASPD; Tx/Rx/FC/ESC; CMD; GPS DATA; RC/GCS/CODE; RTL; A/B/C; 2.4/5.8 GHz;
   3.7; 2:1). The **Amb-title prose pattern = 0/17** (fixed engine-wide), but
   the py-era "zero-prose-literals" law does not yet cover these identifier
   chips — extend Q5.4 rule or move to loop-texts.
2. **Reduced-motion: engine-level gap.** Every teaching element is SMIL;
   `MotionConfig` gates only framer entrances — ambient loops never pause or
   simplify under prefers-reduced-motion (ULTIMATE-VERSION ANIMATION law).
3. **Seam discipline is strong** (W3-B/S294/S295/D-010 comments, pulseAnim
   full-loop keyTimes, rest==base opacities) — this module is at or near the
   networking bar structurally. Two exceptions found: dr-gcs-loop dead
   `<animate fill>` no-op (:47); dr-quad-dynamics-loop rotor durations
   (2/2.35/2.7/3.05 s) never tile 12 s — harmless for 360° spins but breaks
   the module's own tiling convention.
4. **Text floors**: ALbl sizes 11-13 px on a 480×270 canvas — at the 390 px
   phone camera these drop under the 12 px floor the guided scenes fought
   (Q4.7a); census item for the DEFINE pass.
5. **Falls short of the networking bar**: loops whose teaching payload is a
   bare chip+glow without geometry causality — dr-quad-dynamics (ALT number
   with no altitude meaning), dr-power-grid (ESC labels pulse but no
   current-quantity encoding), dr-control-modes (arrows are lines + dot only).
   Networking loops pair every moving element with a labeled quantity;
   these three assert without measuring.
