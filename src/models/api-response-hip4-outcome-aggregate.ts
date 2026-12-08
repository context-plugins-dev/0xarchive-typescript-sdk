import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip4OutcomeAggregateSchema, type Hip4OutcomeAggregate } from "./hip4-outcome-aggregate.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * API response wrapping a single HIP-4 outcome aggregate (with `aggregated_oi` populated on the
 * detail endpoint)
 */
export type ApiResponseHip4OutcomeAggregate = {
  success?: boolean;
  /**
   * Per-outcome aggregate (both sides combined). Returned by `/outcomes` (list, without
   * `aggregated_oi`) and `/outcomes/{outcome_id}` (detail, with `aggregated_oi` populated).
   */
  data?: Hip4OutcomeAggregate;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OutcomeAggregateSchema: Schema<ApiResponseHip4OutcomeAggregate> =
  s.object<ApiResponseHip4OutcomeAggregate>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip4OutcomeAggregateSchema)),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
