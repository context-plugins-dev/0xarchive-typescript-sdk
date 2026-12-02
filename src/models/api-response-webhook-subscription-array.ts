import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookSubscriptionSchema, type WebhookSubscription } from "./webhook-subscription.js";

/** API response containing your webhook subscriptions. */
export type ApiResponseWebhookSubscriptionArray = {
  success: boolean;
  data: WebhookSubscription[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookSubscriptionArraySchema: Schema<ApiResponseWebhookSubscriptionArray> =
  s.object<ApiResponseWebhookSubscriptionArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => webhookSubscriptionSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  );
