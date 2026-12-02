import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { spotPairSchema, type SpotPair } from "./spot-pair.js";

export type ApiResponseSpotPairArray = {
  success?: boolean;
  data?: SpotPair[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseSpotPairArraySchema: Schema<ApiResponseSpotPairArray> =
  s.object<ApiResponseSpotPairArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => spotPairSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
