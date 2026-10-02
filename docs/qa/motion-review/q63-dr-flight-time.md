# Q6.3 motion review — dr-flight-time (/en/drones/dr-flight-time)

Recorded: `videos/dr-flight-time-before.webm` → `videos/dr-flight-time-after.webm` (guided 5 steps ×2.5s + 6s loop mode, 640×360).

**Purpose (one line):** the endurance law min = 60×Ah÷A, the ÷2 safety factor, and a live capacity/current calculator.

## Focal movement per step (one at a time?)

| step | focal movement | one focal? |
|---|---|---|
| 1 law | law card + formula static (DR_INTRO entrance only) | yes (static step by design) |
| 2 worked example | substitution lines top→bottom with battery glyph | yes (static step by design) |
| 3 safety | ÷2 chain chips + guaranteed-half bar | yes |
| 4 amps | motors ≈15A + avionics ≈6A cards → 21A sum chip | yes |
| 5 lab | sliders + live readouts (interactive; recorder keeps them untouched) | yes |

## Competing loops inventory

- Guided: **zero loops of any kind** — no `repeat: Infinity`, no SMIL, no CSS keyframes. The whole scene is DR_INTRO entrances + static geometry (kit primitives only). Quiescence holds trivially.
- Loop mode (`dr-flight-time-loop.tsx`, DUR=12): FlightClock sweep + FuelBar drain with SafeHalf always lit — one drain story, two coordinated readouts of the same claim; no competitors.

## Timing tied to narration

- **SME-GATED CONFLICTS — FLAGGED, NUMBERS/TEXT UNTOUCHED (P03 §3 dr×16 list):**
  1. Narration s2/s3 say the result "settles at 28.5 / 14 guaranteed minutes"; the scene renders `enduranceMinutes(10,21).toFixed(1)` = 28.6 / 14.3 (dr-flight-time-scene.tsx:95,97,111,115). Rounding mismatch, adjudication pending; motion timing not implicated.
  2. Narration s5 says capacity drag range "4000 and 22000" and amps "10 and 40"; scene sliders stage min 2500/max 20000 and 6/40 (scene:191,198). Same conflict class — sliders NOT retuned (that would re-stage values; SME owns it).
- Motion-side sync is clean: s2/s3 readouts are static per step; nothing animates against the narration's beat because the steps are deliberately static (drone course's "formula" archetype).
- Recorders note: with the player paused (recording harness), s5 sliders hold their defaults — the lab reads correctly at t=0.

## Reduce-motion state

Q6.2 engine verified after edits; this scene has no motion to reduce beyond entrance fades. q62-verify ALL PASS after edits.

## Verdict

No competing loops; two SME-gated number conflicts flagged only. No motion edits — after video = re-capture.
