import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval0XArchiveHyperliquidBreadthApi = {
  _1M: "1m",
  _5M: "5m",
  _15M: "15m",
  _30M: "30m",
  _1H: "1h",
  _4H: "4h",
  _1D: "1d",
} as const;
export type Interval0XArchiveHyperliquidBreadthApi =
  | (typeof Interval0XArchiveHyperliquidBreadthApi)[keyof typeof Interval0XArchiveHyperliquidBreadthApi]
  | (string & {});

export const interval0XArchiveHyperliquidBreadthApiSchema: EnumSchema<Interval0XArchiveHyperliquidBreadthApi> =
  s.enumOf<Interval0XArchiveHyperliquidBreadthApi>(Interval0XArchiveHyperliquidBreadthApi);
