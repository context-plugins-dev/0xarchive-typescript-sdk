import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { l4OrderBookSnapshotSchema, type L4OrderBookSnapshot } from "./l4-order-book-snapshot.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseL4OrderBook = {
  success: boolean;
  /** Current or reconstructed Hyperliquid-family L4 orderbook snapshot. */
  data: L4OrderBookSnapshot;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL4OrderBookSchema: Schema<ApiResponseL4OrderBook> = s.object<ApiResponseL4OrderBook>(
  {
    success: s.boolean(),
    data: l4OrderBookSnapshotSchema,
    meta: responseMetaSchema,
  },
  { additionalProperties: s.json() },
);
