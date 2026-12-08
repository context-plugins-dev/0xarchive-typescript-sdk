import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval0XarchiveHip3BuilderPerpsOrdersApi = {
  _1M: "1m",
  _5M: "5m",
  _15M: "15m",
  _1H: "1h",
} as const;
export type Interval0XarchiveHip3BuilderPerpsOrdersApi =
  | (typeof Interval0XarchiveHip3BuilderPerpsOrdersApi)[keyof typeof Interval0XarchiveHip3BuilderPerpsOrdersApi]
  | (string & {});

export const interval0XarchiveHip3BuilderPerpsOrdersApiSchema: EnumSchema<Interval0XarchiveHip3BuilderPerpsOrdersApi> =
  s.enumOf<Interval0XarchiveHip3BuilderPerpsOrdersApi>(Interval0XarchiveHip3BuilderPerpsOrdersApi);
