import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompletenessMetrics = {
  orderbook?: number;
  fills?: number;
  funding?: number;
  overall?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const completenessMetricsSchema: Schema<CompletenessMetrics> = s.object<CompletenessMetrics>(
  {
    orderbook: s.optional(s.float64()),
    fills: s.optional(s.float64()),
    funding: s.optional(s.float64()),
    overall: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
