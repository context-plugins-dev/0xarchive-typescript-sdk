import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maBreadthCountsSchema, type MaBreadthCounts } from "./ma-breadth-counts.js";
import { maBreadthDistanceSchema, type MaBreadthDistance } from "./ma-breadth-distance.js";
import { nSchema, type N } from "./n.js";

/** One moving-average breadth reading: the last reading of a bucket. */
export type MaBreadthReading = {
  /** Bucket open time, RFC 3339 UTC. */
  timestamp: Date;
  /** `timestamp` as Unix milliseconds. */
  timestampMs: number;
  /**
   * The reading's instant: the bucket's end, or for the bucket still forming the newest settled
   * minute, about 4 minutes before now.
   */
  calculatedAt: Date;
  /** `calculated_at` as Unix milliseconds. */
  calculatedAtMs: number;
  /** The moving average's length in days. */
  n: N;
  /** Version of the method: `ma-breadth/1`. */
  method: string;
  /** 100 * above / eligible, to 4 decimals. Null when nothing is eligible, never 0. */
  valuePct: number | null;
  /**
   * eligible / candidates, to 4 decimals. It depends on n and falls as perps delist: it is not a
   * data-quality measure and is not comparable with breadth above session VWAP.
   */
  coverageRatio: number;
  /**
   * The counts a moving-average breadth reading is made from. `above + at + below = eligible`;
   * `eligible + excluded_stale_price + excluded_short_history = candidates`.
   */
  counts: MaBreadthCounts;
  /**
   * Quartiles of price / average - 1 over the eligible perps, to 6 decimals, linear interpolation.
   * Each is null when nothing is eligible, never 0.
   */
  distance: MaBreadthDistance;
  /**
   * Every candle the reading uses is final. A final reading changes only if the candles it uses are
   * rebuilt.
   */
  isFinal: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const maBreadthReadingProperties: s.Shape<MaBreadthReading> = {
  timestamp: s.dateTime(),
  timestampMs: s.int(),
  calculatedAt: s.dateTime(),
  calculatedAtMs: s.int(),
  n: nSchema,
  method: s.string(),
  valuePct: s.nullable(s.float64()),
  coverageRatio: s.float64(),
  counts: maBreadthCountsSchema,
  distance: maBreadthDistanceSchema,
  isFinal: s.boolean(),
  _keysMap: {
    timestampMs: "timestamp_ms",
    calculatedAt: "calculated_at",
    calculatedAtMs: "calculated_at_ms",
    valuePct: "value_pct",
    coverageRatio: "coverage_ratio",
    isFinal: "is_final",
  },
};

export const maBreadthReadingInternalSchema: Schema<MaBreadthReading> = s.object<MaBreadthReading>(
  maBreadthReadingProperties,
  { additionalProperties: s.json() },
);

export const maBreadthReadingSchema: Schema<MaBreadthReading> = s.lazySchema(() =>
  s.object<MaBreadthReading>(
    {
      ...maBreadthReadingProperties,
      coverageRatio: s.float64().check(s.gte(0), s.lte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
