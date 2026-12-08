import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { l2OrderBookDiffSchema, type L2OrderBookDiff } from "./l2-order-book-diff.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseL2OrderBookDiffArray = {
  success?: boolean;
  data?: L2OrderBookDiff[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL2OrderBookDiffArraySchema: Schema<ApiResponseL2OrderBookDiffArray> =
  s.object<ApiResponseL2OrderBookDiffArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => l2OrderBookDiffSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
