import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookRedeliverySchema, type WebhookRedelivery } from "./webhook-redelivery.js";

/** API response containing a delivery queued for another attempt. */
export type ApiResponseWebhookRedelivery = {
  success?: boolean;
  /**
   * A past delivery queued for another attempt. The identifiers are unchanged, because the delivery
   * is re-queued in place.
   */
  data?: WebhookRedelivery;
  /** What the repeat delivery rewrites on the delivery record, and what it does not. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookRedeliverySchema: Schema<ApiResponseWebhookRedelivery> =
  s.object<ApiResponseWebhookRedelivery>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => webhookRedeliverySchema)),
      note: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
