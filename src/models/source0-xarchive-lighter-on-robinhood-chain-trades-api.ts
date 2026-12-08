import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Row provenance: 'bucket' = canonical (finalized by the daily reconcile of the deployment's
 * published trade history), 'ws' = preliminary real-time capture
 */
export const Source0XarchiveLighterOnRobinhoodChainTradesApi = {
  Bucket: "bucket",
  Ws: "ws",
} as const;
export type Source0XarchiveLighterOnRobinhoodChainTradesApi =
  | (typeof Source0XarchiveLighterOnRobinhoodChainTradesApi)[keyof typeof Source0XarchiveLighterOnRobinhoodChainTradesApi]
  | (string & {});

export const source0XarchiveLighterOnRobinhoodChainTradesApiSchema: EnumSchema<Source0XarchiveLighterOnRobinhoodChainTradesApi> =
  s.enumOf<Source0XarchiveLighterOnRobinhoodChainTradesApi>(Source0XarchiveLighterOnRobinhoodChainTradesApi);
