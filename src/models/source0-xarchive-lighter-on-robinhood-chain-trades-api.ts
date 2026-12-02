import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Row provenance: 'bucket' = canonical (finalized by the daily reconcile of the deployment's
 * published trade history), 'ws' = preliminary real-time capture
 */
export const Source0XArchiveLighterOnRobinhoodChainTradesApi = {
  Bucket: "bucket",
  Ws: "ws",
} as const;
export type Source0XArchiveLighterOnRobinhoodChainTradesApi =
  | (typeof Source0XArchiveLighterOnRobinhoodChainTradesApi)[keyof typeof Source0XArchiveLighterOnRobinhoodChainTradesApi]
  | (string & {});

export const source0XArchiveLighterOnRobinhoodChainTradesApiSchema: EnumSchema<Source0XArchiveLighterOnRobinhoodChainTradesApi> =
  s.enumOf<Source0XArchiveLighterOnRobinhoodChainTradesApi>(Source0XArchiveLighterOnRobinhoodChainTradesApi);
