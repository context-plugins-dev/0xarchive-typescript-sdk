import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trade side of the account this row belongs to: 'B' (buy) or 'A' (sell/ask) */
export const Side0XArchiveLighterOnRobinhoodChainTradesApi = {
  A: "A",
  B: "B",
} as const;
export type Side0XArchiveLighterOnRobinhoodChainTradesApi =
  | (typeof Side0XArchiveLighterOnRobinhoodChainTradesApi)[keyof typeof Side0XArchiveLighterOnRobinhoodChainTradesApi]
  | (string & {});

export const side0XArchiveLighterOnRobinhoodChainTradesApiSchema: EnumSchema<Side0XArchiveLighterOnRobinhoodChainTradesApi> =
  s.enumOf<Side0XArchiveLighterOnRobinhoodChainTradesApi>(Side0XArchiveLighterOnRobinhoodChainTradesApi);
