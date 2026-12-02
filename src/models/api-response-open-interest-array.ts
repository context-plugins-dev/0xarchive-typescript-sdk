import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { openInterestSchema, type OpenInterest } from "./open-interest.js";

export type ApiResponseOpenInterestArray = {
  success?: boolean;
  data?: OpenInterest[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseOpenInterestArraySchema: Schema<ApiResponseOpenInterestArray> =
  s.object<ApiResponseOpenInterestArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => openInterestSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
