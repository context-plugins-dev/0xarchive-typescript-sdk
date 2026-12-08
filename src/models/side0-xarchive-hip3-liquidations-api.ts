import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Side0XarchiveHip3LiquidationsApi = {
  Bid: "bid",
  Ask: "ask",
  Buy: "buy",
  Sell: "sell",
  B: "B",
  A: "A",
} as const;
export type Side0XarchiveHip3LiquidationsApi =
  | (typeof Side0XarchiveHip3LiquidationsApi)[keyof typeof Side0XarchiveHip3LiquidationsApi]
  | (string & {});

export const side0XarchiveHip3LiquidationsApiSchema: EnumSchema<Side0XarchiveHip3LiquidationsApi> =
  s.enumOf<Side0XarchiveHip3LiquidationsApi>(Side0XarchiveHip3LiquidationsApi);
