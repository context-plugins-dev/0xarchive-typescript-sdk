import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { tradeIntentBucketSchema, type TradeIntentBucket } from "./trade-intent-bucket.js";

/**
 * API response containing trade intent buckets. `meta` carries `symbol`, `venue`, `built_through`,
 * and `preliminary_row_count` when preliminary buckets are present.
 */
export type ApiResponseTradeIntentBucketArray = {
  success?: boolean;
  data?: TradeIntentBucket[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseTradeIntentBucketArraySchema: Schema<ApiResponseTradeIntentBucketArray> =
  s.object<ApiResponseTradeIntentBucketArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => tradeIntentBucketSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
