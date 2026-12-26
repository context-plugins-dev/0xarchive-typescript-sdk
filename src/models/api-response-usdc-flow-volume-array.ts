import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { usdcFlowVolumeBucketSchema, type UsdcFlowVolumeBucket } from "./usdc-flow-volume-bucket.js";

/** API response containing USDC flow totals per bucket. */
export type ApiResponseUsdcFlowVolumeArray = {
  success?: boolean;
  data?: UsdcFlowVolumeBucket[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseUsdcFlowVolumeArraySchema: Schema<ApiResponseUsdcFlowVolumeArray> =
  s.object<ApiResponseUsdcFlowVolumeArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => usdcFlowVolumeBucketSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
