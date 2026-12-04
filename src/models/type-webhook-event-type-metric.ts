import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Value type of the metric. It decides which operators a condition on this metric may use. An
 * `enum` metric lists its accepted values in `values`.
 */
export const TypeWebhookEventTypeMetric = {
  Number: "number",
  Integer: "integer",
  String: "string",
  Boolean: "boolean",
  Timestamp: "timestamp",
  Enum: "enum",
} as const;
export type TypeWebhookEventTypeMetric =
  | (typeof TypeWebhookEventTypeMetric)[keyof typeof TypeWebhookEventTypeMetric]
  | (string & {});

export const typeWebhookEventTypeMetricSchema: EnumSchema<TypeWebhookEventTypeMetric> =
  s.enumOf<TypeWebhookEventTypeMetric>(TypeWebhookEventTypeMetric);
