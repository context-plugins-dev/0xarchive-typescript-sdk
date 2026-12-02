import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { l3OrderBookSnapshotSchema, type L3OrderBookSnapshot } from "./l3-order-book-snapshot.js";

export type ApiResponseL3OrderBookArray = {
  success: boolean;
  data: L3OrderBookSnapshot[];
  /** Response metadata */
  meta: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL3OrderBookArraySchema: Schema<ApiResponseL3OrderBookArray> =
  s.object<ApiResponseL3OrderBookArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => l3OrderBookSnapshotSchema)),
      meta: apiMetaSchema,
    },
    { additionalProperties: s.json() },
  );
