import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookEstimateSchema, type WebhookEstimate } from "./webhook-estimate.js";

/** API response containing a subscription estimate. */
export type ApiResponseWebhookEstimate = {
  success?: boolean;
  /**
   * How often a would-be subscription would have fired over the requested window. Nothing is stored
   * and no delivery is sent.
   */
  data?: WebhookEstimate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookEstimateSchema: Schema<ApiResponseWebhookEstimate> =
  s.object<ApiResponseWebhookEstimate>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookEstimateSchema)),
    },
    { additionalProperties: s.json() },
  );
