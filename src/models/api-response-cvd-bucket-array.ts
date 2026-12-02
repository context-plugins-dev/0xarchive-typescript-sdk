import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { cvdBucketSchema, type CvdBucket } from "./cvd-bucket.js";

/** API response containing CVD buckets. */
export type ApiResponseCvdBucketArray = {
  success?: boolean;
  data?: CvdBucket[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCvdBucketArraySchema: Schema<ApiResponseCvdBucketArray> =
  s.object<ApiResponseCvdBucketArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => cvdBucketSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
