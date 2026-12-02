import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One price bucket of projected forced-liquidation exposure. */
export type LiquidationLevelBucket = {
  /** Bucket center price. */
  price: number;
  /** USD notional of long positions projected to liquidate in this bucket. */
  longNotional: number;
  /** USD notional of short positions projected to liquidate in this bucket. */
  shortNotional: number;
  /** Number of long positions in this bucket. */
  longCount: number;
  /** Number of short positions in this bucket. */
  shortCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liquidationLevelBucketSchema: Schema<LiquidationLevelBucket> = s.object<LiquidationLevelBucket>(
  {
    price: s.float64(),
    longNotional: s.float64(),
    shortNotional: s.float64(),
    longCount: s.int(),
    shortCount: s.int(),
    _keysMap: {
      longNotional: "long_notional",
      shortNotional: "short_notional",
      longCount: "long_count",
      shortCount: "short_count",
    },
  },
  { additionalProperties: s.json() },
);
