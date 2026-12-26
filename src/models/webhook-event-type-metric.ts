import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  type0XArchiveWebhooksCatalogAndLimitsApiSchema,
  type Type0XArchiveWebhooksCatalogAndLimitsApi,
} from "./type0-xarchive-webhooks-catalog-and-limits-api.js";

/**
 * A metric an event carries, and therefore a metric a subscription condition may be written
 * against.
 */
export type WebhookEventTypeMetric = {
  /**
   * Value type of the metric. It decides which operators a condition on this metric may use. An
   * `enum` metric lists its accepted values in `values`.
   */
  type?: Type0XArchiveWebhooksCatalogAndLimitsApi;
  /** Unit the metric is expressed in, when it has one. */
  unit?: string;
  /** Accepted values of an `enum` metric. Conditions are checked against this list. */
  values?: string[];
  /** What the metric measures, including when it is null. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventTypeMetricSchema: Schema<WebhookEventTypeMetric> = s.object<WebhookEventTypeMetric>(
  {
    type: s.optional(s.lazy(() => type0XArchiveWebhooksCatalogAndLimitsApiSchema)),
    unit: s.optional(s.string()),
    values: s.optional(s.array(s.string())),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
