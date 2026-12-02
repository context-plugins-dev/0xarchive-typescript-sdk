import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Quantiles of the primary metric over the matched occurrences, for choosing a threshold against
 * real history.
 */
export type WebhookEstimateDistribution = {
  /** Occurrences the quantiles are computed over. */
  n: number;
  /** Median. */
  p50: number;
  /** 90th percentile. */
  p90: number;
  /** 99th percentile. */
  p99: number;
  /** Largest value seen. */
  max: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEstimateDistributionSchema: Schema<WebhookEstimateDistribution> =
  s.object<WebhookEstimateDistribution>(
    {
      n: s.int(),
      p50: s.float64(),
      p90: s.float64(),
      p99: s.float64(),
      max: s.float64(),
    },
    { additionalProperties: s.json() },
  );
