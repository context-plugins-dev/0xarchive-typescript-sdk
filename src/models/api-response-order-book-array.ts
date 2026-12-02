import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { orderBookSchema, type OrderBook } from "./order-book.js";

export type ApiResponseOrderBookArray = {
  success?: boolean;
  data?: OrderBook[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseOrderBookArraySchema: Schema<ApiResponseOrderBookArray> =
  s.object<ApiResponseOrderBookArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => orderBookSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
