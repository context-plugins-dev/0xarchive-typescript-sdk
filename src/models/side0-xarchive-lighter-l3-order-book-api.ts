import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Book side. */
export const Side0XarchiveLighterL3OrderBookApi = {
  Bid: "bid",
  Ask: "ask",
} as const;
export type Side0XarchiveLighterL3OrderBookApi =
  | (typeof Side0XarchiveLighterL3OrderBookApi)[keyof typeof Side0XarchiveLighterL3OrderBookApi]
  | (string & {});

export const side0XarchiveLighterL3OrderBookApiSchema: EnumSchema<Side0XarchiveLighterL3OrderBookApi> =
  s.enumOf<Side0XarchiveLighterL3OrderBookApi>(Side0XarchiveLighterL3OrderBookApi);
