import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fullDepthL2OrderBookSchema, type FullDepthL2OrderBook } from "./full-depth-l2-order-book.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseFullDepthL2OrderBook = {
  success?: boolean;
  /** 0xArchive full-depth aggregated L2 order book snapshot derived from L4 data */
  data?: FullDepthL2OrderBook;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseFullDepthL2OrderBookSchema: Schema<ApiResponseFullDepthL2OrderBook> =
  s.object<ApiResponseFullDepthL2OrderBook>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => fullDepthL2OrderBookSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
