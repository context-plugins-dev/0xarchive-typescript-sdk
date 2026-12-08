import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hip3InstrumentSchema, type Hip3Instrument } from "./hip3-instrument.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";

/** API response wrapping an array of HIP-3 instruments */
export type ApiResponseHip3InstrumentArray = {
  success?: boolean;
  data?: Hip3Instrument[];
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta?: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseHip3InstrumentArraySchema: Schema<ApiResponseHip3InstrumentArray> =
  s.object<ApiResponseHip3InstrumentArray>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.array(s.lazy(() => hip3InstrumentSchema))),
      meta: s.optional(s.lazy(() => responseMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
