import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IntervalGetHyperliquidCvd = {
  _1H: "1h",
  _4H: "4h",
  _1D: "1d",
  _1W: "1w",
} as const;
export type IntervalGetHyperliquidCvd =
  | (typeof IntervalGetHyperliquidCvd)[keyof typeof IntervalGetHyperliquidCvd]
  | (string & {});

export const intervalGetHyperliquidCvdSchema: EnumSchema<IntervalGetHyperliquidCvd> =
  s.enumOf<IntervalGetHyperliquidCvd>(IntervalGetHyperliquidCvd);
