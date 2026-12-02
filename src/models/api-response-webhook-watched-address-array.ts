import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookWatchedAddressSchema, type WebhookWatchedAddress } from "./webhook-watched-address.js";

/** API response containing your watched wallet addresses. */
export type ApiResponseWebhookWatchedAddressArray = {
  success: boolean;
  data: WebhookWatchedAddress[];
  /** Watched wallets this plan allows. */
  limit?: number;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookWatchedAddressArraySchema: Schema<ApiResponseWebhookWatchedAddressArray> =
  s.object<ApiResponseWebhookWatchedAddressArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => webhookWatchedAddressSchema)),
      limit: s.optional(s.int()),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  );
