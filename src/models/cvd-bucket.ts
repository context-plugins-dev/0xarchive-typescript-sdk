import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timestampSchema, type Timestamp } from "./unions/timestamp.js";

/** Cumulative volume delta bucket. */
export type CvdBucket = {
  /**
   * Bucket open time (UTC). By default an integer, Unix milliseconds. With `0xArchive-Version:
   * 2026-10-01` an RFC 3339 UTC string with millisecond precision, and the integer moves to
   * `timestamp_ms`.
   */
  timestamp: Timestamp;
  /** With `0xArchive-Version: 2026-10-01` only: `timestamp` as Unix milliseconds. */
  timestampMs?: number;
  /** Buy-side volume for the bucket. */
  buyVolume: number;
  /** Sell-side volume for the bucket. */
  sellVolume: number;
  /** buy_volume minus sell_volume for this bucket. */
  delta: number;
  /**
   * Running total of `delta` from the first bucket of this response. It restarts on every page, so
   * rebuild it from `delta` when joining pages.
   */
  cumulativeDelta: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvdBucketSchema: Schema<CvdBucket> = s.object<CvdBucket>(
  {
    timestamp: timestampSchema,
    timestampMs: s.optional(s.int()),
    buyVolume: s.float64(),
    sellVolume: s.float64(),
    delta: s.float64(),
    cumulativeDelta: s.float64(),
    _keysMap: {
      timestampMs: "timestamp_ms",
      buyVolume: "buy_volume",
      sellVolume: "sell_volume",
      cumulativeDelta: "cumulative_delta",
    },
  },
  { additionalProperties: s.json() },
);
