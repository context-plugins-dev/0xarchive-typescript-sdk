import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval0XArchiveHip3BuilderPerpsOrdersApi = {
  _1M: "1m",
  _5M: "5m",
  _15M: "15m",
  _1H: "1h",
} as const;
export type Interval0XArchiveHip3BuilderPerpsOrdersApi =
  | (typeof Interval0XArchiveHip3BuilderPerpsOrdersApi)[keyof typeof Interval0XArchiveHip3BuilderPerpsOrdersApi]
  | (string & {});

export const interval0XArchiveHip3BuilderPerpsOrdersApiSchema: EnumSchema<Interval0XArchiveHip3BuilderPerpsOrdersApi> =
  s.enumOf<Interval0XArchiveHip3BuilderPerpsOrdersApi>(Interval0XArchiveHip3BuilderPerpsOrdersApi);
