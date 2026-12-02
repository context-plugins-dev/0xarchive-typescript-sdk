import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookSubscriptionSchema, type WebhookSubscription } from "./webhook-subscription.js";

/** API response containing one webhook subscription. */
export type ApiResponseWebhookSubscription = {
  success?: boolean;
  /** A rule: one event type, one configuration, delivered to one endpoint. */
  data?: WebhookSubscription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookSubscriptionSchema: Schema<ApiResponseWebhookSubscription> =
  s.object<ApiResponseWebhookSubscription>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookSubscriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
