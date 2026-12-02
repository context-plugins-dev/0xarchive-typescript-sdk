import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { openInterestSchema, type OpenInterest } from "./open-interest.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

export type ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi = {
  success?: boolean;
  /** Open interest snapshot with market context */
  data?: OpenInterest;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApiSchema: Schema<ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi> =
  s.object<ApiResponseOpenInterest0XArchiveLighterOnRobinhoodChainOpenInterestApi>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => openInterestSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
