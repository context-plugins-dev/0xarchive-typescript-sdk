import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Side10XArchiveLighterOnRobinhoodChainTradesApi = {
  Buy: "buy",
  Sell: "sell",
} as const;
export type Side10XArchiveLighterOnRobinhoodChainTradesApi =
  | (typeof Side10XArchiveLighterOnRobinhoodChainTradesApi)[keyof typeof Side10XArchiveLighterOnRobinhoodChainTradesApi]
  | (string & {});

export const side10XArchiveLighterOnRobinhoodChainTradesApiSchema: EnumSchema<Side10XArchiveLighterOnRobinhoodChainTradesApi> =
  s.enumOf<Side10XArchiveLighterOnRobinhoodChainTradesApi>(Side10XArchiveLighterOnRobinhoodChainTradesApi);
