import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WindowGetHip3Positioning = {
  _1H: "1h",
  _4H: "4h",
  _24H: "24h",
} as const;
export type WindowGetHip3Positioning =
  | (typeof WindowGetHip3Positioning)[keyof typeof WindowGetHip3Positioning]
  | (string & {});

export const windowGetHip3PositioningSchema: EnumSchema<WindowGetHip3Positioning> =
  s.enumOf<WindowGetHip3Positioning>(WindowGetHip3Positioning);
