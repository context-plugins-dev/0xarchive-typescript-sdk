import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { l3OrderBookSnapshotSchema, type L3OrderBookSnapshot } from "./l3-order-book-snapshot.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseL3OrderBookArray = {
  success: boolean;
  data: L3OrderBookSnapshot[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL3OrderBookArraySchema: Schema<ApiResponseL3OrderBookArray> =
  s.object<ApiResponseL3OrderBookArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => l3OrderBookSnapshotSchema)),
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  );
