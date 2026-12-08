import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { spotPairSchema, type SpotPair } from "./spot-pair.js";

export type ApiResponseSpotPair = {
  success?: boolean;
  /** Hyperliquid Spot pair metadata. */
  data?: SpotPair;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseSpotPairSchema: Schema<ApiResponseSpotPair> = s.object<ApiResponseSpotPair>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => spotPairSchema)),
    meta: s.optional(s.lazy(() => responseMetaSchema)),
  },
  { additionalProperties: s.json() },
);
