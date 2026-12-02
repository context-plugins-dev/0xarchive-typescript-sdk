import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** B = bid, A = ask. */
export const Side20XArchiveHyperliquidSpotApi = {
  B: "B",
  A: "A",
} as const;
export type Side20XArchiveHyperliquidSpotApi =
  | (typeof Side20XArchiveHyperliquidSpotApi)[keyof typeof Side20XArchiveHyperliquidSpotApi]
  | (string & {});

export const side20XArchiveHyperliquidSpotApiSchema: EnumSchema<Side20XArchiveHyperliquidSpotApi> =
  s.enumOf<Side20XArchiveHyperliquidSpotApi>(Side20XArchiveHyperliquidSpotApi);
