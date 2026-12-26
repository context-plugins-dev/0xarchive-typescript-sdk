import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Side0XArchiveHip3LiquidationsApi = {
  Bid: "bid",
  Ask: "ask",
  Buy: "buy",
  Sell: "sell",
  B: "B",
  A: "A",
} as const;
export type Side0XArchiveHip3LiquidationsApi =
  | (typeof Side0XArchiveHip3LiquidationsApi)[keyof typeof Side0XArchiveHip3LiquidationsApi]
  | (string & {});

export const side0XArchiveHip3LiquidationsApiSchema: EnumSchema<Side0XArchiveHip3LiquidationsApi> =
  s.enumOf<Side0XArchiveHip3LiquidationsApi>(Side0XArchiveHip3LiquidationsApi);
