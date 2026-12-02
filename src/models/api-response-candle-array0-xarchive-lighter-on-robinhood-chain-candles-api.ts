import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { candleSchema, type Candle } from "./candle.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing an array of candle data */
export type ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi = {
  success?: boolean;
  data?: Candle[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApiSchema: Schema<ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi> =
  s.object<ApiResponseCandleArray0XArchiveLighterOnRobinhoodChainCandlesApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => candleSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
