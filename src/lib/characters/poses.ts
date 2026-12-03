/**
 * Arm poses as [upper arm, forearm] angles in degrees for the arm on the left
 * of the screen and the arm on the right. 0 hangs straight down, positive
 * swings away from the body, and 180 points straight up.
 */
export type ArmAngles = [number, number];

export const poses = {
  rest: {left: [11, 5], right: [11, 5]},
  wave: {left: [11, 5], right: [112, 172]},
  explain: {left: [24, 62], right: [30, 96]},
  present: {left: [11, 5], right: [78, 100]},
  point: {left: [14, -50], right: [96, 96]},
  hips: {left: [48, -48], right: [48, -48]},
  crossed: {left: [8, -94], right: [8, -110]},
  think: {left: [18, -75], right: [20, -158]},
  cheer: {left: [128, 164], right: [128, 164]},
  table: {left: [22, -58], right: [22, -58]},
} satisfies Record<string, {left: ArmAngles; right: ArmAngles}>;

export type Pose = keyof typeof poses;
