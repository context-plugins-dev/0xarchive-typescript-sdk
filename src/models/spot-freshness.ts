import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotFreshnessBucketSchema, type SpotFreshnessBucket } from "./spot-freshness-bucket.js";

/** Freshness state for a Hyperliquid Spot pair. */
export type SpotFreshness = {
  symbol: string;
  coin: string;
  exchange: string;
  measuredAt: Date;
  /** Freshness state for one Hyperliquid Spot data type. */
  orderbook?: SpotFreshnessBucket;
  /** Freshness state for one Hyperliquid Spot data type. */
  trades?: SpotFreshnessBucket;
  /** Freshness state for one Hyperliquid Spot data type. */
  l4Checkpoints?: SpotFreshnessBucket;
  /** Freshness state for one Hyperliquid Spot data type. */
  l4Diffs?: SpotFreshnessBucket;
  /** Freshness state for one Hyperliquid Spot data type. */
  orders?: SpotFreshnessBucket;
  /** Freshness state for one Hyperliquid Spot data type. */
  twap?: SpotFreshnessBucket;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const spotFreshnessSchema: Schema<SpotFreshness> = s.object<SpotFreshness>(
  {
    symbol: s.string(),
    coin: s.string(),
    exchange: s.string(),
    measuredAt: s.dateTime(),
    orderbook: s.optional(s.lazy(() => spotFreshnessBucketSchema)),
    trades: s.optional(s.lazy(() => spotFreshnessBucketSchema)),
    l4Checkpoints: s.optional(s.lazy(() => spotFreshnessBucketSchema)),
    l4Diffs: s.optional(s.lazy(() => spotFreshnessBucketSchema)),
    orders: s.optional(s.lazy(() => spotFreshnessBucketSchema)),
    twap: s.optional(s.lazy(() => spotFreshnessBucketSchema)),
    _keysMap: {
      measuredAt: "measured_at",
      l4Checkpoints: "l4_checkpoints",
      l4Diffs: "l4_diffs",
    },
  },
  { additionalProperties: s.json() },
);
