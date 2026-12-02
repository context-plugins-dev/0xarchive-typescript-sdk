import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { fundingRateSchema, type FundingRate } from "./funding-rate.js";

export type ApiResponseFundingRateArray = {
  success?: boolean;
  data?: FundingRate[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseFundingRateArraySchema: Schema<ApiResponseFundingRateArray> =
  s.object<ApiResponseFundingRateArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => fundingRateSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
