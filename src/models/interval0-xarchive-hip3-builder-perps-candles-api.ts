import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval0XarchiveHip3BuilderPerpsCandlesApi = {
  _1M: "1m",
  _5M: "5m",
  _15M: "15m",
  _30M: "30m",
  _1H: "1h",
  _4H: "4h",
  _1D: "1d",
  _1W: "1w",
} as const;
export type Interval0XarchiveHip3BuilderPerpsCandlesApi =
  | (typeof Interval0XarchiveHip3BuilderPerpsCandlesApi)[keyof typeof Interval0XarchiveHip3BuilderPerpsCandlesApi]
  | (string & {});

export const interval0XarchiveHip3BuilderPerpsCandlesApiSchema: EnumSchema<Interval0XarchiveHip3BuilderPerpsCandlesApi> =
  s.enumOf<Interval0XarchiveHip3BuilderPerpsCandlesApi>(Interval0XarchiveHip3BuilderPerpsCandlesApi);
