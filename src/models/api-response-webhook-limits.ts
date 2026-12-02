import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { webhookLimitsSchema, type WebhookLimits } from "./webhook-limits.js";

/** API response containing webhook plan limits and current usage. */
export type ApiResponseWebhookLimits = {
  success: boolean;
  /**
   * What this plan allows and what is in use, in one call. Every number is read from the same place
   * the caps are enforced from, so a refusal and this report cannot disagree.
   */
  data: WebhookLimits;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseWebhookLimitsSchema: Schema<ApiResponseWebhookLimits> =
  s.object<ApiResponseWebhookLimits>(
    {
      success: s.boolean(),
      data: webhookLimitsSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  );
