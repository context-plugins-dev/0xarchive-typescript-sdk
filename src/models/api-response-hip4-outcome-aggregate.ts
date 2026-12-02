import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4OutcomeAggregateSchema, type Hip4OutcomeAggregate } from "./hip4-outcome-aggregate.js";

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
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OutcomeAggregateSchema: Schema<ApiResponseHip4OutcomeAggregate> =
  s.object<ApiResponseHip4OutcomeAggregate>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => hip4OutcomeAggregateSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
