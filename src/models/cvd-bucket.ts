import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Cumulative volume delta bucket. */
export type CvdBucket = {
  /** Bucket timestamp in Unix milliseconds. */
  timestamp: number;
  /** Buy-side volume for the bucket. */
  buyVolume: number;
  /** Sell-side volume for the bucket. */
  sellVolume: number;
  /** buy_volume minus sell_volume for this bucket. */
  delta: number;
  /** Running cumulative delta over the returned window. */
  cumulativeDelta: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvdBucketSchema: Schema<CvdBucket> = s.object<CvdBucket>(
  {
    timestamp: s.int(),
    buyVolume: s.float64(),
    sellVolume: s.float64(),
    delta: s.float64(),
    cumulativeDelta: s.float64(),
    _keysMap: {
      buyVolume: "buy_volume",
      sellVolume: "sell_volume",
      cumulativeDelta: "cumulative_delta",
    },
  },
  { additionalProperties: s.json() },
);
