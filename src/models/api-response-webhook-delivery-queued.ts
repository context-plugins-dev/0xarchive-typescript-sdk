import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookDeliveryQueuedSchema, type WebhookDeliveryQueued } from "./webhook-delivery-queued.js";

/** API response containing a newly queued delivery. */
export type ApiResponseWebhookDeliveryQueued = {
  success?: boolean;
  /** A delivery that has just been queued. */
  data?: WebhookDeliveryQueued;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookDeliveryQueuedSchema: Schema<ApiResponseWebhookDeliveryQueued> =
  s.object<ApiResponseWebhookDeliveryQueued>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookDeliveryQueuedSchema)),
    },
    { additionalProperties: s.json() },
  );
