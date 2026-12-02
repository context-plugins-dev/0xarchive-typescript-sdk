import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookEstimateBasisSchema, type WebhookEstimateBasis } from "./webhook-estimate-basis.js";
import { webhookEstimateDayCountSchema, type WebhookEstimateDayCount } from "./webhook-estimate-day-count.js";
import {
  webhookEstimateDistributionSchema,
  type WebhookEstimateDistribution,
} from "./webhook-estimate-distribution.js";
import { webhookEstimateRungSchema, type WebhookEstimateRung } from "./webhook-estimate-rung.js";
import {
  webhookPreviewOccurrenceSchema,
  type WebhookPreviewOccurrence,
} from "./webhook-preview-occurrence.js";
import { webhookPreviewWindowSchema, type WebhookPreviewWindow } from "./webhook-preview-window.js";

/**
 * How often a would-be subscription would have fired over the requested window. Nothing is stored
 * and no delivery is sent.
 */
export type WebhookEstimate = {
  /** Event type that was evaluated. */
  eventType: string;
  /**
   * The window a preview vouches for. It can start later than the one that was asked for when a
   * scan reached its row cap.
   */
  window: WebhookPreviewWindow;
  /** Days the answer covers. Shorter than requested when the event type carries a shorter cap. */
  days: number;
  /** Occurrences that would have been delivered across the window. */
  total: number;
  /**
   * One entry per day, oldest first, zero filled. The last entry ends at the moment of the request.
   */
  perDay: WebhookEstimateDayCount[];
  /** Median deliveries a day across the window. */
  perDayP50: number;
  /** Busiest day in the window. */
  perDayMax: number;
  /** The metric the ladder and the distribution are about. Null when the type has none. */
  primaryMetric?: string | null;
  /** Ascending. Empty when there is no primary metric. */
  ladder: WebhookEstimateRung[];
  /**
   * Quantiles of the primary metric. Null when the type has no primary metric or nothing matched.
   */
  distribution?: WebhookEstimateDistribution;
  /** Newest matches first, in the same shape the dry-run returns. */
  sample: WebhookPreviewOccurrence[];
  /** How the estimate was produced, so the numbers can be read for what they are. */
  basis: WebhookEstimateBasis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEstimateSchema: Schema<WebhookEstimate> = s.object<WebhookEstimate>(
  {
    eventType: s.string(),
    window: webhookPreviewWindowSchema,
    days: s.int(),
    total: s.int(),
    perDay: s.array(s.lazy(() => webhookEstimateDayCountSchema)),
    perDayP50: s.float64(),
    perDayMax: s.int(),
    primaryMetric: s.optionalNullable(s.string()),
    ladder: s.array(s.lazy(() => webhookEstimateRungSchema)),
    distribution: s.optional(s.lazy(() => webhookEstimateDistributionSchema)),
    sample: s.array(s.lazy(() => webhookPreviewOccurrenceSchema)),
    basis: webhookEstimateBasisSchema,
    _keysMap: {
      eventType: "event_type",
      perDay: "per_day",
      perDayP50: "per_day_p50",
      perDayMax: "per_day_max",
      primaryMetric: "primary_metric",
    },
  },
  { additionalProperties: s.json() },
);
