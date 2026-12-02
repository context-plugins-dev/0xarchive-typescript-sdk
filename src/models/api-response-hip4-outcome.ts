import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4OutcomeSchema, type Hip4Outcome } from "./hip4-outcome.js";

/** API response wrapping a single HIP-4 per-side instrument */
export type ApiResponseHip4Outcome = {
  success?: boolean;
  /**
   * HIP-4 per-side instrument metadata. One row per `#N` coin. Each outcome has two sides: side 0
   * (Yes) and side 1 (No). Public asset_id formula: `100_000_000 + 10*outcome_id + side`. Coin
   * format: `#<10*outcome_id + side>`.
   */
  data?: Hip4Outcome;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OutcomeSchema: Schema<ApiResponseHip4Outcome> = s.object<ApiResponseHip4Outcome>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => hip4OutcomeSchema)),
    meta: s.optional(s.lazy(() => apiMetaSchema)),
  },
  { additionalProperties: s.json() },
);
