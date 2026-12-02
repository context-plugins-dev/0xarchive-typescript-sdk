import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Row provenance: 'bucket' = canonical (finalized by the daily Lighter Foundation reconcile), 'ws'
 * = preliminary real-time capture
 */
export const Source0XArchiveLighterTradesApi = {
  Bucket: "bucket",
  Ws: "ws",
} as const;
export type Source0XArchiveLighterTradesApi =
  | (typeof Source0XArchiveLighterTradesApi)[keyof typeof Source0XArchiveLighterTradesApi]
  | (string & {});

export const source0XArchiveLighterTradesApiSchema: EnumSchema<Source0XArchiveLighterTradesApi> =
  s.enumOf<Source0XArchiveLighterTradesApi>(Source0XArchiveLighterTradesApi);
