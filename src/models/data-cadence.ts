import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Empirical data cadence measurement based on last 7 days of data */
export type DataCadence = {
  /** Median interval between consecutive records in seconds */
  medianIntervalSeconds: number;
  /** 95th percentile interval between consecutive records in seconds */
  p95IntervalSeconds: number;
  /** Number of intervals sampled for this measurement */
  sampleCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataCadenceSchema: Schema<DataCadence> = s.object<DataCadence>(
  {
    medianIntervalSeconds: s.float64(),
    p95IntervalSeconds: s.float64(),
    sampleCount: s.int(),
    _keysMap: {
      medianIntervalSeconds: "median_interval_seconds",
      p95IntervalSeconds: "p95_interval_seconds",
      sampleCount: "sample_count",
    },
  },
  { additionalProperties: s.json() },
);
