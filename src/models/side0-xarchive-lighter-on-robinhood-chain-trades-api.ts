import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trade side of the account this row belongs to: 'B' (buy) or 'A' (sell/ask) */
export const Side0XarchiveLighterOnRobinhoodChainTradesApi = {
  A: "A",
  B: "B",
} as const;
export type Side0XarchiveLighterOnRobinhoodChainTradesApi =
  | (typeof Side0XarchiveLighterOnRobinhoodChainTradesApi)[keyof typeof Side0XarchiveLighterOnRobinhoodChainTradesApi]
  | (string & {});

export const side0XarchiveLighterOnRobinhoodChainTradesApiSchema: EnumSchema<Side0XarchiveLighterOnRobinhoodChainTradesApi> =
  s.enumOf<Side0XarchiveLighterOnRobinhoodChainTradesApi>(Side0XarchiveLighterOnRobinhoodChainTradesApi);
