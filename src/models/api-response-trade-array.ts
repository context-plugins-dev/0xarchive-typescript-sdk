import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { tradeSchema, type Trade } from "./trade.js";

export type ApiResponseTradeArray = {
  success?: boolean;
  data?: Trade[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseTradeArraySchema: Schema<ApiResponseTradeArray> = s.object<ApiResponseTradeArray>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.array(s.lazy(() => tradeSchema))),
    meta: s.optional(s.lazy(() => apiMetaSchema)),
  },
  { additionalProperties: s.json() },
);
