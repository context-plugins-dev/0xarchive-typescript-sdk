import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip4OpenInterestRecordSchema, type Hip4OpenInterestRecord } from "./hip4-open-interest-record.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response wrapping an array of HIP-4 per-side open-interest records */
export type ApiResponseHip4OpenInterestArray = {
  success?: boolean;
  data?: Hip4OpenInterestRecord[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip4OpenInterestArraySchema: Schema<ApiResponseHip4OpenInterestArray> =
  s.object<ApiResponseHip4OpenInterestArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip4OpenInterestRecordSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
