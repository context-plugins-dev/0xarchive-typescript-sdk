import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval0XArchiveHip3BuilderPerpsTradeIntentApi = {
  _1S: "1s",
  _5S: "5s",
  _15S: "15s",
  _1M: "1m",
  _5M: "5m",
  _15M: "15m",
  _1H: "1h",
  _4H: "4h",
  _1D: "1d",
} as const;
export type Interval0XArchiveHip3BuilderPerpsTradeIntentApi =
  | (typeof Interval0XArchiveHip3BuilderPerpsTradeIntentApi)[keyof typeof Interval0XArchiveHip3BuilderPerpsTradeIntentApi]
  | (string & {});

export const interval0XArchiveHip3BuilderPerpsTradeIntentApiSchema: EnumSchema<Interval0XArchiveHip3BuilderPerpsTradeIntentApi> =
  s.enumOf<Interval0XArchiveHip3BuilderPerpsTradeIntentApi>(Interval0XArchiveHip3BuilderPerpsTradeIntentApi);
