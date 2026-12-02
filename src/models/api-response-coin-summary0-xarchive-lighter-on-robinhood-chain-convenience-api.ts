import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coinSummarySchema, type CoinSummary } from "./coin-summary.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response wrapping a market summary */
export type ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi = {
  success?: boolean;
  /**
   * Shared market-summary shape. Route families omit unsupported optional fields; consult the
   * operation description for family-specific applicability.
   */
  data?: CoinSummary;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApiSchema: Schema<ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi> =
  s.object<ApiResponseCoinSummary0XArchiveLighterOnRobinhoodChainConvenienceApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => coinSummarySchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
