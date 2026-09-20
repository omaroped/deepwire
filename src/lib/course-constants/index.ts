/* ============================================================
   S076 — Single source of truth for course numbers (drones).
   Scenes, content, quizzes and contracts take every governed
   number from here; scripts/scan-course-numbers.ts mechanically
   enforces the law (retyped literals and near-miss values fail).

   House rule: proven, not asserted — the scanner recomputes every
   derived table from the base constants below (R1) and fails the
   build if any display literal (R2) or prose near-miss (R3) rots.
   ============================================================ */

/** Nominal cell voltage (LiPo), volts per cell. */
export const CELL_VOLTAGE_V = 3.7;

/** Cells-in-series → pack voltage (3.7 × N, rounded half-up to 1 decimal). */
export const SERIES_VOLTAGES = { 3: 11.1, 4: 14.8, 6: 22.2 } as const;

export type CellCount = keyof typeof SERIES_VOLTAGES;

/** Display label for a pack voltage, one decimal ("11.1"). */
export function seriesVoltageLabel(cells: CellCount): string {
  const derived = round1(CELL_VOLTAGE_V * cells);
  if (derived !== SERIES_VOLTAGES[cells]) {
    throw new Error(`course-constants: ${cells}S table (${SERIES_VOLTAGES[cells]}) ≠ 3.7×${cells} (${derived})`);
  }
  return SERIES_VOLTAGES[cells].toFixed(1);
}

/** First-order endurance law, minutes = 60 × Ah ÷ A. */
export function enduranceMinutes(ah: number, amps: number): number {
  return (60 * ah) / amps;
}

/** The operational safety margin: fly on half the computed endurance. */
export const ENDURANCE_SAFETY_FACTOR = 2;

/** Max continuous discharge, amps = C-rating × capacity. */
export function maxDischargeA(cRating: number, ah: number): number {
  return cRating * ah;
}

/** Minimum thrust-to-weight ratio for controllable flight (2:1). */
export const THRUST_WEIGHT_MIN = 2;

/** ESC sizing band, derived from the 70 A motor reference (80–100 A). */
export const ESC_MOTOR_REF_A = 70;
const ESC_LO_FACTOR = 80 / ESC_MOTOR_REF_A;
const ESC_HI_FACTOR = 100 / ESC_MOTOR_REF_A;
export function escBandA(motorA: number): [number, number] {
  return [round1(motorA * ESC_LO_FACTOR), round1(motorA * ESC_HI_FACTOR)];
}

/** No-load RPM law: KV × volts. */
export function rpmNoLoad(kv: number, volts: number): number {
  return kv * volts;
}

/** Reference motor size used across the course (KV rating). */
export const MOTOR_KV = 520;

/** RC link frequencies, GHz. */
export const LINK_FREQS_GHZ = [2.4, 5.8] as const;

/** Reference pack used in worked examples: 25C, 10 Ah. */
export const WORKED_C_RATING = 25;
export const WORKED_PACK_AH = 10;

function round1(n: number): number {
  return Math.round(n * 10) / 10; /* round-half-up at 1 decimal (S077 governs prose) */
}
