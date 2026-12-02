import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { hip4OpenInterestRecordSchema, type Hip4OpenInterestRecord } from "./hip4-open-interest-record.js";

/** API response wrapping an array of HIP-4 per-side open-interest records */
export type ApiResponseHip4OpenInterestArray = {
  success?: boolean;
  data?: Hip4OpenInterestRecord[];
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OpenInterestArraySchema: Schema<ApiResponseHip4OpenInterestArray> =
  s.object<ApiResponseHip4OpenInterestArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip4OpenInterestRecordSchema))),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
