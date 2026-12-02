import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coinFreshnessSchema, type CoinFreshness } from "./coin-freshness.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response wrapping coin freshness data */
export type ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi = {
  success?: boolean;
  /**
   * Shared route-family freshness shape. Unsupported data-type buckets may be omitted; consult the
   * operation description for each family.
   */
  data?: CoinFreshness;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApiSchema: Schema<ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi> =
  s.object<ApiResponseCoinFreshness0XArchiveLighterOnRobinhoodChainConvenienceApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => coinFreshnessSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
