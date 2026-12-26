import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Interval0XArchiveHyperliquidFactorsApi = {
  _1H: "1h",
  _1D: "1d",
} as const;
export type Interval0XArchiveHyperliquidFactorsApi =
  | (typeof Interval0XArchiveHyperliquidFactorsApi)[keyof typeof Interval0XArchiveHyperliquidFactorsApi]
  | (string & {});

export const interval0XArchiveHyperliquidFactorsApiSchema: EnumSchema<Interval0XArchiveHyperliquidFactorsApi> =
  s.enumOf<Interval0XArchiveHyperliquidFactorsApi>(Interval0XArchiveHyperliquidFactorsApi);
