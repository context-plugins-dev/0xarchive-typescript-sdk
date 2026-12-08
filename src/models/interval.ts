import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval = {
  _1M: "1m",
  _5M: "5m",
  _15M: "15m",
  _30M: "30m",
  _1H: "1h",
  _4H: "4h",
  _1D: "1d",
} as const;
export type Interval = (typeof Interval)[keyof typeof Interval] | (string & {});

export const intervalSchema: EnumSchema<Interval> = s.enumOf<Interval>(Interval);
