import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Trade side: 'B' (buy) or 'A' (sell/ask) */
export const Side10XArchiveHyperliquidSpotApi = {
  A: "A",
  B: "B",
} as const;
export type Side10XArchiveHyperliquidSpotApi =
  | (typeof Side10XArchiveHyperliquidSpotApi)[keyof typeof Side10XArchiveHyperliquidSpotApi]
  | (string & {});

export const side10XArchiveHyperliquidSpotApiSchema: EnumSchema<Side10XArchiveHyperliquidSpotApi> =
  s.enumOf<Side10XArchiveHyperliquidSpotApi>(Side10XArchiveHyperliquidSpotApi);
