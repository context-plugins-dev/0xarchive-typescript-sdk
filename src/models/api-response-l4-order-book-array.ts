import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { l4OrderBookSnapshotSchema, type L4OrderBookSnapshot } from "./l4-order-book-snapshot.js";

export type ApiResponseL4OrderBookArray = {
  success: boolean;
  data: L4OrderBookSnapshot[];
  /** Response metadata */
  meta: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL4OrderBookArraySchema: Schema<ApiResponseL4OrderBookArray> =
  s.object<ApiResponseL4OrderBookArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => l4OrderBookSnapshotSchema)),
      meta: apiMetaSchema,
    },
    { additionalProperties: s.json() },
  );
