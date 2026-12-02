import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4OutcomeSchema, type Hip4Outcome } from "./hip4-outcome.js";

/** API response wrapping an array of HIP-4 per-side instruments */
export type ApiResponseHip4OutcomeArray = {
  success?: boolean;
  data?: Hip4Outcome[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OutcomeArraySchema: Schema<ApiResponseHip4OutcomeArray> =
  s.object<ApiResponseHip4OutcomeArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip4OutcomeSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
