import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { l2OrderBookDiffSchema, type L2OrderBookDiff } from "./l2-order-book-diff.js";

export type ApiResponseL2OrderBookDiffArray = {
  success?: boolean;
  data?: L2OrderBookDiff[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseL2OrderBookDiffArraySchema: Schema<ApiResponseL2OrderBookDiffArray> =
  s.object<ApiResponseL2OrderBookDiffArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => l2OrderBookDiffSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
