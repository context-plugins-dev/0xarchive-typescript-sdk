import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Book side. */
export const Side0XArchiveLighterL3OrderBookApi = {
  Bid: "bid",
  Ask: "ask",
} as const;
export type Side0XArchiveLighterL3OrderBookApi =
  | (typeof Side0XArchiveLighterL3OrderBookApi)[keyof typeof Side0XArchiveLighterL3OrderBookApi]
  | (string & {});

export const side0XArchiveLighterL3OrderBookApiSchema: EnumSchema<Side0XArchiveLighterL3OrderBookApi> =
  s.enumOf<Side0XArchiveLighterL3OrderBookApi>(Side0XArchiveLighterL3OrderBookApi);
