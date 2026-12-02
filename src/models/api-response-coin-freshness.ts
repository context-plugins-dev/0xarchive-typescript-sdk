import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { coinFreshnessSchema, type CoinFreshness } from "./coin-freshness.js";

/** API response wrapping coin freshness data */
export type ApiResponseCoinFreshness = {
  success?: boolean;
  /**
   * Shared route-family freshness shape. Unsupported data-type buckets may be omitted; consult the
   * operation description for each family.
   */
  data?: CoinFreshness;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCoinFreshnessSchema: Schema<ApiResponseCoinFreshness> =
  s.object<ApiResponseCoinFreshness>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => coinFreshnessSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
