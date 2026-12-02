import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lighterTradeSchema, type LighterTrade } from "./lighter-trade.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * API response containing an array of Lighter trades. History responses serve canonical rows only
 * and clamp `end` to `finalized_through`; `/recent` responses serve preliminary rows and report
 * `preliminary_row_count`.
 */
export type ApiResponseLighterTradeArray = {
  success?: boolean;
  data?: LighterTrade[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLighterTradeArraySchema: Schema<ApiResponseLighterTradeArray> =
  s.object<ApiResponseLighterTradeArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => lighterTradeSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
