import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip4OutcomeSchema, type Hip4Outcome } from "./hip4-outcome.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response wrapping a single HIP-4 per-side instrument */
export type ApiResponseHip4Outcome = {
  success?: boolean;
  /**
   * HIP-4 per-side instrument metadata. One row per `#N` coin. Each outcome has two sides: side 0
   * (Yes) and side 1 (No). Public asset_id formula: `100_000_000 + 10*outcome_id + side`. Coin
   * format: `#<10*outcome_id + side>`.
   */
  data?: Hip4Outcome;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OutcomeSchema: Schema<ApiResponseHip4Outcome> = s.object<ApiResponseHip4Outcome>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => hip4OutcomeSchema)),
    meta: s.optional(s.lazy(() => responseMetaSchema)),
  },
  { additionalProperties: s.json() },
);
