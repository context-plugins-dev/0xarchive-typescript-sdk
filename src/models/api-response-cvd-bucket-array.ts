import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cvdBucketSchema, type CvdBucket } from "./cvd-bucket.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response containing CVD buckets. */
export type ApiResponseCvdBucketArray = {
  success?: boolean;
  data?: CvdBucket[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseCvdBucketArraySchema: Schema<ApiResponseCvdBucketArray> =
  s.object<ApiResponseCvdBucketArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => cvdBucketSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
