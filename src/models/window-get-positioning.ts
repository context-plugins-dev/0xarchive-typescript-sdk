import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WindowGetPositioning = {
  _1H: "1h",
  _4H: "4h",
  _24H: "24h",
} as const;
export type WindowGetPositioning =
  | (typeof WindowGetPositioning)[keyof typeof WindowGetPositioning]
  | (string & {});

export const windowGetPositioningSchema: EnumSchema<WindowGetPositioning> =
  s.enumOf<WindowGetPositioning>(WindowGetPositioning);
