import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { coinSummarySchema, type CoinSummary } from "./coin-summary.js";

/** API response wrapping a market summary */
export type ApiResponseCoinSummary = {
  success?: boolean;
  /**
   * Shared market-summary shape. Route families omit unsupported optional fields; consult the
   * operation description for family-specific applicability.
   */
  data?: CoinSummary;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCoinSummarySchema: Schema<ApiResponseCoinSummary> = s.object<ApiResponseCoinSummary>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => coinSummarySchema)),
    meta: s.optional(s.lazy(() => apiMetaSchema)),
  },
  { additionalProperties: s.json() },
);
