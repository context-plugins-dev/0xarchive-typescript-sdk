import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { l4OrderBookSnapshotSchema, type L4OrderBookSnapshot } from "./l4-order-book-snapshot.js";

export type ApiResponseL4OrderBook = {
  success: boolean;
  /** Current or reconstructed Hyperliquid-family L4 orderbook snapshot. */
  data: L4OrderBookSnapshot;
  /** Response metadata */
  meta: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL4OrderBookSchema: Schema<ApiResponseL4OrderBook> = s.object<ApiResponseL4OrderBook>(
  {
    success: s.boolean(),
    data: l4OrderBookSnapshotSchema,
    meta: apiMetaSchema,
  },
  { additionalProperties: s.json() },
);
