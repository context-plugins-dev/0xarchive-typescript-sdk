import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { fullDepthL2OrderBookSchema, type FullDepthL2OrderBook } from "./full-depth-l2-order-book.js";

export type ApiResponseFullDepthL2OrderBookArray = {
  success?: boolean;
  data?: FullDepthL2OrderBook[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseFullDepthL2OrderBookArraySchema: Schema<ApiResponseFullDepthL2OrderBookArray> =
  s.object<ApiResponseFullDepthL2OrderBookArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => fullDepthL2OrderBookSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
