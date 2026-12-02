import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { l3OrderBookSnapshotSchema, type L3OrderBookSnapshot } from "./l3-order-book-snapshot.js";

export type ApiResponseL3OrderBook = {
  success: boolean;
  /** Current or historical Lighter L3 orderbook snapshot. */
  data: L3OrderBookSnapshot;
  /** Response metadata */
  meta: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL3OrderBookSchema: Schema<ApiResponseL3OrderBook> = s.object<ApiResponseL3OrderBook>(
  {
    success: s.boolean(),
    data: l3OrderBookSnapshotSchema,
    meta: apiMetaSchema,
  },
  { additionalProperties: s.json() },
);
