import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookDeliverySchema, type WebhookDelivery } from "./webhook-delivery.js";

/** API response containing an endpoint's delivery log. */
export type ApiResponseWebhookDeliveryArray = {
  success: boolean;
  data: WebhookDelivery[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookDeliveryArraySchema: Schema<ApiResponseWebhookDeliveryArray> =
  s.object<ApiResponseWebhookDeliveryArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => webhookDeliverySchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  );
