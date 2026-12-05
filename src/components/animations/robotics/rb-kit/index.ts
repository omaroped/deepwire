/* RB-KIT barrel — the shared robotics visual kit (Director §4).
   Scenes import from here; nothing reaches past this file. */
export { AxisTriad, FRAME_COLORS, type FrameId } from "./frames";
export { ArmGlyph, SPECIMEN_ARM_POSES, type ArmGlyphProps } from "./ArmGlyph";
export { ringAvoid } from "./arm-glyph-geometry";
export { MobileRobotGlyph, MobileRobotSide, type MobileRobotGlyphProps, type MobileRobotPose } from "./MobileRobotGlyph";
export { Landmark, OccupancyGrid, Room, squareRoomWalls, useOccupancyGuard, type OccupancyGridProps } from "./World";
export { covarianceToEllipse, footprintInOccupied, rayHits, raySegmentHit, type OccupancyGridModel, type Segment } from "./geometry";
export { fk2Points, solveIK2, type IkArm, type IkBranch, type IkReason, type IkSolution, type IkStatus } from "./ik";
export { clampQ1, fk, Q1_LIMIT, reachAnnulus, type FkSolution } from "./fk";
export {
  arDigits,
  fitView,
  fmtAngle,
  fmtLen,
  makeView,
  q2,
  rot,
  type Bounds,
  type View,
  type WorldPt,
  type ScreenPt,
} from "./units";
/* LAW §8 consolidation — robot drawing moved INTO the kit (w8, ORDERS 03:55):
   these were the last concept-local copies; the kit is the only robot drawing code. */
export { MiniTaskGlyph } from "./mini-task-glyph";
export { ScriptArm } from "./script-arm";
export { WheelGlyph, ZoomWheel, WheelSpokes } from "./wheel-glyphs";
export { SpinWheel, ServoArm, CutawayServo, CutawayStepper, StepperDial, MagStep, ActMotorIcon } from "./actuator-glyphs";
export { LoopRobotGlyph, LoopRover, type LoopRoverDims } from "./loop-rovers";
export { visionFk2, VisionArmPose } from "./vision-arm";
