import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { fundingRateSchema, type FundingRate } from "./funding-rate.js";

export type ApiResponseFundingRate = {
  success?: boolean;
  /** Funding rate record */
  data?: FundingRate;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseFundingRateSchema: Schema<ApiResponseFundingRate> = s.object<ApiResponseFundingRate>(
  {
    success: s.optional(s.boolean()),
    data: s.optional(s.lazy(() => fundingRateSchema)),
    meta: s.optional(s.lazy(() => apiMetaSchema)),
  },
  { additionalProperties: s.json() },
);
