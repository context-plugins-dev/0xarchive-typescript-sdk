import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip4OutcomeAggregateSchema, type Hip4OutcomeAggregate } from "./hip4-outcome-aggregate.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/**
 * API response wrapping an array of HIP-4 outcome aggregates (without `aggregated_oi`; use
 * `/outcomes/{outcome_id}` for the detail variant)
 */
export type ApiResponseHip4OutcomeAggregateArray = {
  success?: boolean;
  data?: Hip4OutcomeAggregate[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OutcomeAggregateArraySchema: Schema<ApiResponseHip4OutcomeAggregateArray> =
  s.object<ApiResponseHip4OutcomeAggregateArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip4OutcomeAggregateSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
