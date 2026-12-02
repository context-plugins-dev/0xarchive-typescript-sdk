import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";

export type ApiResponseSpotTwapArray = {
  success?: boolean;
  data?: Record<string, unknown>[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseSpotTwapArraySchema: Schema<ApiResponseSpotTwapArray> =
  s.object<ApiResponseSpotTwapArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.record(s.string(), s.unknown()))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
