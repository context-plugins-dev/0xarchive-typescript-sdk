import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Aggregated currently open trigger orders at one rounded price bucket. */
export type TriggerLevel = {
  /** Rounded trigger price bucket. */
  priceBucket: number;
  /** Number of bid-side trigger orders in the bucket. */
  bidCount: number;
  /** Bid-side trigger size in the bucket. */
  bidSize: number;
  /** Number of ask-side trigger orders in the bucket. */
  askCount: number;
  /** Ask-side trigger size in the bucket. */
  askSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerLevelSchema: Schema<TriggerLevel> = s.object<TriggerLevel>(
  {
    priceBucket: s.float64(),
    bidCount: s.int(),
    bidSize: s.float64(),
    askCount: s.int(),
    askSize: s.float64(),
    _keysMap: {
      priceBucket: "price_bucket",
      bidCount: "bid_count",
      bidSize: "bid_size",
      askCount: "ask_count",
      askSize: "ask_size",
    },
  },
  { additionalProperties: s.json() },
);
